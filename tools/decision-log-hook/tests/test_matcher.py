import pytest
from decision_log_hook.blockers import AdrMissing, AdrNotAccepted, NoAdrYet
from decision_log_hook.matcher import find_blockers

from tests.builders.crossroads import a_crossroads

_CI = a_crossroads().with_id("0.1-ci").with_globs(".github/workflows/**").with_adr(3).build()
_BROKER = a_crossroads().with_id("0.9-broker").with_globs("apps/worker/**", "pyproject.toml").build()


def test_a_path_no_crossroads_governs_passes() -> None:
    assert find_blockers(paths=["docs/notes.md"], registry=[_CI, _BROKER], adr_statuses={3: "proposed"}) == []


def test_an_accepted_adr_lets_its_paths_through() -> None:
    assert find_blockers(paths=[".github/workflows/ci.yml"], registry=[_CI], adr_statuses={3: "accepted"}) == []


def test_a_new_file_deep_in_a_watched_folder_is_matched() -> None:
    blockers = find_blockers(paths=["apps/worker/src/consumer/new.py"], registry=[_BROKER], adr_statuses={})

    assert blockers == [NoAdrYet(crossroads=_BROKER)]


def test_a_root_file_glob_does_not_match_the_same_name_deeper() -> None:
    assert find_blockers(paths=["tools/x/pyproject.toml"], registry=[_BROKER], adr_statuses={}) == []


def test_an_adr_with_no_status_blocks_as_missing() -> None:
    blockers = find_blockers(paths=[".github/workflows/ci.yml"], registry=[_CI], adr_statuses={})

    assert blockers == [AdrMissing(crossroads=_CI, adr=3)]


@pytest.mark.parametrize("status", ["proposed", "Accepted", "accepted ", " accepted", "superseded by 0007", ""])
def test_anything_but_exactly_accepted_blocks(status: str) -> None:
    blockers = find_blockers(paths=[".github/workflows/ci.yml"], registry=[_CI], adr_statuses={3: status})

    assert blockers == [AdrNotAccepted(crossroads=_CI, adr=3, status=status)]


def test_every_blocking_crossroads_is_named_once() -> None:
    blockers = find_blockers(
        paths=["pyproject.toml", "apps/worker/a.py", ".github/workflows/ci.yml"],
        registry=[_CI, _BROKER],
        adr_statuses={3: "proposed"},
    )

    assert blockers == [AdrNotAccepted(crossroads=_CI, adr=3, status="proposed"), NoAdrYet(crossroads=_BROKER)]


def test_a_path_spelled_in_another_case_is_still_matched() -> None:
    blockers = find_blockers(paths=["Apps/Worker/consumer.py"], registry=[_BROKER], adr_statuses={})

    assert blockers == [NoAdrYet(crossroads=_BROKER)]
