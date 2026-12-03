from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from pathlib import Path
from typing import Protocol

from decision_log_hook.adr_status import read_adr_statuses
from decision_log_hook.blockers import AdrMissing, AdrNotAccepted, Blocker, NoAdrYet
from decision_log_hook.registry import Crossroads, load_registry
from decision_log_hook.repo_path import to_repo_relative
from decision_log_hook.tool_call import changed_path, parse_tool_call


class FindBlockers(Protocol):
    def __call__(
        self, *, paths: Sequence[str], registry: Sequence[Crossroads], adr_statuses: Mapping[int, str]
    ) -> Sequence[Blocker]: ...


@dataclass(frozen=True)
class Allow:
    pass


@dataclass(frozen=True)
class Block:
    reason: str


Verdict = Allow | Block


def evaluate(*, raw_input: str, repo_root: Path, find_blockers: FindBlockers) -> Verdict:
    """fails closed: any error becomes a block, so a crash never lets a change through (pre-mortem 2)."""
    try:
        return _decide(raw_input=raw_input, repo_root=repo_root, find_blockers=find_blockers)
    except Exception as error:  # every failure must block, whatever its type
        return Block(reason=f"decision-log hook crashed, so the change is blocked: {type(error).__name__}: {error}")


def _decide(*, raw_input: str, repo_root: Path, find_blockers: FindBlockers) -> Verdict:
    path = to_repo_relative(path=changed_path(parse_tool_call(raw_input)), repo_root=repo_root)
    if path is None:
        return Allow()
    decisions_dir = repo_root / "docs" / "decisions"
    registry = load_registry(path=decisions_dir / "crossroads.json")
    adr_numbers = {entry.adr for entry in registry if entry.adr is not None}
    adr_statuses = read_adr_statuses(decisions_dir=decisions_dir, adr_numbers=adr_numbers)
    blockers = find_blockers(paths=[path], registry=registry, adr_statuses=adr_statuses)
    if not blockers:
        return Allow()

    return Block(reason=_describe(path=path, blockers=blockers))


def _describe(*, path: str, blockers: Sequence[Blocker]) -> str:
    lines = [f"- {_describe_blocker(blocker)}" for blocker in blockers]
    header = f"decision-log hook: {path} belongs to a crossroads without an accepted adr (docs/decisions/README.md):"

    return "\n".join([header, *lines])


def _describe_blocker(blocker: Blocker) -> str:
    match blocker:
        case NoAdrYet(crossroads=crossroads):
            return f"{crossroads.id} ({crossroads.title}): no adr exists yet"
        case AdrMissing(crossroads=crossroads, adr=adr):
            return f"{crossroads.id} ({crossroads.title}): adr {adr:04d} has no file or no status line"
        case AdrNotAccepted(crossroads=crossroads, adr=adr, status=status):
            return f"{crossroads.id} ({crossroads.title}): adr {adr:04d} is '{status}', needs 'accepted'"
