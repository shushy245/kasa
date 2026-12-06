import json
from pathlib import Path

from decision_log_hook.hook import Allow, Block, Verdict
from involvement_gate.close_gate.gate import evaluate
from involvement_gate.commit_facts import CommitFacts, CommitMissing

from tests.builders.status_board import a_workplan


class _FakeCommits:
    def __init__(self) -> None:
        self.facts: dict[str, CommitFacts] = {}
        self.asked: list[str] = []

    def __call__(self, *, repo_root: Path, sha: str, allowed_signers: Path) -> CommitFacts:  # noqa: ARG002 - the port's signature
        self.asked.append(sha)
        return self.facts.get(sha, CommitMissing())


class _Given:
    def __init__(self, driver: "CloseGateDriver") -> None:
        self._driver = driver

    def phase_notes(self, *, story: str, notes: str) -> None:
        self._driver.phases_dir.joinpath(f"{story}.md").write_text(notes)

    def workplan(self, text: str) -> None:
        self._driver.workplan_file.write_text(text)

    def a_commit(self, *, sha: str, facts: CommitFacts) -> None:
        self._driver.commits.facts[sha] = facts


class _When:
    def __init__(self, driver: "CloseGateDriver") -> None:
        self._driver = driver

    def claude_invokes_skill(self, *, skill: str, args: str) -> None:
        payload = {"hook_event_name": "PreToolUse", "tool_name": "Skill", "tool_input": {"skill": skill, "args": args}}
        self.the_gate_receives(json.dumps(payload))

    def shalev_types(self, prompt: str) -> None:
        self.the_gate_receives(json.dumps({"hook_event_name": "UserPromptSubmit", "prompt": prompt}))

    def the_gate_receives(self, raw_input: str) -> None:
        self._driver.verdict = evaluate(
            raw_input=raw_input,
            repo_root=self._driver.repo_root,
            allowed_signers=self._driver.allowed_signers,
            inspect_commit=self._driver.commits,
        )


class _Then:
    def __init__(self, driver: "CloseGateDriver") -> None:
        self._driver = driver

    def the_close_is_allowed(self) -> None:
        assert isinstance(self._driver.verdict, Allow), self._driver.verdict

    def the_close_is_refused_saying(self, *fragments: str) -> None:
        verdict = self._driver.verdict
        assert isinstance(verdict, Block), verdict
        for fragment in fragments:
            assert fragment in verdict.reason, verdict.reason

    def git_was_asked_about(self, *shas: str) -> None:
        assert self._driver.commits.asked == list(shas)


class CloseGateDriver:
    def __init__(self, repo_root: Path) -> None:
        self.repo_root = repo_root
        self.phases_dir = repo_root / "docs" / "phases"
        self.phases_dir.mkdir(parents=True)
        self.workplan_file = repo_root / "docs" / "workplan.md"
        self.workplan_file.write_text(a_workplan().build())
        self.allowed_signers = repo_root / "allowed_signers"
        self.commits = _FakeCommits()
        self.verdict: Verdict | None = None
        self.given = _Given(self)
        self.when = _When(self)
        self.then = _Then(self)
