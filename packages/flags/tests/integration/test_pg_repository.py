import os
from collections.abc import Iterator

import psycopg
import pytest
from kasa_flags.pg_repository import PgFeatureFlagRepository

from tests.repository_contract import RepositoryContract


@pytest.fixture
def connection() -> Iterator[psycopg.Connection[tuple[object, ...]]]:
    password = os.environ["POSTGRES_PASSWORD"]
    with psycopg.connect(f"postgresql://kasa:{password}@127.0.0.1:5433/kasa") as connection:
        # each test runs in one transaction that is rolled back; the repository's transactions nest as savepoints.
        with connection.transaction(force_rollback=True):
            yield connection


class TestPgRepository(RepositoryContract):
    @pytest.fixture
    def repository(self, connection: psycopg.Connection[tuple[object, ...]]) -> PgFeatureFlagRepository:
        return PgFeatureFlagRepository(connection)
