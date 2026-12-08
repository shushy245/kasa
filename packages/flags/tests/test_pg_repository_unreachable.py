# the postgres adapter with no postgres behind it: a refused connection must reach the client's fallback (adr 0005,
# point 2), so the connection is opened inside each read, not once by the caller.
import logging

import psycopg
from kasa_flags.client import FeatureFlagClient
from kasa_flags.overrides import NO_OVERRIDES
from kasa_flags.pg_repository import PgFeatureFlagRepository

_LOGGER = logging.getLogger("test_pg_repository_unreachable")


def _refuse_connection() -> psycopg.Connection[tuple[object, ...]]:
    raise psycopg.OperationalError("connection refused")


def test_a_refused_connection_gives_an_empty_snapshot_so_every_flag_uses_its_registry_default() -> None:
    client = FeatureFlagClient(repository=PgFeatureFlagRepository(connect=_refuse_connection), logger=_LOGGER)

    assert client.get_all(NO_OVERRIDES).flags == ()
