import json
from collections.abc import Mapping, Sequence
from pathlib import Path

from decision_log_hook.blockers import Blocker
from decision_log_hook.hook import Allow, Block, Verdict, evaluate
from decision_log_hook.registry import Crossroads


class _FakeMatcher:
    def __init__(self) -> None:
        self.blockers: Sequence[Blocker] = ()
        self.error: Exception | None = None
        self.calls: list[tuple[Sequence[str], Sequence[Crossroads], Mapping[int, str]]] = []

    def __call__(
        self, *, paths: Sequence[str], registry: Sequence[Crossroads], adr_statuses: Mapping[int, str]
    ) -> Sequence[Blocker]:
        self.calls.append((paths, registry, adr_statuses))
        if self.error is not None:
            raise self.error
        return self.blockers


class _Given:
    def __init__(self, driver: "HookDriver") -> None:
        self._driver = driver

    def the_registry(self, *crossroads: Crossroads) -> None:
        entries = [entry.model_dump() for entry in crossroads]
        self._driver.decisions_dir.joinpath("crossroads.json").write_text(json.dumps(entries))

    def the_registry_file_reads(self, raw: str) -> None:
        self._driver.decisions_dir.joinpath("crossroads.json").write_text(raw)

    def an_adr(self, *, number: int, status_line: str, slug: str = "a-decision") -> None:
        body = f"# {number:04d} - a decision\n\n{status_line}\n- **date:** 2026-12-03\n"
        self._driver.decisions_dir.joinpath(f"{number:04d}-{slug}.md").write_text(body)

    def the_matcher_blocks_with(self, *blockers: Blocker) -> None:
        self._driver.matcher.blockers = blockers

    def the_matcher_crashes(self) -> None:
        self._driver.matcher.error = RuntimeError("find_blockers: boom")


class _When:
    def __init__(self, driver: "HookDriver") -> None:
        self._driver = driver

    def claude_calls(self, *, tool_name: str, tool_input: Mapping[str, str]) -> None:
        payload = {
            "session_id": "s1",
            "hook_event_name": "PreToolUse",
            "tool_name": tool_name,
            "tool_input": tool_input,
        }
        self.the_hook_receives(json.dumps(payload))

    def claude_edits(self, path: Path) -> None:
        self.claude_calls(tool_name="Edit", tool_input={"file_path": str(path), "old_string": "a", "new_string": "b"})

    def the_hook_receives(self, raw_input: str) -> None:
        self._driver.verdict = evaluate(
            raw_input=raw_input, repo_root=self._driver.repo_root, find_blockers=self._driver.matcher
        )


class _Then:
    def __init__(self, driver: "HookDriver") -> None:
        self._driver = driver

    def the_change_is_allowed(self) -> None:
        assert isinstance(self._driver.verdict, Allow), self._driver.verdict

    def the_change_is_blocked_saying(self, *fragments: str) -> None:
        verdict = self._driver.verdict
        assert isinstance(verdict, Block), verdict
        for fragment in fragments:
            assert fragment in verdict.reason, verdict.reason

    def the_matcher_saw_paths(self, *paths: str) -> None:
        assert [call[0] for call in self._driver.matcher.calls] == [list(paths)]

    def the_matcher_saw_statuses(self, statuses: Mapping[int, str]) -> None:
        assert [call[2] for call in self._driver.matcher.calls] == [statuses]

    def the_matcher_saw_registry_ids(self, *ids: str) -> None:
        assert [[entry.id for entry in call[1]] for call in self._driver.matcher.calls] == [list(ids)]

    def the_matcher_was_not_called(self) -> None:
        assert self._driver.matcher.calls == []


class HookDriver:
    def __init__(self, repo_root: Path) -> None:
        self.repo_root = repo_root
        self.decisions_dir = repo_root / "docs" / "decisions"
        self.decisions_dir.mkdir(parents=True)
        self.matcher = _FakeMatcher()
        self.verdict: Verdict | None = None
        self.given = _Given(self)
        self.when = _When(self)
        self.then = _Then(self)
