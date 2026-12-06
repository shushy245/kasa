import re
from dataclasses import dataclass
from enum import StrEnum


class Stage(StrEnum):
    EXPLAIN_BACK = "the explain-back"
    DRILL = "the drill"
    PHASE_END_REVIEW = "the phase-end review"
    I_WRITE = "the hand-written piece"
    OLD_GAPS = "the old gaps re-asked"
    MILESTONE_MOCK = "the milestone mock"


# each stage's heading in the phase notes shape (workplan §6). a heading counts when it starts with this text.
_HEADING_PREFIX_MAP: dict[Stage, str] = {
    Stage.EXPLAIN_BACK: "the explain-back gaps",
    Stage.DRILL: "the drill",
    Stage.PHASE_END_REVIEW: "the phase-end review",
    Stage.I_WRITE: "the hand-written piece",
    Stage.OLD_GAPS: "the old gaps re-asked",
    Stage.MILESTONE_MOCK: "the milestone mock",
}

_FILES_PREFIX = "- **files:**"
_COMMITS_PREFIX = "- **commits:**"
_WAIVED_PREFIX = "- **waived:**"
_BACKTICKED = re.compile(r"`([^`]+)`")
_SHA_SEPARATOR = re.compile(r"[,\s]+")


@dataclass(frozen=True)
class IWriteDone:
    files: tuple[str, ...]
    commits: tuple[str, ...]


@dataclass(frozen=True)
class IWriteWaived:
    reason: str


@dataclass(frozen=True)
class IWriteUnrecorded:
    pass


IWritePiece = IWriteDone | IWriteWaived | IWriteUnrecorded


def read_stage(*, notes: str, stage: Stage) -> str:
    """the stage's section body, stripped. a missing heading reads as an empty body."""
    sections = _split_sections(notes)
    prefix = _HEADING_PREFIX_MAP[stage]

    return next((body for heading, body in sections if heading.startswith(prefix)), "")


def read_i_write_files(notes: str) -> tuple[str, ...]:
    """the files the hand-written piece lists, recorded before its commits exist so claude can't touch them."""
    lines = read_stage(notes=notes, stage=Stage.I_WRITE).splitlines()

    return tuple(_BACKTICKED.findall(_value_after(lines=lines, prefix=_FILES_PREFIX)))


def read_i_write(notes: str) -> IWritePiece:
    lines = read_stage(notes=notes, stage=Stage.I_WRITE).splitlines()
    files = read_i_write_files(notes)
    commits = tuple(sha for sha in _SHA_SEPARATOR.split(_value_after(lines=lines, prefix=_COMMITS_PREFIX)) if sha)
    if files and commits:
        return IWriteDone(files=files, commits=commits)
    reason = _value_after(lines=lines, prefix=_WAIVED_PREFIX)
    if reason:
        return IWriteWaived(reason=reason)

    return IWriteUnrecorded()


def _split_sections(notes: str) -> list[tuple[str, str]]:
    # re.split with one group alternates: [preamble, heading, body, heading, body, ...]
    parts = re.split(r"^## (.*)$", notes, flags=re.MULTILINE)

    return [(heading.strip(), body.strip()) for heading, body in zip(parts[1::2], parts[2::2], strict=True)]


def _value_after(*, lines: list[str], prefix: str) -> str:
    return next((line.removeprefix(prefix).strip() for line in lines if line.startswith(prefix)), "")
