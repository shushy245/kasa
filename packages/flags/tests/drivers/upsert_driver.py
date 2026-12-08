# the upsert tests' view of upsert_flag: changes go in through `when`, the saved versions are checked in `then`.
import logging
from dataclasses import dataclass, field, replace

from kasa_flags.model import FeatureFlag, FlagChange
from kasa_flags.upsert import ID_PREFIX, upsert_flag

from tests.builders.feature_flag import a_flag_change
from tests.fakes.feature_flag_repository import FakeFeatureFlagRepository

_LOGGER = logging.getLogger("upsert_driver")


@dataclass
class _State:
    repository: FakeFeatureFlagRepository = field(default_factory=FakeFeatureFlagRepository)
    change: FlagChange = field(default_factory=lambda: a_flag_change().closed().build())
    versions: list[FeatureFlag] = field(default_factory=list)

    def upsert(self, change: FlagChange) -> None:
        self.change = change
        self.versions.append(upsert_flag(repository=self.repository, change=change, logger=_LOGGER))


class _Given:
    def __init__(self, state: _State) -> None:
        self._state = state

    def a_saved_flag(self) -> None:
        self._state.upsert(self._state.change)

    def a_deleted_flag(self) -> None:
        self._state.upsert(replace(self._state.change, deleted=True))

    def a_saved_flag_described_as(self, description: str) -> None:
        self._state.upsert(replace(self._state.change, description=description))


class _When:
    def __init__(self, state: _State) -> None:
        self._state = state

    def a_new_flag_is_upserted(self) -> None:
        self._state.upsert(self._state.change)

    def a_flag_with_key_is_upserted(self, key: str) -> None:
        self._state.upsert(replace(self._state.change, key=key))

    def the_flag_is_switched_on(self) -> None:
        self._state.upsert(replace(self._state.change, default_value=True))

    def the_flag_is_revived(self) -> None:
        self._state.upsert(replace(self._state.change, deleted=False))

    def the_flag_is_switched_on_without_a_description(self) -> None:
        self._state.upsert(replace(self._state.change, default_value=True, description=None))

    def a_new_flag_without_a_description_is_upserted(self) -> None:
        self._state.upsert(replace(self._state.change, description=None))


class _Then:
    def __init__(self, state: _State) -> None:
        self._state = state

    def the_id_has_the_flag_prefix(self) -> None:
        assert self._latest().id.startswith(f"{ID_PREFIX}_")

    def every_version_shares_one_id(self) -> None:
        assert len({version.id for version in self._state.versions}) == 1

    def the_flag_is_on(self) -> None:
        assert self._latest().default_value is True

    def the_flag_is_not_deleted(self) -> None:
        assert self._latest().deleted is False

    def the_saved_key_is(self, key: str) -> None:
        assert self._latest().key == key

    def the_description_is(self, description: str) -> None:
        assert self._latest().description == description

    def _latest(self) -> FeatureFlag:
        assert self._state.versions, "then: nothing was upserted"
        return self._state.versions[-1]


class UpsertDriver:
    def __init__(self) -> None:
        state = _State()
        self.given = _Given(state)
        self.when = _When(state)
        self.then = _Then(state)
