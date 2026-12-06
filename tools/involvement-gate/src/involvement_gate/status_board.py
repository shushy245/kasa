import re
from collections.abc import Sequence
from dataclasses import dataclass

_BOARD_HEADING = re.compile(r"^## 1\. the status board$", flags=re.MULTILINE)
_NEXT_HEADING = re.compile(r"^## ", flags=re.MULTILINE)
# | phase | name | milestone | status | adrs |
_ROW = re.compile(r"^\|\s*([^|]+?)\s*\|[^|]*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|")
_HEADER_PHASE = "phase"
_SEPARATOR_PREFIX = "---"
# post-mvp work ends no milestone, so it never owes a milestone mock
_POST_MILESTONE = "post"


@dataclass(frozen=True)
class BoardRow:
    phase: str
    milestone: str
    status: str


def read_board(workplan: str) -> tuple[BoardRow, ...]:
    """the rows of the workplan's §1 status board, in board order (the order phases run in)."""
    heading = _BOARD_HEADING.search(workplan)
    if heading is None:
        raise ValueError("read_board: the workplan has no '## 1. the status board' heading")
    rest = workplan[heading.end() :]
    next_heading = _NEXT_HEADING.search(rest)
    section = rest[: next_heading.start()] if next_heading is not None else rest
    matches = (match for line in section.splitlines() if (match := _ROW.match(line)) is not None)

    return tuple(
        BoardRow(phase=match.group(1), milestone=match.group(2), status=match.group(3))
        for match in matches
        if _is_phase_row(match.group(1))
    )


def milestone_end_phases(board: Sequence[BoardRow]) -> frozenset[str]:
    """the last phase on the board of each milestone, where that milestone's mock interview happens."""
    last_by_milestone = {row.milestone: row.phase for row in board if row.milestone != _POST_MILESTONE}

    return frozenset(last_by_milestone.values())


def _is_phase_row(first_cell: str) -> bool:
    return first_cell != _HEADER_PHASE and not first_cell.startswith(_SEPARATOR_PREFIX)
