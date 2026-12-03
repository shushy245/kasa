import json
import subprocess
from pathlib import Path

# the prompt hook runs on every prompt shalev types. a gate that can't start must block /story-done only,
# never every prompt (including the one asking claude to fix it).
_SCRIPT = Path(__file__).resolve().parents[1] / "prompt-hook.sh"


def _type_prompt(*, prompt: str, project_dir: Path) -> subprocess.CompletedProcess[str]:
    stdin = json.dumps({"hook_event_name": "UserPromptSubmit", "prompt": prompt})

    return subprocess.run(  # noqa: S603 - fixed argv
        ["/bin/sh", str(_SCRIPT)],  # noqa: S607
        input=stdin,
        env={"CLAUDE_PROJECT_DIR": str(project_dir), "PATH": "/usr/bin:/bin"},
        capture_output=True,
        text=True,
        check=False,
    )


def test_an_ordinary_prompt_passes_even_when_the_gate_cannot_start(tmp_path: Path) -> None:
    result = _type_prompt(prompt="what's next?", project_dir=tmp_path / "missing")

    assert result.returncode == 0


def test_story_done_is_blocked_when_the_gate_cannot_start(tmp_path: Path) -> None:
    result = _type_prompt(prompt="/story-done 0.5-events", project_dir=tmp_path / "missing")

    assert result.returncode == 2
