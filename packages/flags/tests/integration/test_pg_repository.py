import os
from collections.abc import Iterator
from contextlib import nullcontext

import psycopg
import pytest
from kasa_flags.connection import kasa_conninfo
from kasa_flags.pg_repository import PgFeatureFlagRepository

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
