from pathlib import Path

from decision_log_hook.adr_status import read_adr_statuses
from decision_log_hook.registry import load_registry

# the real registry, checked in ci: a typo here would make the hook block every change, so it fails here first.
_DECISIONS_DIR = Path(__file__).resolve().parents[3] / "docs" / "decisions"


def test_the_repo_registry_loads_with_unique_ids() -> None:
    registry = load_registry(path=_DECISIONS_DIR / "crossroads.json")

    ids = [entry.id for entry in registry]
    assert len(ids) == len(set(ids))


def test_every_adr_the_repo_registry_names_has_a_status() -> None:
    registry = load_registry(path=_DECISIONS_DIR / "crossroads.json")
    named = {entry.adr for entry in registry if entry.adr is not None}

    assert set(read_adr_statuses(decisions_dir=_DECISIONS_DIR, adr_numbers=named)) == named
