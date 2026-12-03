import os
import sys
from pathlib import Path

from decision_log_hook.hook import Allow

from involvement_gate.close_gate.gate import evaluate
from involvement_gate.git_commits import inspect_commit

# claude code blocks only on exit code 2: for PreToolUse it refuses the skill call, for UserPromptSubmit it drops
# the prompt. stderr goes to claude or to the user. every other non-zero code lets the call through.
_BLOCK = 2
_ALLOWED_SIGNERS = Path("tools") / "involvement-gate" / "allowed_signers"


def main() -> None:
    project_dir = os.environ.get("CLAUDE_PROJECT_DIR")
    if project_dir is None:
        sys.stderr.write("involvement gate: CLAUDE_PROJECT_DIR is not set, so the call is blocked\n")
        sys.exit(_BLOCK)
    repo_root = Path(project_dir)
    verdict = evaluate(
        raw_input=sys.stdin.read(),
        repo_root=repo_root,
        allowed_signers=repo_root / _ALLOWED_SIGNERS,
        inspect_commit=inspect_commit,
    )
    if isinstance(verdict, Allow):
        sys.exit(0)
    sys.stderr.write(f"{verdict.reason}\n")
    sys.exit(_BLOCK)


main()
