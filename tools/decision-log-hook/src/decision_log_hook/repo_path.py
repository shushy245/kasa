from pathlib import Path


def to_repo_relative(*, path: str, repo_root: Path) -> str | None:
    # resolve both sides so a symlinked folder (macOS /tmp is /private/tmp) can't hide a path from the matcher
    resolved = Path(path).resolve()
    resolved_root = repo_root.resolve()
    if not resolved.is_relative_to(resolved_root):
        return None

    return resolved.relative_to(resolved_root).as_posix()
