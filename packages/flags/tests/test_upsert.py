import logging
from dataclasses import replace

from kasa_flags.upsert import ID_PREFIX, upsert_flag

from tests.builders.feature_flag import a_flag_draft
from tests.fakes.feature_flag_repository import FakeFeatureFlagRepository

_LOGGER = logging.getLogger("test_upsert")


def test_a_new_key_creates_a_flag_with_a_prefixed_id() -> None:
    saved = upsert_flag(repository=FakeFeatureFlagRepository(), draft=a_flag_draft().build(), logger=_LOGGER)

    assert saved.id.startswith(f"{ID_PREFIX}_")


def test_an_existing_key_gets_a_new_version_under_the_same_id() -> None:
    repository = FakeFeatureFlagRepository()
    draft = a_flag_draft().closed().build()
    first = upsert_flag(repository=repository, draft=draft, logger=_LOGGER)

    second = upsert_flag(repository=repository, draft=replace(draft, default_value=True), logger=_LOGGER)

    assert second.id == first.id
    assert second.default_value is True


def test_a_deleted_flags_key_is_reused_under_its_old_id() -> None:
    repository = FakeFeatureFlagRepository()
    draft = a_flag_draft().deleted().build()
    deleted = upsert_flag(repository=repository, draft=draft, logger=_LOGGER)

    revived = upsert_flag(repository=repository, draft=replace(draft, deleted=False), logger=_LOGGER)

    assert revived.id == deleted.id
    assert revived.deleted is False


def test_the_key_is_trimmed_before_saving() -> None:
    saved = upsert_flag(
        repository=FakeFeatureFlagRepository(), draft=a_flag_draft().with_key("  KEY  ").build(), logger=_LOGGER
    )

    assert saved.key == "KEY"
