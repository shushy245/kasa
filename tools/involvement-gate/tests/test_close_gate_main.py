import json
import subprocess
import sys
from pathlib import Path

# claude code blocks only on exit code 2, so these run the real process to prove a refusal is a block (pre-mortem 2).


def _run_gate(*, stdin: str, project_dir: Path | None) -> subprocess.CompletedProcess[str]:
    env = {} if project_dir is None else {"CLAUDE_PROJECT_DIR": str(project_dir)}

    return subprocess.run(  # noqa: S603 - fixed argv, the test's own interpreter
        [sys.executable, "-m", "involvement_gate.close_gate"],
        input=stdin,
        env=env,
        capture_output=True,
        text=True,
        check=False,
    )


def _skill(*, skill: str, args: str) -> str:
    return json.dumps(
        {"hook_event_name": "PreToolUse", "tool_name": "Skill", "tool_input": {"skill": skill, "args": args}}
    )


def test_another_skill_exits_0(tmp_path: Path) -> None:
    result = _run_gate(stdin=_skill(skill="story-start", args="0.5-x"), project_dir=tmp_path)

    assert (result.returncode, result.stderr) == (0, "")


def test_a_refused_close_exits_2_with_the_reason_on_stderr(tmp_path: Path) -> None:
    result = _run_gate(stdin=_skill(skill="story-done", args="0.5-x"), project_dir=tmp_path)

    assert result.returncode == 2
    assert "no phase notes" in result.stderr


def test_unreadable_input_exits_2(tmp_path: Path) -> None:
    result = _run_gate(stdin="not json", project_dir=tmp_path)

    assert result.returncode == 2
    assert "crashed" in result.stderr


def test_a_missing_project_dir_exits_2() -> None:
    result = _run_gate(stdin=_skill(skill="story-done", args="0.5-x"), project_dir=None)

    assert result.returncode == 2
    assert "CLAUDE_PROJECT_DIR" in result.stderr
