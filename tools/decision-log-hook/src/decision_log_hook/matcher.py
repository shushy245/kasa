from collections.abc import Mapping, Sequence
from pathlib import PurePosixPath

from decision_log_hook.blockers import AdrMissing, AdrNotAccepted, Blocker, NoAdrYet
from decision_log_hook.registry import Crossroads

# exact on purpose: "Accepted", a trailing space or "superseded by 0007" all block (pre-mortem 4).
_ACCEPTED = "accepted"


def find_blockers(
    *, paths: Sequence[str], registry: Sequence[Crossroads], adr_statuses: Mapping[int, str]
) -> Sequence[Blocker]:
    """every crossroads governing any of the paths whose adr isn't exactly accepted, in registry order."""
    governing = [entry for entry in registry if _governs_any(crossroads=entry, paths=paths)]
    blockers = (_blocker_for(crossroads=entry, adr_statuses=adr_statuses) for entry in governing)

    return [blocker for blocker in blockers if blocker is not None]


def _governs_any(*, crossroads: Crossroads, paths: Sequence[str]) -> bool:
    # full_match: `**` spans any number of folders, and a bare file name matches only at the repo root.
    # without case, since macOS file systems ignore it: Apps/x.py is apps/x.py
    return any(
        PurePosixPath(path).full_match(glob, case_sensitive=False) for path in paths for glob in crossroads.globs
    )


def _blocker_for(*, crossroads: Crossroads, adr_statuses: Mapping[int, str]) -> Blocker | None:
    if crossroads.adr is None:
        return NoAdrYet(crossroads=crossroads)
    status = adr_statuses.get(crossroads.adr)
    if status is None:
        return AdrMissing(crossroads=crossroads, adr=crossroads.adr)
    if status != _ACCEPTED:
        return AdrNotAccepted(crossroads=crossroads, adr=crossroads.adr, status=status)

    return None
