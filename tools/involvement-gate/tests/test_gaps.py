from collections.abc import Mapping

import pytest
from involvement_gate.commit_facts import CommitFacts, CommitMissing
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
from involvement_gate.phase_notes import IWriteDone, IWriteUnrecorded, IWriteWaived, Stage, read_i_write
from involvement_gate.status_board import read_board

from tests.builders.commit_facts import a_commit
from tests.builders.phase_notes import phase_notes
from tests.builders.status_board import a_workplan

_PHASE = "0.5"


def _gaps(
    *, notes: str, commits: Mapping[str, CommitFacts], workplan: str | None = None, phase: str = _PHASE
) -> list[Gap]:
    board = read_board(workplan if workplan is not None else a_workplan().build())

    return find_gaps(notes=notes, commits=commits, phase=phase, board=board)


def test_a_phase_with_every_stage_recorded_has_no_gaps() -> None:
    assert _gaps(notes=phase_notes().build(), commits={"abc1234": a_commit().build()}) == []


@pytest.mark.parametrize(
    ("stage", "notes"),
    [
        (Stage.EXPLAIN_BACK, phase_notes().with_explain_back("").build()),
        (Stage.DRILL, phase_notes().with_drill("   \n").build()),
        (Stage.PHASE_END_REVIEW, phase_notes().with_phase_end_review("").build()),
        (Stage.OLD_GAPS, phase_notes().with_old_gaps("").build()),
    ],
)
def test_an_empty_stage_is_named(*, stage: Stage, notes: str) -> None:
    assert _gaps(notes=notes, commits={"abc1234": a_commit().build()}) == [StageEmpty(stage=stage)]


def test_a_missing_heading_counts_as_an_empty_stage() -> None:
    notes = phase_notes().build().replace("## the drill", "## drills")

    assert _gaps(notes=notes, commits={"abc1234": a_commit().build()}) == [StageEmpty(stage=Stage.DRILL)]


def test_an_i_write_section_with_neither_files_nor_a_waiver_is_not_recorded() -> None:
    notes = phase_notes().with_i_write("shalev wrote the relay.").build()

    assert _gaps(notes=notes, commits={}) == [IWriteNotRecorded()]


def test_a_waived_i_write_piece_needs_no_commit() -> None:
    notes = phase_notes().with_i_write("- **waived:** dropped by shalev on 3 december 2026, plumbing").build()

    assert _gaps(notes=notes, commits={}) == []


def test_an_unsigned_commit_is_named() -> None:
    assert _gaps(notes=phase_notes().build(), commits={"abc1234": a_commit().unsigned().build()}) == [
        CommitNotSigned(sha="abc1234")
    ]


def test_a_commit_git_cannot_find_is_named_and_its_files_count_as_uncommitted() -> None:
    assert _gaps(notes=phase_notes().build(), commits={"abc1234": CommitMissing()}) == [
        CommitNotFound(sha="abc1234"),
        FileNotCommitted(path="apps/worker/src/relay.py"),
    ]


def test_a_commit_dropped_from_main_by_a_rebase_is_named() -> None:
    assert _gaps(notes=phase_notes().build(), commits={"abc1234": a_commit().off_main().build()}) == [
        CommitNotInHistory(sha="abc1234")
    ]


def test_a_listed_file_no_listed_commit_touched_is_named() -> None:
    commits = {"abc1234": a_commit().touching("apps/worker/src/other.py").build()}

    assert _gaps(notes=phase_notes().build(), commits=commits) == [FileNotCommitted(path="apps/worker/src/relay.py")]


def test_a_commit_the_shell_never_inspected_counts_as_not_found() -> None:
    assert _gaps(notes=phase_notes().build(), commits={}) == [
        CommitNotFound(sha="abc1234"),
        FileNotCommitted(path="apps/worker/src/relay.py"),
    ]


def test_every_gap_is_listed_not_just_the_first() -> None:
    notes = phase_notes().with_drill("").with_explain_back("").with_i_write("").build()

    assert _gaps(notes=notes, commits={}) == [
        StageEmpty(stage=Stage.EXPLAIN_BACK),
        StageEmpty(stage=Stage.DRILL),
        IWriteNotRecorded(),
    ]


def test_the_i_write_piece_reads_several_files_and_commits() -> None:
    body = "- **files:** `apps/a.py`, `apps/b.py`\n- **commits:** abc1234, def5678"

    assert read_i_write(phase_notes().with_i_write(body).build()) == IWriteDone(
        files=("apps/a.py", "apps/b.py"), commits=("abc1234", "def5678")
    )


@pytest.mark.parametrize(
    "body",
    [
        "- **files:** `apps/a.py`",
        "- **commits:** abc1234",
        "- **files:**\n- **commits:** abc1234",
        "- **waived:** ",
        "- **waived:**",
    ],
)
def test_a_half_recorded_i_write_piece_is_unrecorded(body: str) -> None:
    assert read_i_write(phase_notes().with_i_write(body).build()) == IWriteUnrecorded()


def test_a_waiver_keeps_its_reason() -> None:
    notes = phase_notes().with_i_write("- **waived:** plumbing, no interview value").build()

    assert read_i_write(notes) == IWriteWaived(reason="plumbing, no interview value")


def test_a_phase_not_marked_done_on_the_board_is_named() -> None:
    workplan = a_workplan().with_status(phase="0.5", status="in progress").build()

    assert _gaps(notes=phase_notes().build(), commits={"abc1234": a_commit().build()}, workplan=workplan) == [
        BoardNotDone(phase="0.5")
    ]


def test_a_phase_missing_from_the_board_is_named() -> None:
    workplan = a_workplan().without_phase("0.5").build()

    assert _gaps(notes=phase_notes().build(), commits={"abc1234": a_commit().build()}, workplan=workplan) == [
        NotOnBoard(phase="0.5")
    ]


def test_the_phase_that_ends_a_milestone_needs_the_milestone_mock() -> None:
    workplan = a_workplan().with_status(phase="0.6", status="done").build()

    assert _gaps(
        notes=phase_notes().build(), commits={"abc1234": a_commit().build()}, workplan=workplan, phase="0.6"
    ) == [StageEmpty(stage=Stage.MILESTONE_MOCK)]


def test_a_recorded_milestone_mock_lets_the_milestone_close() -> None:
    workplan = a_workplan().with_status(phase="0.6", status="done").build()
    notes = phase_notes().with_milestone_mock("- q: walk me through the outbox. gap: the relay's ordering.").build()

    assert _gaps(notes=notes, commits={"abc1234": a_commit().build()}, workplan=workplan, phase="0.6") == []


def test_a_stage_holding_only_an_italic_placeholder_counts_as_empty() -> None:
    notes = phase_notes().with_drill("_break the relay mid-batch, then find the duplicate._").build()

    assert _gaps(notes=notes, commits={"abc1234": a_commit().build()}) == [StageEmpty(stage=Stage.DRILL)]


def test_a_placeholder_followed_by_a_real_answer_counts_as_recorded() -> None:
    notes = (
        phase_notes().with_drill("_break the relay._\n\nkilled it at message 40; the key caught the duplicate.").build()
    )

    assert _gaps(notes=notes, commits={"abc1234": a_commit().build()}) == []
