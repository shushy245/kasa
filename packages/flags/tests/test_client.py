import pytest

from tests.drivers.client_driver import ClientDriver


@pytest.fixture
def driver(caplog: pytest.LogCaptureFixture) -> ClientDriver:
    return ClientDriver(caplog)


def test_the_snapshot_holds_the_stored_flags_and_the_requests_overrides(driver: ClientDriver) -> None:
    driver.given.a_stored_flag()

    driver.when.flags_are_read({"OTHER": True})

    driver.then.the_snapshot_holds_the_stored_flags()
    driver.then.the_snapshot_holds_the_overrides({"OTHER": True})


def test_a_store_failure_yields_an_empty_snapshot_and_an_error_log(driver: ClientDriver) -> None:
    driver.given.the_store_is_down()

    driver.when.flags_are_read()

    driver.then.the_snapshot_is_empty()
    driver.then.one_error_was_logged_naming_the_unreachable_store()
