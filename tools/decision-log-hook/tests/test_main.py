import json
import subprocess
import sys
from pathlib import Path

# claude code blocks a tool call only on exit code 2. any other failure code lets the call through,
# so these run the real process to prove a failure blocks (pre-mortem 2).


def _run_hook(*, stdin: str, project_dir: Path | None) -> subprocess.CompletedProcess[str]:
    env = {} if project_dir is None else {"CLAUDE_PROJECT_DIR": str(project_dir)}

    return subprocess.run(  # noqa: S603 - fixed argv, the test's own interpreter
        [sys.executable, "-m", "decision_log_hook"], input=stdin, env=env, capture_output=True, text=True, check=False
    )


def _edit(path: Path) -> str:
    return json.dumps({"tool_name": "Write", "tool_input": {"file_path": str(path), "content": ""}})


def test_a_change_outside_the_repo_exits_0(tmp_path: Path) -> None:
    result = _run_hook(stdin=_edit(tmp_path / "elsewhere.md"), project_dir=tmp_path / "repo")

    assert (result.returncode, result.stderr) == (0, "")


def test_unreadable_input_exits_2_with_the_reason_on_stderr(tmp_path: Path) -> None:
    result = _run_hook(stdin="not json", project_dir=tmp_path)

    assert result.returncode == 2
    assert "crashed" in result.stderr


def test_a_missing_project_dir_exits_2(tmp_path: Path) -> None:
    result = _run_hook(stdin=_edit(tmp_path / "a.md"), project_dir=None)

    assert result.returncode == 2
    assert "CLAUDE_PROJECT_DIR" in result.stderr
