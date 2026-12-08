# the one place that turns the environment into a postgres connection string, for every kasa process that reads flags.
# make_conninfo quotes each value, so a password with `@`, `/`, `%` or a space reaches postgres intact.
from collections.abc import Mapping

from psycopg.conninfo import make_conninfo


class MissingDatabaseConfigError(Exception):
    pass


def kasa_conninfo(environ: Mapping[str, str]) -> str:
    password = environ.get("POSTGRES_PASSWORD")
    if password is None:
        raise MissingDatabaseConfigError(
            "kasa_conninfo: POSTGRES_PASSWORD is not set - run with `uv run --env-file .env ...`"
        )

    return make_conninfo(
        host=environ.get("POSTGRES_HOST", "127.0.0.1"),
        port=environ.get("POSTGRES_PORT", "5433"),
        user="kasa",
        password=password,
        dbname="kasa",
    )
