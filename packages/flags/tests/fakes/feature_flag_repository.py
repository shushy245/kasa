# an in-memory FeatureFlagRepository that passes the same contract tests as the postgres one.
from dataclasses import asdict
from datetime import UTC, datetime, timedelta

from kasa_flags.model import FeatureFlag, FeatureFlagDraft
from kasa_flags.repository_port import DuplicateKeyError, OptimisticLockError


class FakeFeatureFlagRepository:
    def __init__(self) -> None:
        self._versions: list[FeatureFlag] = []

    def find_all(self) -> tuple[FeatureFlag, ...]:
        return tuple(sorted((flag for flag in self._latest().values() if not flag.deleted), key=lambda f: f.key))

    def find_one_by_key(self, key: str) -> FeatureFlag | None:
        return next((flag for flag in self._latest().values() if flag.key == key), None)

    def find_history(self, flag_id: str) -> tuple[FeatureFlag, ...]:
        return tuple(reversed([flag for flag in self._versions if flag.id == flag_id]))

    def save(self, *, flag_id: str, draft: FeatureFlagDraft, expected_updated_at: datetime | None) -> FeatureFlag:
        stored = self._latest().get(flag_id)
        stored_updated_at = None if stored is None else stored.updated_at
        if stored_updated_at != expected_updated_at:
            raise OptimisticLockError(f"FakeFeatureFlagRepository.save: optimistic lock conflict - id={flag_id}")
        if self._key_taken_by_another(flag_id=flag_id, key=draft.key):
            raise DuplicateKeyError(f"FakeFeatureFlagRepository.save: key taken - id={flag_id}, key={draft.key}")
        saved = FeatureFlag(id=flag_id, updated_at=self._next_timestamp(), **asdict(draft))
        self._versions.append(saved)

        return saved

    def _latest(self) -> dict[str, FeatureFlag]:
        return {flag.id: flag for flag in self._versions}

    def _key_taken_by_another(self, *, flag_id: str, key: str) -> bool:
        return any(flag.key == key and flag.id != flag_id for flag in self._latest().values())

    def _next_timestamp(self) -> datetime:
        now = datetime.now(UTC)
        if not self._versions:
            return now

        return max(now, self._versions[-1].updated_at + timedelta(microseconds=1))
