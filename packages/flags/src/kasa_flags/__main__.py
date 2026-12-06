# composition root for the flags command: reads config, opens the one connection, runs one command.
# usage, from the repo root: uv run --env-file .env python -m kasa_flags set DEMO_NEW_GREETING on --by shalev
import logging
import os
import sys

import psycopg

from kasa_flags.cli import STATE_VALUE_MAP, Command, ListCommand, SetCommand, parse_command
from kasa_flags.flag_keys import FLAG_SPECS
from kasa_flags.model import FeatureFlagDraft
from kasa_flags.pg_repository import PgFeatureFlagRepository
from kasa_flags.upsert import upsert_flag


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    logger = logging.getLogger("kasa_flags")
    command = parse_command(sys.argv[1:])
    with psycopg.connect(_database_url(), autocommit=True) as connection:
        repository = PgFeatureFlagRepository(connection)
        _run(command=command, repository=repository, logger=logger)


def _run(*, command: Command, repository: PgFeatureFlagRepository, logger: logging.Logger) -> None:
    if isinstance(command, ListCommand):
        for flag in repository.find_all():
            sys.stdout.write(
                f"{flag.key}\t{'on' if flag.default_value else 'off'}\t{flag.updated_by}\t{flag.updated_at}\n"
            )
        return

    saved = upsert_flag(repository=repository, draft=_draft_from(command), logger=logger)
    sys.stdout.write(f"{saved.key} is {command.state} (id={saved.id}, updated_at={saved.updated_at})\n")


def _draft_from(command: SetCommand) -> FeatureFlagDraft:
    return FeatureFlagDraft(
        key=command.key.value,
        name=FLAG_SPECS[command.key].name,
        description=command.description,
        default_value=STATE_VALUE_MAP[command.state],
        deleted=False,
        updated_by=command.updated_by,
    )


def _database_url() -> str:
    password = os.environ.get("POSTGRES_PASSWORD")
    if password is None:
        raise SystemExit("kasa_flags: POSTGRES_PASSWORD is not set - run with `uv run --env-file .env ...`")
    host = os.environ.get("POSTGRES_HOST", "127.0.0.1")
    port = os.environ.get("POSTGRES_PORT", "5433")

    return f"postgresql://kasa:{password}@{host}:{port}/kasa"


if __name__ == "__main__":
    main()
