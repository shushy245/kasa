# the repository contract's view of a FeatureFlagRepository. tests name flags by alias; the driver keeps the saved
# rows, the last read and the last refusal. the assertions live here (`then`), never in a test body.
from dataclasses import dataclass, field

from kasa_flags.cli import FlagState
from kasa_flags.ids import generate_unique_id
from kasa_flags.model import FeatureFlag, FeatureFlagDraft
from kasa_flags.repository_port import FeatureFlagRepository
from kasa_flags.upsert import ID_PREFIX

from tests.builders.feature_flag import a_flag_draft

_STATE_MAP = {True: FlagState.ON, False: FlagState.OFF}


@dataclass
class _State:
    repository: FeatureFlagRepository
    saved: dict[str, FeatureFlag] = field(default_factory=dict)
    first_versions: dict[str, FeatureFlag] = field(default_factory=dict)
    read_all: tuple[FeatureFlag, ...] = ()
    found: FeatureFlag | None = None
    history: tuple[FeatureFlag, ...] = ()
    refusal: Exception | None = None

    def create(self, *, alias: str, draft: FeatureFlagDraft) -> None:
        saved = self.repository.save(flag_id=generate_unique_id(ID_PREFIX), draft=draft, expected_updated_at=None)
        self.saved[alias] = saved
        self.first_versions[alias] = saved

    def save_version(self, *, alias: str, draft: FeatureFlagDraft, token_from: FeatureFlag) -> None:
        try:
            self.saved[alias] = self.repository.save(
                flag_id=token_from.id, draft=draft, expected_updated_at=token_from.updated_at
            )
        except Exception as error:  # which error it was is checked in `then`
            self.refusal = error


class _Given:
    def __init__(self, state: _State) -> None:
        self._state = state

    def an_open_flag(self, alias: str) -> None:
        self._state.create(alias=alias, draft=a_flag_draft().open().build())

    def a_closed_flag(self, alias: str) -> None:
        self._state.create(alias=alias, draft=a_flag_draft().closed().build())

    def a_deleted_flag(self, alias: str) -> None:
        self._state.create(alias=alias, draft=a_flag_draft().deleted().build())


class _When:
    def __init__(self, state: _State) -> None:
        self._state = state

    def all_flags_are_read(self) -> None:
        self._state.read_all = self._state.repository.find_all()

    def the_flag_is_found_by_key(self, alias: str) -> None:
        self._state.found = self._state.repository.find_one_by_key(self._state.saved[alias].key)

    def an_unknown_key_is_found(self) -> None:
        self._state.found = self._state.repository.find_one_by_key("NO_SUCH_FLAG")

    def the_flag_is_closed(self, alias: str) -> None:
        current = self._state.saved[alias]
        draft = a_flag_draft().with_key(current.key).closed().build()
        self._state.save_version(alias=alias, draft=draft, token_from=current)

    def the_history_is_read(self, alias: str) -> None:
        self._state.history = self._state.repository.find_history(self._state.saved[alias].id)

    def the_flag_is_saved_with_its_first_token(self, alias: str) -> None:
        first = self._state.first_versions[alias]
        draft = a_flag_draft().with_key(first.key).build()
        self._state.save_version(alias=alias, draft=draft, token_from=first)

    def a_second_flag_takes_the_key_of(self, alias: str) -> None:
        draft = a_flag_draft().with_key(self._state.saved[alias].key).build()
        try:
            self._state.repository.save(flag_id=generate_unique_id(ID_PREFIX), draft=draft, expected_updated_at=None)
        except Exception as error:  # which error it was is checked in `then`
            self._state.refusal = error


class _Then:
    def __init__(self, state: _State) -> None:
        self._state = state

    def the_read_shows(self, *, alias: str, state: FlagState) -> None:
        read = {flag.key: _STATE_MAP[flag.default_value] for flag in self._state.read_all}
        assert read[self._state.saved[alias].key] == state

    def the_read_leaves_out(self, alias: str) -> None:
        assert self._state.saved[alias].key not in {flag.key for flag in self._state.read_all}

    def the_found_flag_is(self, alias: str) -> None:
        assert self._state.found == self._state.saved[alias]

    def nothing_was_found(self) -> None:
        assert self._state.found is None

    def the_history_is(self, states: list[FlagState]) -> None:
        assert [_STATE_MAP[flag.default_value] for flag in self._state.history] == states

    def the_save_was_refused_with(self, error_type: type[Exception]) -> None:
        assert isinstance(self._state.refusal, error_type), (
            f"expected {error_type.__name__}, got {self._state.refusal!r}"
        )


class RepositoryDriver:
    def __init__(self, repository: FeatureFlagRepository) -> None:
        state = _State(repository=repository)
        self.given = _Given(state)
        self.when = _When(state)
        self.then = _Then(state)
