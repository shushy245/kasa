import re
from collections.abc import Sequence
from pathlib import Path
from typing import Protocol

from decision_log_hook.hook import Allow, Block, Verdict

from involvement_gate.close_gate.hook_input import parse_hook_event, story_done_args
from involvement_gate.commit_facts import CommitFacts
from involvement_gate.gaps import (
    BoardNotDone,
    CommitNotFound,
    CommitNotInHistory,
    CommitNotSigned,
    FileNotCommitted,
    Gap,
    IWriteNotRecorded,
    NotOnBoard,
    StageEmpty,
    find_gaps,
)
from involvement_gate.phase_notes import IWriteDone, read_i_write
from involvement_gate.repo_paths import PHASES_DIR, WORKPLAN
from involvement_gate.status_board import read_board

# a phase id and slug, like 0.1-repo-tooling-ci-hook. no slash and no leading dot, so it can't leave docs/phases/.
_STORY_NAME = re.compile(r"[0-9a-z][0-9a-z.-]*")


class InspectCommit(Protocol):
    def __call__(self, *, repo_root: Path, sha: str, allowed_signers: Path) -> CommitFacts: ...


def evaluate(*, raw_input: str, repo_root: Path, allowed_signers: Path, inspect_commit: InspectCommit) -> Verdict:
    """fails closed: any error refuses the close, so a crash never lets a phase through (pre-mortem 2)."""
    try:
        return _decide(
            raw_input=raw_input, repo_root=repo_root, allowed_signers=allowed_signers, inspect_commit=inspect_commit
        )
    except Exception as error:  # every failure must refuse, whatever its type
        return Block(reason=f"involvement gate crashed, so the close is refused: {type(error).__name__}: {error}")


def _decide(*, raw_input: str, repo_root: Path, allowed_signers: Path, inspect_commit: InspectCommit) -> Verdict:
    args = story_done_args(parse_hook_event(raw_input))
    if args is None:
        return Allow()
    story = next(iter(args.split()), "")
    if _STORY_NAME.fullmatch(story) is None:
        return Block(reason=f"involvement gate: /story-done needs a phase's story name, got '{args}'")
    notes_path = f"{PHASES_DIR}/{story}.md"
    notes_file = repo_root / notes_path
    if not notes_file.is_file():
        return Block(reason=f"involvement gate: no phase notes at {notes_path}, so {story} can't close")
    notes = notes_file.read_text()
    piece = read_i_write(notes)
    shas = piece.commits if isinstance(piece, IWriteDone) else ()
    commits = {sha: inspect_commit(repo_root=repo_root, sha=sha, allowed_signers=allowed_signers) for sha in shas}
    board = read_board((repo_root / WORKPLAN).read_text())
    gaps = find_gaps(notes=notes, commits=commits, phase=_phase_of(story), board=board)
    if not gaps:
        return Allow()

    return Block(reason=_describe(story=story, notes_path=notes_path, gaps=gaps))


def _phase_of(story: str) -> str:
    """the phase id a story name starts with: 0.5-events-outbox is phase 0.5."""
    return story.split("-", 1)[0]


def _describe(*, story: str, notes_path: str, gaps: Sequence[Gap]) -> str:
    header = f"involvement gate: {story} can't close. {notes_path} doesn't prove these stages (workplan 0.1):"

    return "\n".join([header, *(f"- {_describe_gap(gap)}" for gap in gaps)])


def _describe_gap(gap: Gap) -> str:
    match gap:
        case NotOnBoard(phase=phase):
            return f"the status board: docs/workplan.md §1 has no row for phase {phase}"
        case BoardNotDone(phase=phase):
            return f"the status board: phase {phase}'s row in docs/workplan.md §1 must say done before it closes"
        case StageEmpty(stage=stage):
            return f"{stage}: its section is missing or empty"
        case IWriteNotRecorded():
            return "the hand-written piece: needs '- **files:**' and '- **commits:**' lines, or '- **waived:**'"
        case CommitNotFound(sha=sha):
            return f"the hand-written piece: commit {sha} isn't in this repo"
        case CommitNotSigned(sha=sha):
            return f"the hand-written piece: commit {sha} is not signed by a key in the allowed signers file"
        case CommitNotInHistory(sha=sha):
            return f"the hand-written piece: commit {sha} is not in HEAD's history (amended or rebased away?)"
        case FileNotCommitted(path=path):
            return f"the hand-written piece: no listed commit touches {path}"
