import re
from collections.abc import Mapping, Sequence
from dataclasses import dataclass

from involvement_gate.commit_facts import CommitFacts, CommitFound
from involvement_gate.phase_notes import IWriteDone, IWriteUnrecorded, IWriteWaived, Stage, read_i_write, read_stage
from involvement_gate.status_board import BoardRow, milestone_end_phases


@dataclass(frozen=True)
class StageEmpty:
    stage: Stage


@dataclass(frozen=True)
class IWriteNotRecorded:
    """the hand-written piece names neither its files and commits nor a waiver."""


@dataclass(frozen=True)
class CommitNotFound:
    sha: str


@dataclass(frozen=True)
class CommitNotSigned:
    """not signed by a key in the allowed signers file, so not by shalev (pre-mortem 6)."""

    sha: str


@dataclass(frozen=True)
class CommitNotInHistory:
    """the commit exists but HEAD doesn't contain it: an amend or a rebase replaced it (pre-mortem 6)."""

    sha: str


@dataclass(frozen=True)
class FileNotCommitted:
    path: str


@dataclass(frozen=True)
class NotOnBoard:
    """the workplan's status board has no row for the phase being closed."""

    phase: str


@dataclass(frozen=True)
class BoardNotDone:
    """the phase's row on the status board doesn't say done, so the board would go stale."""

    phase: str


Gap = (
    NotOnBoard
    | BoardNotDone
    | StageEmpty
    | IWriteNotRecorded
    | CommitNotFound
    | CommitNotSigned
    | CommitNotInHistory
    | FileNotCommitted
)

_TEXT_STAGES = (Stage.EXPLAIN_BACK, Stage.OLD_GAPS, Stage.DRILL, Stage.PHASE_END_REVIEW)
_STATUS_DONE = "done"
# a template prompt in the phase notes, like _break the relay mid-batch._
_PLACEHOLDER = re.compile(r"_[^_].*_")


def find_gaps(*, notes: str, commits: Mapping[str, CommitFacts], phase: str, board: Sequence[BoardRow]) -> list[Gap]:
    """every involvement stage the phase notes don't prove, in a fixed order. empty means the phase may close."""
    stages = _required_text_stages(phase=phase, board=board)
    empty_stages: list[Gap] = [StageEmpty(stage=stage) for stage in stages if _is_empty(notes=notes, stage=stage)]

    return [*_board_gaps(phase=phase, board=board), *empty_stages, *_i_write_gaps(notes=notes, commits=commits)]


def _required_text_stages(*, phase: str, board: Sequence[BoardRow]) -> tuple[Stage, ...]:
    if phase in milestone_end_phases(board):
        return (*_TEXT_STAGES, Stage.MILESTONE_MOCK)

    return _TEXT_STAGES


def _board_gaps(*, phase: str, board: Sequence[BoardRow]) -> list[Gap]:
    row = next((row for row in board if row.phase == phase), None)
    if row is None:
        return [NotOnBoard(phase=phase)]
    if row.status != _STATUS_DONE:
        return [BoardNotDone(phase=phase)]

    return []


def _is_empty(*, notes: str, stage: Stage) -> bool:
    """a section holding only an italic placeholder (a whole line in _underscores_) is still empty."""
    lines = read_stage(notes=notes, stage=stage).splitlines()

    return all(_is_blank_or_placeholder(line) for line in lines)


def _is_blank_or_placeholder(line: str) -> bool:
    stripped = line.strip()

    return stripped == "" or _PLACEHOLDER.fullmatch(stripped) is not None


def _i_write_gaps(*, notes: str, commits: Mapping[str, CommitFacts]) -> list[Gap]:
    match read_i_write(notes):
        case IWriteUnrecorded():
            return [IWriteNotRecorded()]
        case IWriteWaived():
            return []
        case IWriteDone() as piece:
            return _done_gaps(piece=piece, commits=commits)


def _done_gaps(*, piece: IWriteDone, commits: Mapping[str, CommitFacts]) -> list[Gap]:
    found = {sha: facts for sha, facts in commits.items() if sha in piece.commits and isinstance(facts, CommitFound)}
    commit_gaps = [gap for sha in piece.commits if (gap := _commit_gap(sha=sha, found=found)) is not None]
    committed = frozenset().union(*(facts.files for facts in found.values()))
    file_gaps = [FileNotCommitted(path=path) for path in piece.files if path not in committed]

    return [*commit_gaps, *file_gaps]


def _commit_gap(*, sha: str, found: Mapping[str, CommitFound]) -> Gap | None:
    facts = found.get(sha)
    if facts is None:
        return CommitNotFound(sha=sha)
    if not facts.signed_by_allowed_key:
        return CommitNotSigned(sha=sha)
    if not facts.in_head_history:
        return CommitNotInHistory(sha=sha)

    return None
