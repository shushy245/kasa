from collections.abc import Mapping
from pathlib import Path

from decision_log_hook.hook import Allow, Block, Verdict
from decision_log_hook.repo_path import to_repo_relative
from decision_log_hook.tool_call import changed_path, parse_tool_call

from involvement_gate.phase_notes import read_i_write_files
from involvement_gate.repo_paths import ALLOWED_SIGNERS, PHASES_DIR


def evaluate(*, raw_input: str, repo_root: Path) -> Verdict:
    """fails closed: any error blocks the edit (pre-mortem 2)."""
    try:
        return _decide(raw_input=raw_input, repo_root=repo_root)
    except Exception as error:  # every failure must block, whatever its type
        return Block(reason=f"i-write edit block crashed, so the edit is blocked: {type(error).__name__}: {error}")


def _decide(*, raw_input: str, repo_root: Path) -> Verdict:
    path = to_repo_relative(path=changed_path(parse_tool_call(raw_input)), repo_root=repo_root)
    if path is None:
        return Allow()
    # without case, since macOS file systems ignore it: ALLOWED_SIGNERS is allowed_signers
    owner = _protected_paths(repo_root).get(path.casefold())
    if owner is None:
        return Allow()

    return Block(
        reason=f"i-write edit block: {path} is shalev's to write ({owner}). claude reviews it and writes none of it."
    )


def _protected_paths(repo_root: Path) -> Mapping[str, str]:
    """every protected path, casefolded, mapped to where it is listed."""
    listed = {
        file.casefold(): f"listed in {PHASES_DIR}/{notes_file.name}"
        for notes_file in sorted((repo_root / PHASES_DIR).glob("*.md"))
        for file in read_i_write_files(notes_file.read_text())
    }

    return {**listed, ALLOWED_SIGNERS.casefold(): "the allowed signers file, the trust anchor for his signed commits"}
