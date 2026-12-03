from collections.abc import Mapping
from dataclasses import dataclass

from involvement_gate.commit_facts import CommitFacts, CommitFound
from involvement_gate.phase_notes import IWriteDone, IWriteUnrecorded, IWriteWaived, Stage, read_i_write, read_stage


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


Gap = StageEmpty | IWriteNotRecorded | CommitNotFound | CommitNotSigned | CommitNotInHistory | FileNotCommitted

_TEXT_STAGES = (Stage.EXPLAIN_BACK, Stage.DRILL, Stage.PHASE_END_REVIEW)


def find_gaps(*, notes: str, commits: Mapping[str, CommitFacts]) -> list[Gap]:
    """every involvement stage the phase notes don't prove, in a fixed order. empty means the phase may close."""
    empty_stages: list[Gap] = [
        StageEmpty(stage=stage) for stage in _TEXT_STAGES if not read_stage(notes=notes, stage=stage)
    ]

    return [*empty_stages, *_i_write_gaps(notes=notes, commits=commits)]


def _is_empty(*, notes: str, stage: Stage) -> bool:
    return read_stage(notes=notes, stage=stage) == ""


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
