# a FeatureFlagRepository whose store is down: every read raises, like postgres refusing connections.
from datetime import datetime

from kasa_flags.model import FeatureFlag, FeatureFlagDraft


class StoreUnreachableError(ConnectionError):
    pass


class UnreachableFeatureFlagRepository:
    def find_all(self) -> tuple[FeatureFlag, ...]:
        raise StoreUnreachableError("UnreachableFeatureFlagRepository.find_all: the store is down")

    def find_one_by_key(self, key: str) -> FeatureFlag | None:
        raise StoreUnreachableError(f"UnreachableFeatureFlagRepository.find_one_by_key: the store is down - {key=}")

    def find_history(self, flag_id: str) -> tuple[FeatureFlag, ...]:
        raise StoreUnreachableError(f"UnreachableFeatureFlagRepository.find_history: the store is down - {flag_id=}")

    def save(self, *, flag_id: str, draft: FeatureFlagDraft, expected_updated_at: datetime | None) -> FeatureFlag:
        raise StoreUnreachableError(
            f"UnreachableFeatureFlagRepository.save: the store is down - {flag_id=}, key={draft.key}, "
            f"{expected_updated_at=}"
        )
