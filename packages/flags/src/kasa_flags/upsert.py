# creates or changes a flag (anchor's FeatureFlagComponent.UpsertFeatureFlag), without its slack message:
# the change is logged instead. a deleted flag's key is reused under its old id, as anchor did after a unique clash.
import logging

from kasa_flags.ids import generate_unique_id
from kasa_flags.model import FeatureFlag, FeatureFlagDraft, FlagChange
from kasa_flags.repository_port import FeatureFlagRepository

ID_PREFIX = "ff"


def upsert_flag(*, repository: FeatureFlagRepository, change: FlagChange, logger: logging.Logger) -> FeatureFlag:
    key = change.key.strip()
    existing = repository.find_one_by_key(key)
    ctx = {"key": key, "updated_by": change.updated_by, "default_value": change.default_value}
    if existing is None:
        logger.info("upsert_flag: new flag, creating", extra=ctx)
        draft = _draft_from(change=change, key=key, stored_description="")
        return repository.save(flag_id=generate_unique_id(ID_PREFIX), draft=draft, expected_updated_at=None)

    logger.info("upsert_flag: existing flag, appending a version", extra={**ctx, "flag_id": existing.id})
    draft = _draft_from(change=change, key=key, stored_description=existing.description)
    return repository.save(flag_id=existing.id, draft=draft, expected_updated_at=existing.updated_at)


def _draft_from(*, change: FlagChange, key: str, stored_description: str) -> FeatureFlagDraft:
    return FeatureFlagDraft(
        key=key,
        name=change.name,
        description=stored_description if change.description is None else change.description,
        default_value=change.default_value,
        deleted=change.deleted,
        updated_by=change.updated_by,
    )
