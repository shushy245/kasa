import pytest

from tests.drivers.upsert_driver import UpsertDriver


@pytest.fixture
def driver() -> UpsertDriver:
    return UpsertDriver()


def test_a_new_key_creates_a_flag_with_a_prefixed_id(driver: UpsertDriver) -> None:
    driver.when.a_new_flag_is_upserted()

    driver.then.the_id_has_the_flag_prefix()


def test_an_existing_key_gets_a_new_version_under_the_same_id(driver: UpsertDriver) -> None:
    driver.given.a_saved_flag()

    driver.when.the_flag_is_switched_on()

    driver.then.every_version_shares_one_id()
    driver.then.the_flag_is_on()


def test_a_deleted_flags_key_is_reused_under_its_old_id(driver: UpsertDriver) -> None:
    driver.given.a_deleted_flag()

    driver.when.the_flag_is_revived()

    driver.then.every_version_shares_one_id()
    driver.then.the_flag_is_not_deleted()


def test_the_key_is_trimmed_before_saving(driver: UpsertDriver) -> None:
    driver.when.a_flag_with_key_is_upserted("  KEY  ")

    driver.then.the_saved_key_is("KEY")


def test_a_change_without_a_description_keeps_the_stored_one(driver: UpsertDriver) -> None:
    driver.given.a_saved_flag_described_as("why it exists")

    driver.when.the_flag_is_switched_on_without_a_description()

    driver.then.the_description_is("why it exists")


def test_a_new_flag_without_a_description_is_stored_with_an_empty_one(driver: UpsertDriver) -> None:
    driver.when.a_new_flag_without_a_description_is_upserted()

    driver.then.the_description_is("")
