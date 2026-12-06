# creates or changes a flag (anchor's FeatureFlagComponent.UpsertFeatureFlag), without its slack message:
# the change is logged instead. a deleted flag's key is reused under its old id, as anchor did after a unique clash.
import logging
from dataclasses import replace

from kasa_flags.ids import generate_unique_id
from kasa_flags.model import FeatureFlag, FeatureFlagDraft
from kasa_flags.repository_port import FeatureFlagRepository

ID_PREFIX = "ff"


def upsert_flag(*, repository: FeatureFlagRepository, draft: FeatureFlagDraft, logger: logging.Logger) -> FeatureFlag:
    normalized = replace(draft, key=draft.key.strip())
    existing = repository.find_one_by_key(normalized.key)
    ctx = {"key": normalized.key, "updated_by": normalized.updated_by, "default_value": normalized.default_value}
    if existing is None:
        logger.info("upsert_flag: new flag, creating", extra=ctx)
        return repository.save(flag_id=generate_unique_id(ID_PREFIX), draft=normalized, expected_updated_at=None)

    logger.info("upsert_flag: existing flag, appending a version", extra={**ctx, "flag_id": existing.id})
    return repository.save(flag_id=existing.id, draft=normalized, expected_updated_at=existing.updated_at)
