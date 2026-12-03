import json
from pathlib import Path

import pytest
from decision_log_hook.hook import Allow, Block, Verdict
from involvement_gate.edit_block.block import evaluate

from tests.builders.phase_notes import phase_notes

_RELAY = "apps/worker/src/relay.py"


@pytest.fixture
def repo_root(tmp_path: Path) -> Path:
    (tmp_path / "docs" / "phases").mkdir(parents=True)
    return tmp_path


def _given_phase(*, repo_root: Path, name: str, i_write: str) -> None:
    notes = phase_notes().with_i_write(i_write).build()
    (repo_root / "docs" / "phases" / f"{name}.md").write_text(notes)


def _claude_edits(*, repo_root: Path, path: Path, tool_name: str = "Edit") -> Verdict:
    payload = {"hook_event_name": "PreToolUse", "tool_name": tool_name, "tool_input": {"file_path": str(path)}}

    return evaluate(raw_input=json.dumps(payload), repo_root=repo_root)


def _assert_blocked_saying(verdict: Verdict, *fragments: str) -> None:
    assert isinstance(verdict, Block), verdict
    for fragment in fragments:
        assert fragment in verdict.reason, verdict.reason


@pytest.mark.parametrize("tool_name", ["Edit", "Write", "MultiEdit"])
def test_a_file_a_phase_lists_as_the_hand_written_piece_is_blocked(*, repo_root: Path, tool_name: str) -> None:
    _given_phase(repo_root=repo_root, name="0.5-events", i_write=f"- **files:** `{_RELAY}`\n- **commits:** abc1234")

    verdict = _claude_edits(repo_root=repo_root, path=repo_root / _RELAY, tool_name=tool_name)

    _assert_blocked_saying(verdict, _RELAY, "docs/phases/0.5-events.md", "shalev")


def test_a_listed_file_is_blocked_before_its_commit_exists(repo_root: Path) -> None:
    _given_phase(repo_root=repo_root, name="0.5-events", i_write=f"- **files:** `{_RELAY}`")

    _assert_blocked_saying(_claude_edits(repo_root=repo_root, path=repo_root / _RELAY), _RELAY)


def test_files_listed_in_any_phase_are_blocked(repo_root: Path) -> None:
    _given_phase(repo_root=repo_root, name="0.5-events", i_write=f"- **files:** `{_RELAY}`")
    _given_phase(repo_root=repo_root, name="0.9-routing", i_write="- **files:** `apps/geo/route.py`, `apps/geo/x.py`")

    _assert_blocked_saying(_claude_edits(repo_root=repo_root, path=repo_root / "apps/geo/x.py"), "0.9-routing")


def test_the_allowed_signers_file_is_always_blocked(repo_root: Path) -> None:
    path = repo_root / "tools" / "involvement-gate" / "allowed_signers"

    _assert_blocked_saying(_claude_edits(repo_root=repo_root, path=path), "allowed_signers")


def test_an_unlisted_file_passes(repo_root: Path) -> None:
    _given_phase(repo_root=repo_root, name="0.5-events", i_write=f"- **files:** `{_RELAY}`")

    assert _claude_edits(repo_root=repo_root, path=repo_root / "apps/worker/src/other.py") == Allow()


def test_a_waived_phase_blocks_nothing(repo_root: Path) -> None:
    _given_phase(repo_root=repo_root, name="0.1-repo", i_write="- **waived:** plumbing")

    assert _claude_edits(repo_root=repo_root, path=repo_root / _RELAY) == Allow()


def test_a_path_outside_the_repo_passes(*, repo_root: Path, tmp_path: Path) -> None:
    assert _claude_edits(repo_root=repo_root, path=tmp_path.parent / "elsewhere.py") == Allow()


def test_a_relative_or_dotted_path_still_matches(repo_root: Path) -> None:
    _given_phase(repo_root=repo_root, name="0.5-events", i_write=f"- **files:** `{_RELAY}`")

    verdict = _claude_edits(repo_root=repo_root, path=repo_root / "apps" / "worker" / ".." / "worker" / "src/relay.py")

    _assert_blocked_saying(verdict, _RELAY)


def test_unreadable_input_blocks(repo_root: Path) -> None:
    _assert_blocked_saying(evaluate(raw_input="not json", repo_root=repo_root), "crashed")


def test_a_protected_path_spelled_in_another_case_is_blocked(repo_root: Path) -> None:
    _given_phase(repo_root=repo_root, name="0.5-events", i_write=f"- **files:** `{_RELAY}`")

    verdict = _claude_edits(repo_root=repo_root, path=repo_root / "tools/involvement-gate/ALLOWED_SIGNERS")
    relay_verdict = _claude_edits(repo_root=repo_root, path=repo_root / _RELAY.upper())

    _assert_blocked_saying(verdict, "ALLOWED_SIGNERS")
    _assert_blocked_saying(relay_verdict, _RELAY.upper())
