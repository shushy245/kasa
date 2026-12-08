# the postgres adapter for FeatureFlagRepository (anchor's PgFeatureFlagRepository). reads the read table; writes append
# to the history table, and the trigger in infra/postgres/init/002-feature-flags.sql updates the read table.
# each call opens its own connection through `connect`, so a refused connection raises inside the read and reaches the
# client's fallback (adr 0005, point 2). 0.3's connection pool fits the same shape: `pool.connection`.
from collections.abc import Callable
from contextlib import AbstractContextManager
from datetime import datetime

import psycopg
from psycopg.rows import class_row

from kasa_flags.model import FeatureFlag, FeatureFlagDraft
from kasa_flags.repository_port import DuplicateKeyError, OptimisticLockError

_SELECT_READ = "select id, key, name, description, default_value, deleted, updated_by, updated_at from r_feature_flags"
_SELECT_HISTORY = "select id, key, name, description, default_value, deleted, updated_by, updated_at from feature_flags"
_INSERT = (
    "insert into feature_flags (id, key, name, description, default_value, deleted, updated_by)"
    " values (%s, %s, %s, %s, %s, %s, %s)"
    " returning id, key, name, description, default_value, deleted, updated_by, updated_at"
)


type Connection = psycopg.Connection[tuple[object, ...]]
type Connect = Callable[[], AbstractContextManager[Connection]]


class PgFeatureFlagRepository:
    def __init__(self, *, connect: Connect) -> None:
        self._connect = connect

    def find_all(self) -> tuple[FeatureFlag, ...]:
        with self._connect() as connection, connection.cursor(row_factory=class_row(FeatureFlag)) as cursor:
            cursor.execute(_SELECT_READ + " where not deleted order by key")
            return tuple(cursor.fetchall())

    def find_one_by_key(self, key: str) -> FeatureFlag | None:
        with self._connect() as connection, connection.cursor(row_factory=class_row(FeatureFlag)) as cursor:
            cursor.execute(_SELECT_READ + " where key = %s", (key,))
            return cursor.fetchone()

    def find_history(self, flag_id: str) -> tuple[FeatureFlag, ...]:
        with self._connect() as connection, connection.cursor(row_factory=class_row(FeatureFlag)) as cursor:
            cursor.execute(_SELECT_HISTORY + " where id = %s order by updated_at desc", (flag_id,))
            return tuple(cursor.fetchall())

    def save(self, *, flag_id: str, draft: FeatureFlagDraft, expected_updated_at: datetime | None) -> FeatureFlag:
        with (
            self._connect() as connection,
            connection.transaction(),
            connection.cursor(row_factory=class_row(FeatureFlag)) as cursor,
        ):
            # the row lock is held only for this compare and insert, never across business logic.
            stored = connection.execute(
                "select updated_at from r_feature_flags where id = %s for update", (flag_id,)
            ).fetchone()
            stored_updated_at = None if stored is None else stored[0]
            if stored_updated_at != expected_updated_at:
                raise OptimisticLockError(
                    f"PgFeatureFlagRepository.save: optimistic lock conflict - id={flag_id}, "
                    f"expected={expected_updated_at}, stored={stored_updated_at}"
                )
            try:
                cursor.execute(
                    _INSERT,
                    (
                        flag_id,
                        draft.key,
                        draft.name,
                        draft.description,
                        draft.default_value,
                        draft.deleted,
                        draft.updated_by,
                    ),
                )
            except psycopg.errors.UniqueViolation as error:
                raise DuplicateKeyError(
                    f"PgFeatureFlagRepository.save: key already used by another flag - id={flag_id}, key={draft.key}"
                ) from error
            except psycopg.errors.RaiseException as error:
                raise OptimisticLockError(
                    f"PgFeatureFlagRepository.save: the read table holds a newer version (clock stepped back?) - "
                    f"id={flag_id}, expected={expected_updated_at}"
                ) from error
            saved = cursor.fetchone()
            if saved is None:
                raise RuntimeError(f"PgFeatureFlagRepository.save: insert returned no row - id={flag_id}")

            return saved
