import os
import sys
from pathlib import Path

from decision_log_hook.hook import Allow, evaluate
from decision_log_hook.matcher import find_blockers

# claude code blocks the tool call only on exit code 2 and shows stderr to claude. every other non-zero code
# lets the call through, so every failure here exits 2.
_BLOCK = 2


def main() -> None:
    project_dir = os.environ.get("CLAUDE_PROJECT_DIR")
    if project_dir is None:
        sys.stderr.write("decision-log hook: CLAUDE_PROJECT_DIR is not set, so the change is blocked\n")
        sys.exit(_BLOCK)
    verdict = evaluate(raw_input=sys.stdin.read(), repo_root=Path(project_dir), find_blockers=find_blockers)
    if isinstance(verdict, Allow):
        sys.exit(0)
    sys.stderr.write(f"{verdict.reason}\n")
    sys.exit(_BLOCK)


main()
