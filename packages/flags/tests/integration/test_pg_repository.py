import os
from collections.abc import Iterator
from contextlib import nullcontext
from dataclasses import replace
from datetime import timedelta

import psycopg
import pytest
from kasa_flags.connection import kasa_conninfo
from kasa_flags.pg_repository import PgFeatureFlagRepository
from kasa_flags.repository_port import OptimisticLockError

from tests.builders.feature_flag import a_flag_draft
from tests.repository_contract import RepositoryContract


@pytest.fixture
def connection() -> Iterator[psycopg.Connection[tuple[object, ...]]]:
    with psycopg.connect(kasa_conninfo(os.environ)) as connection:
        # each test runs in one transaction that is rolled back; the repository's transactions nest as savepoints.
        with connection.transaction(force_rollback=True):
            yield connection


class TestPgRepository(RepositoryContract):
    @pytest.fixture
    def repository(self, connection: psycopg.Connection[tuple[object, ...]]) -> PgFeatureFlagRepository:
        # every call shares the test's rolled-back transaction instead of opening its own connection.
        return PgFeatureFlagRepository(connect=lambda: nullcontext(connection))

    def test_a_version_older_than_the_read_table_is_refused_not_dropped(
        self, connection: psycopg.Connection[tuple[object, ...]]
    ) -> None:
        # the clock stepping back between two saves: the read table holds a version newer than the one being written.
        repository = PgFeatureFlagRepository(connect=lambda: nullcontext(connection))
        draft = a_flag_draft().build()
        saved = repository.save(flag_id="ff-clock", draft=draft, expected_updated_at=None)
        future = saved.updated_at + timedelta(hours=1)
        connection.execute("update r_feature_flags set updated_at = %s where id = %s", (future, saved.id))

        with pytest.raises(OptimisticLockError, match="ff-clock"):
            repository.save(flag_id=saved.id, draft=replace(draft, default_value=True), expected_updated_at=future)
