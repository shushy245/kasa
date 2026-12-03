from pathlib import Path

import pytest
from decision_log_hook.blockers import AdrMissing, AdrNotAccepted, NoAdrYet

from tests.builders.crossroads import a_crossroads
from tests.drivers.hook_driver import HookDriver


@pytest.fixture
def driver(tmp_path: Path) -> HookDriver:
    return HookDriver(tmp_path)


def test_an_edit_the_matcher_lets_through_is_allowed(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().build())

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "main.ts")

    driver.then.the_change_is_allowed()


def test_the_matcher_gets_the_path_repo_relative(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().build())

    driver.when.claude_edits(driver.repo_root / "apps" / "worker" / "consumer.py")

    driver.then.the_matcher_saw_paths("apps/worker/consumer.py")


@pytest.mark.parametrize(
    ("tool_name", "path_field"),
    [("Edit", "file_path"), ("Write", "file_path"), ("MultiEdit", "file_path"), ("NotebookEdit", "notebook_path")],
)
def test_every_file_editing_tool_reaches_the_matcher(*, driver: HookDriver, tool_name: str, path_field: str) -> None:
    driver.given.the_registry(a_crossroads().build())

    driver.when.claude_calls(tool_name=tool_name, tool_input={path_field: str(driver.repo_root / "apps" / "x.py")})

    driver.then.the_matcher_saw_paths("apps/x.py")


def test_the_matcher_gets_every_registry_entry(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().with_id("0.3-orm").build(), a_crossroads().with_id("0.9-broker").build())

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "db.ts")

    driver.then.the_matcher_saw_registry_ids("0.3-orm", "0.9-broker")


def test_the_matcher_gets_each_adr_status_as_written(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().with_adr(1).build(), a_crossroads().with_adr(4).build())
    driver.given.an_adr(number=1, status_line="- **status:** accepted")
    driver.given.an_adr(number=4, status_line="- **status:** Accepted ")

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "main.ts")

    driver.then.the_matcher_saw_statuses({1: "accepted", 4: "Accepted "})


def test_an_adr_with_no_file_or_no_status_line_has_no_status(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().with_adr(5).build(), a_crossroads().with_adr(6).build())
    driver.given.an_adr(number=6, status_line="status: accepted")

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "main.ts")

    driver.then.the_matcher_saw_statuses({})


def test_a_crossroads_with_no_adr_is_named_when_it_blocks(driver: HookDriver) -> None:
    broker = a_crossroads().with_id("0.9-broker").with_title("the broker").build()
    driver.given.the_registry(broker)
    driver.given.the_matcher_blocks_with(NoAdrYet(crossroads=broker))

    driver.when.claude_edits(driver.repo_root / "apps" / "worker" / "consumer.py")

    driver.then.the_change_is_blocked_saying("apps/worker/consumer.py", "0.9-broker", "the broker", "no adr exists yet")


def test_an_adr_that_is_not_accepted_is_named_with_its_status(driver: HookDriver) -> None:
    orm = a_crossroads().with_id("0.3-orm").with_adr(7).build()
    driver.given.the_registry(orm)
    driver.given.the_matcher_blocks_with(AdrNotAccepted(crossroads=orm, adr=7, status="proposed"))

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "db.ts")

    driver.then.the_change_is_blocked_saying("0.3-orm", "adr 0007", "'proposed'", "needs 'accepted'")


def test_an_adr_the_registry_names_but_no_file_holds_is_named(driver: HookDriver) -> None:
    orm = a_crossroads().with_id("0.3-orm").with_adr(7).build()
    driver.given.the_registry(orm)
    driver.given.the_matcher_blocks_with(AdrMissing(crossroads=orm, adr=7))

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "db.ts")

    driver.then.the_change_is_blocked_saying("0.3-orm", "adr 0007", "no file or no status line")


def test_a_path_outside_the_repo_passes_without_asking_the_matcher(*, driver: HookDriver, tmp_path: Path) -> None:
    driver.given.the_registry(a_crossroads().build())

    driver.when.claude_edits(tmp_path.parent / "elsewhere" / "notes.md")

    driver.then.the_change_is_allowed()
    driver.then.the_matcher_was_not_called()


def test_a_matcher_crash_blocks_instead_of_letting_the_change_through(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().build())
    driver.given.the_matcher_crashes()

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "main.ts")

    driver.then.the_change_is_blocked_saying("crashed", "find_blockers: boom")


def test_input_the_hook_cannot_read_blocks(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().build())

    driver.when.the_hook_receives('{"tool_name": "Edit", "tool_input": {}}')

    driver.then.the_change_is_blocked_saying("crashed", "file_path")


def test_an_unexpected_tool_blocks(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().build())

    driver.when.claude_calls(tool_name="Bash", tool_input={"command": "sed -i s/a/b/ apps/api/main.ts"})

    driver.then.the_change_is_blocked_saying("crashed", "Bash")


def test_a_broken_registry_blocks(driver: HookDriver) -> None:
    driver.given.the_registry_file_reads('[{"id": "0.3-orm"}]')

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "main.ts")

    driver.then.the_change_is_blocked_saying("crashed", "globs")


def test_two_adr_files_with_one_number_block(driver: HookDriver) -> None:
    driver.given.the_registry(a_crossroads().with_adr(3).build())
    driver.given.an_adr(number=3, status_line="- **status:** accepted")
    driver.given.an_adr(number=3, status_line="- **status:** proposed", slug="a-copy")

    driver.when.claude_edits(driver.repo_root / "apps" / "api" / "main.ts")

    driver.then.the_change_is_blocked_saying("crashed", "adr 0003")
