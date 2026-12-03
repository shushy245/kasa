import pytest
from involvement_gate.commit_facts import CommitMissing
from involvement_gate.gaps import (
    CommitNotFound,
    CommitNotInHistory,
    CommitNotSigned,
    FileNotCommitted,
    IWriteNotRecorded,
    StageEmpty,
    find_gaps,
)
from involvement_gate.phase_notes import IWriteDone, IWriteUnrecorded, IWriteWaived, Stage, read_i_write

from tests.builders.commit_facts import a_commit
from tests.builders.phase_notes import phase_notes


def test_a_phase_with_every_stage_recorded_has_no_gaps() -> None:
    assert find_gaps(notes=phase_notes().build(), commits={"abc1234": a_commit().build()}) == []


@pytest.mark.parametrize(
    ("stage", "notes"),
    [
        (Stage.EXPLAIN_BACK, phase_notes().with_explain_back("").build()),
        (Stage.DRILL, phase_notes().with_drill("   \n").build()),
        (Stage.PHASE_END_REVIEW, phase_notes().with_phase_end_review("").build()),
    ],
)
def test_an_empty_stage_is_named(*, stage: Stage, notes: str) -> None:
    assert find_gaps(notes=notes, commits={"abc1234": a_commit().build()}) == [StageEmpty(stage=stage)]


def test_a_missing_heading_counts_as_an_empty_stage() -> None:
    notes = phase_notes().build().replace("## the drill", "## drills")

    assert find_gaps(notes=notes, commits={"abc1234": a_commit().build()}) == [StageEmpty(stage=Stage.DRILL)]


def test_an_i_write_section_with_neither_files_nor_a_waiver_is_not_recorded() -> None:
    notes = phase_notes().with_i_write("shalev wrote the relay.").build()

    assert find_gaps(notes=notes, commits={}) == [IWriteNotRecorded()]


def test_a_waived_i_write_piece_needs_no_commit() -> None:
    notes = phase_notes().with_i_write("- **waived:** dropped by shalev on 3 december 2026, plumbing").build()

    assert find_gaps(notes=notes, commits={}) == []


def test_an_unsigned_commit_is_named() -> None:
    assert find_gaps(notes=phase_notes().build(), commits={"abc1234": a_commit().unsigned().build()}) == [
        CommitNotSigned(sha="abc1234")
    ]


def test_a_commit_git_cannot_find_is_named_and_its_files_count_as_uncommitted() -> None:
    assert find_gaps(notes=phase_notes().build(), commits={"abc1234": CommitMissing()}) == [
        CommitNotFound(sha="abc1234"),
        FileNotCommitted(path="apps/worker/src/relay.py"),
    ]


def test_a_commit_dropped_from_main_by_a_rebase_is_named() -> None:
    assert find_gaps(notes=phase_notes().build(), commits={"abc1234": a_commit().off_main().build()}) == [
        CommitNotInHistory(sha="abc1234")
    ]


def test_a_listed_file_no_listed_commit_touched_is_named() -> None:
    commits = {"abc1234": a_commit().touching("apps/worker/src/other.py").build()}

    assert find_gaps(notes=phase_notes().build(), commits=commits) == [
        FileNotCommitted(path="apps/worker/src/relay.py")
    ]


def test_a_commit_the_shell_never_inspected_counts_as_not_found() -> None:
    assert find_gaps(notes=phase_notes().build(), commits={}) == [
        CommitNotFound(sha="abc1234"),
        FileNotCommitted(path="apps/worker/src/relay.py"),
    ]


def test_every_gap_is_listed_not_just_the_first() -> None:
    notes = phase_notes().with_drill("").with_explain_back("").with_i_write("").build()

    assert find_gaps(notes=notes, commits={}) == [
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
