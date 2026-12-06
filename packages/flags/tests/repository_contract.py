# one suite for every FeatureFlagRepository (anchor's feature-flag-client-contract-test.go, moved to the repository).
# a subclass supplies the `repository` fixture; the fake runs it in the unit run, postgres in the integration run.
import pytest
from kasa_flags.cli import FlagState
from kasa_flags.repository_port import DuplicateKeyError, FeatureFlagRepository, OptimisticLockError

from tests.drivers.repository_driver import RepositoryDriver


class RepositoryContract:
    @pytest.fixture
    def driver(self, repository: FeatureFlagRepository) -> RepositoryDriver:
        return RepositoryDriver(repository)

    def test_find_all_returns_saved_flags_with_their_values(self, driver: RepositoryDriver) -> None:
        driver.given.an_open_flag("on")
        driver.given.a_closed_flag("off")

        driver.when.all_flags_are_read()

        driver.then.the_read_shows(alias="on", state=FlagState.ON)
        driver.then.the_read_shows(alias="off", state=FlagState.OFF)

    def test_find_all_leaves_out_deleted_flags(self, driver: RepositoryDriver) -> None:
        driver.given.a_deleted_flag("gone")

        driver.when.all_flags_are_read()

        driver.then.the_read_leaves_out("gone")

    def test_find_one_by_key_returns_the_saved_flag(self, driver: RepositoryDriver) -> None:
        driver.given.a_closed_flag("flag")

        driver.when.the_flag_is_found_by_key("flag")

        driver.then.the_found_flag_is("flag")

    def test_find_one_by_key_returns_none_for_an_unknown_key(self, driver: RepositoryDriver) -> None:
        driver.when.an_unknown_key_is_found()

        driver.then.nothing_was_found()

    def test_a_new_version_replaces_the_old_value(self, driver: RepositoryDriver) -> None:
        driver.given.an_open_flag("flag")

        driver.when.the_flag_is_closed("flag")
        driver.when.all_flags_are_read()

        driver.then.the_read_shows(alias="flag", state=FlagState.OFF)

    def test_history_lists_every_version_newest_first(self, driver: RepositoryDriver) -> None:
        driver.given.an_open_flag("flag")

        driver.when.the_flag_is_closed("flag")
        driver.when.the_history_is_read("flag")

        driver.then.the_history_is([FlagState.OFF, FlagState.ON])

    def test_a_save_with_a_stale_token_is_refused(self, driver: RepositoryDriver) -> None:
        driver.given.an_open_flag("flag")

        driver.when.the_flag_is_closed("flag")
        driver.when.the_flag_is_saved_with_its_first_token("flag")

        driver.then.the_save_was_refused_with(OptimisticLockError)

    def test_a_second_flag_with_a_used_key_is_refused(self, driver: RepositoryDriver) -> None:
        driver.given.an_open_flag("flag")

        driver.when.a_second_flag_takes_the_key_of("flag")

        driver.then.the_save_was_refused_with(DuplicateKeyError)
