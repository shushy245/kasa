from dataclasses import dataclass

from decision_log_hook.registry import Crossroads


@dataclass(frozen=True)
class NoAdrYet:
    """the crossroads has no adr in the registry."""

    crossroads: Crossroads


@dataclass(frozen=True)
class AdrMissing:
    """the registry names an adr, but no file or no status line holds it."""

    crossroads: Crossroads
    adr: int


@dataclass(frozen=True)
class AdrNotAccepted:
    """the adr exists and its status is anything but exactly accepted."""

    crossroads: Crossroads
    adr: int
    status: str


Blocker = NoAdrYet | AdrMissing | AdrNotAccepted
