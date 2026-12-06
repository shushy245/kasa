# the store behind the flags (anchor's FeatureFlagRepository). the postgres adapter and the test fake both satisfy it.
from datetime import datetime
from typing import Protocol

from kasa_flags.model import FeatureFlag, FeatureFlagDraft


class OptimisticLockError(Exception):
    pass


class DuplicateKeyError(Exception):
    pass


class FeatureFlagRepository(Protocol):
    def find_all(self) -> tuple[FeatureFlag, ...]:
        """every non-deleted flag, latest version of each."""
        ...

    def find_one_by_key(self, key: str) -> FeatureFlag | None:
        """the latest version, deleted or not."""
        ...

    def find_history(self, flag_id: str) -> tuple[FeatureFlag, ...]:
        """every saved version, newest first."""
        ...

    def save(self, *, flag_id: str, draft: FeatureFlagDraft, expected_updated_at: datetime | None) -> FeatureFlag:
        """appends a version. `expected_updated_at` is the token read before the change (None for a new flag);
        raises OptimisticLockError if the stored flag changed since, DuplicateKeyError if another flag has the key."""
        ...
