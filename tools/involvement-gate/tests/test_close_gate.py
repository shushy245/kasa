from pathlib import Path

import pytest

from tests.builders.commit_facts import a_commit
from tests.builders.phase_notes import phase_notes
from tests.builders.status_board import a_workplan
from tests.drivers.close_gate_driver import CloseGateDriver

_STORY = "0.5-events-outbox"


@pytest.fixture
def driver(tmp_path: Path) -> CloseGateDriver:
    return CloseGateDriver(tmp_path)


def test_a_phase_with_every_stage_recorded_closes(driver: CloseGateDriver) -> None:
    driver.given.phase_notes(story=_STORY, notes=phase_notes().build())
    driver.given.a_commit(sha="abc1234", facts=a_commit().build())

    driver.when.claude_invokes_skill(skill="story-done", args=_STORY)

    driver.then.the_close_is_allowed()
    driver.then.git_was_asked_about("abc1234")


def test_a_missing_stage_is_refused_and_named(driver: CloseGateDriver) -> None:
    driver.given.phase_notes(story=_STORY, notes=phase_notes().with_drill("").build())
    driver.given.a_commit(sha="abc1234", facts=a_commit().build())

    driver.when.claude_invokes_skill(skill="story-done", args=_STORY)

    driver.then.the_close_is_refused_saying(_STORY, "the drill", f"docs/phases/{_STORY}.md")


def test_an_unsigned_i_write_commit_is_refused_and_named(driver: CloseGateDriver) -> None:
    driver.given.phase_notes(story=_STORY, notes=phase_notes().build())
    driver.given.a_commit(sha="abc1234", facts=a_commit().unsigned().build())

    driver.when.claude_invokes_skill(skill="story-done", args=_STORY)

    driver.then.the_close_is_refused_saying("abc1234", "not signed")


def test_every_gap_is_named_in_one_refusal(driver: CloseGateDriver) -> None:
    notes = phase_notes().with_explain_back("").with_phase_end_review("").with_i_write("").build()
    driver.given.phase_notes(story=_STORY, notes=notes)

    driver.when.claude_invokes_skill(skill="story-done", args=_STORY)

    driver.then.the_close_is_refused_saying("the explain-back", "the phase-end review", "the hand-written piece")


def test_a_phase_still_open_on_the_status_board_is_refused(driver: CloseGateDriver) -> None:
    driver.given.workplan(a_workplan().with_status(phase="0.5", status="in progress").build())
    driver.given.phase_notes(story=_STORY, notes=phase_notes().build())
    driver.given.a_commit(sha="abc1234", facts=a_commit().build())

    driver.when.claude_invokes_skill(skill="story-done", args=_STORY)

    driver.then.the_close_is_refused_saying("status board", "0.5", "done")


def test_the_milestone_end_is_refused_without_the_mock(driver: CloseGateDriver) -> None:
    driver.given.workplan(a_workplan().with_status(phase="0.6", status="done").build())
    driver.given.phase_notes(story="0.6-broker", notes=phase_notes().build())
    driver.given.a_commit(sha="abc1234", facts=a_commit().build())

    driver.when.claude_invokes_skill(skill="story-done", args="0.6-broker")

    driver.then.the_close_is_refused_saying("the milestone mock")


def test_shalev_typing_story_done_is_gated_too(driver: CloseGateDriver) -> None:
    driver.given.phase_notes(story=_STORY, notes=phase_notes().with_drill("").build())

    driver.when.shalev_types(f"/story-done {_STORY}")

    driver.then.the_close_is_refused_saying("the drill")


@pytest.mark.parametrize("prompt", ["what's next?", "/story-start 0.5-events-outbox", "explain /story-done to me"])
def test_any_other_prompt_passes(*, driver: CloseGateDriver, prompt: str) -> None:
    driver.when.shalev_types(prompt)

    driver.then.the_close_is_allowed()


def test_any_other_skill_passes(driver: CloseGateDriver) -> None:
    driver.when.claude_invokes_skill(skill="story-start", args=_STORY)

    driver.then.the_close_is_allowed()


def test_a_story_with_no_phase_notes_is_refused(driver: CloseGateDriver) -> None:
    driver.when.claude_invokes_skill(skill="story-done", args="0.9-routing")

    driver.then.the_close_is_refused_saying("docs/phases/0.9-routing.md", "no phase notes")


@pytest.mark.parametrize("args", ["", "   ", "../../etc/passwd", "0.5/../../secrets"])
def test_a_missing_or_unsafe_story_name_is_refused(*, driver: CloseGateDriver, args: str) -> None:
    driver.when.claude_invokes_skill(skill="story-done", args=args)

    driver.then.the_close_is_refused_saying("story name")


def test_unreadable_input_is_refused_rather_than_let_through(driver: CloseGateDriver) -> None:
    driver.when.the_gate_receives("not json")

    driver.then.the_close_is_refused_saying("crashed")
