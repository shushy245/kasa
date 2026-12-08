# the client tests' view of FeatureFlagClient: a store that works or is down, one get_all, and what came back.
import logging
from dataclasses import dataclass, field

import pytest
from kasa_flags.client import FeatureFlagClient
from kasa_flags.model import FeatureFlag
from kasa_flags.overrides import NO_OVERRIDES, ValueOverrides
from kasa_flags.repository_port import FeatureFlagRepository
from kasa_flags.snapshot import FlagSnapshot
from kasa_flags.upsert import upsert_flag

from tests.builders.feature_flag import a_flag_change
from tests.fakes.feature_flag_repository import FakeFeatureFlagRepository
from tests.fakes.unreachable_repository import UnreachableFeatureFlagRepository

_LOGGER = logging.getLogger("client_driver")


@dataclass
class _State:
    caplog: pytest.LogCaptureFixture
    repository: FeatureFlagRepository = field(default_factory=FakeFeatureFlagRepository)
    stored: tuple[FeatureFlag, ...] = ()
    snapshot: FlagSnapshot | None = None


class _Given:
    def __init__(self, state: _State) -> None:
        self._state = state

    def a_stored_flag(self) -> None:
        saved = upsert_flag(repository=self._state.repository, change=a_flag_change().open().build(), logger=_LOGGER)
        self._state.stored = (*self._state.stored, saved)

    def the_store_is_down(self) -> None:
        self._state.repository = UnreachableFeatureFlagRepository()


class _When:
    def __init__(self, state: _State) -> None:
        self._state = state

    def flags_are_read(self, overrides: ValueOverrides = NO_OVERRIDES) -> None:
        client = FeatureFlagClient(repository=self._state.repository, logger=_LOGGER)
        self._state.caplog.clear()
        self._state.snapshot = client.get_all(overrides)


class _Then:
    def __init__(self, state: _State) -> None:
        self._state = state

    def the_snapshot_holds_the_stored_flags(self) -> None:
        assert self._snapshot().flags == self._state.stored

    def the_snapshot_holds_the_overrides(self, overrides: ValueOverrides) -> None:
        assert self._snapshot().overrides == overrides

    def the_snapshot_is_empty(self) -> None:
        assert self._snapshot().flags == ()

    def one_error_was_logged_naming_the_unreachable_store(self) -> None:
        assert [record.levelno for record in self._state.caplog.records] == [logging.ERROR]
        assert "store unreachable" in self._state.caplog.records[0].getMessage()

    def _snapshot(self) -> FlagSnapshot:
        assert self._state.snapshot is not None, "then: flags_are_read() never ran"
        return self._state.snapshot


class ClientDriver:
    def __init__(self, caplog: pytest.LogCaptureFixture) -> None:
        state = _State(caplog=caplog)
        self.given = _Given(state)
        self.when = _When(state)
        self.then = _Then(state)
