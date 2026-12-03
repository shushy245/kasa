from pathlib import Path, PurePosixPath


def to_repo_relative(*, path: str, repo_root: Path) -> str | None:
    # resolve both sides so a symlinked folder (macOS /tmp is /private/tmp) can't hide a path from the matcher
    resolved = Path(path).resolve()
    root_parts = _casefolded(resolved_parts=repo_root.resolve().parts)
    # compared without case: macOS file systems ignore it, so /users/x/repo is the repo too
    if _casefolded(resolved_parts=resolved.parts[: len(root_parts)]) != root_parts:
        return None

    return PurePosixPath(*resolved.parts[len(root_parts) :]).as_posix()


def _casefolded(*, resolved_parts: tuple[str, ...]) -> tuple[str, ...]:
    return tuple(part.casefold() for part in resolved_parts)
