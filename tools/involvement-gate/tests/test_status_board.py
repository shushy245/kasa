import pytest
from involvement_gate.status_board import BoardRow, milestone_end_phases, read_board

from tests.builders.status_board import a_workplan


def test_the_board_reads_each_row_and_skips_the_header_and_other_tables() -> None:
    board = read_board(a_workplan().build())

    assert board[:2] == (BoardRow(phase="0.4", milestone="m0", status="done"), BoardRow("0.5", "m0", "done"))
    assert [row.phase for row in board] == ["0.4", "0.5", "1.2a", "0.6", "1.1", "p1"]


def test_a_milestone_ends_on_its_last_row_even_when_another_milestone_runs_inside_it() -> None:
    assert milestone_end_phases(read_board(a_workplan().build())) == frozenset({"0.6", "1.1"})


def test_a_workplan_with_no_status_board_is_an_error() -> None:
    with pytest.raises(ValueError, match="status board"):
        read_board("# kasa - the workplan\n\n## 2. something else\n")
