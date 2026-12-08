# composition root for the flags command: reads config, wires the postgres repository, runs one command.
# usage, from the repo root: uv run --env-file .env python -m kasa_flags set DEMO_NEW_GREETING on --by shalev
import logging
import os
import sys

import psycopg

from kasa_flags.cli import STATE_VALUE_MAP, Command, ListCommand, SetCommand, parse_command
from kasa_flags.connection import kasa_conninfo
from kasa_flags.flag_keys import FLAG_SPECS
from kasa_flags.model import FlagChange
from kasa_flags.pg_repository import PgFeatureFlagRepository
from kasa_flags.upsert import upsert_flag


def main() -> None:
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    logger = logging.getLogger("kasa_flags")
    command = parse_command(sys.argv[1:])
    conninfo = kasa_conninfo(os.environ)
    repository = PgFeatureFlagRepository(connect=lambda: psycopg.connect(conninfo, autocommit=True))
    _run(command=command, repository=repository, logger=logger)


def _run(*, command: Command, repository: PgFeatureFlagRepository, logger: logging.Logger) -> None:
    if isinstance(command, ListCommand):
        for flag in repository.find_all():
            sys.stdout.write(
                f"{flag.key}\t{'on' if flag.default_value else 'off'}\t{flag.updated_by}\t{flag.updated_at}\n"
            )
        return

    saved = upsert_flag(repository=repository, change=_change_from(command), logger=logger)
    sys.stdout.write(f"{saved.key} is {command.state} (id={saved.id}, updated_at={saved.updated_at})\n")


def _change_from(command: SetCommand) -> FlagChange:
    return FlagChange(
        key=command.key.value,
        name=FLAG_SPECS[command.key].name,
        description=command.description,
        default_value=STATE_VALUE_MAP[command.state],
        deleted=False,
        updated_by=command.updated_by,
    )


if __name__ == "__main__":
    main()
