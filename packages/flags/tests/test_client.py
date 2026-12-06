import logging

import pytest
from kasa_flags.client import FeatureFlagClient
from kasa_flags.overrides import NO_OVERRIDES
from kasa_flags.upsert import upsert_flag

from tests.builders.feature_flag import a_flag_draft
from tests.fakes.feature_flag_repository import FakeFeatureFlagRepository
from tests.fakes.unreachable_repository import UnreachableFeatureFlagRepository

_LOGGER = logging.getLogger("test_client")


def test_the_snapshot_holds_the_stored_flags_and_the_requests_overrides() -> None:
    repository = FakeFeatureFlagRepository()
    saved = upsert_flag(repository=repository, draft=a_flag_draft().open().build(), logger=_LOGGER)

    snapshot = FeatureFlagClient(repository=repository, logger=_LOGGER).get_all({"OTHER": True})

    assert snapshot.flags == (saved,)
    assert snapshot.overrides == {"OTHER": True}


def test_a_store_failure_yields_an_empty_snapshot_and_an_error_log(caplog: pytest.LogCaptureFixture) -> None:
    client = FeatureFlagClient(repository=UnreachableFeatureFlagRepository(), logger=_LOGGER)

    snapshot = client.get_all(NO_OVERRIDES)

    assert snapshot.flags == ()
    assert [record.levelno for record in caplog.records] == [logging.ERROR]
    assert "store unreachable" in caplog.records[0].getMessage()
