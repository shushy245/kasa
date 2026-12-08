# parses `python -m kasa_flags ...` (anchor's scripts/set-feature-flag.ts, without jira, slack or 1password).
# kasa has one environment, so a flag is set once, not in demo and prod.
import argparse
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from enum import StrEnum

from kasa_flags.flag_keys import FlagKey


class FlagState(StrEnum):
    ON = "on"
    OFF = "off"


@dataclass(frozen=True)
class SetCommand:
    key: FlagKey
    state: FlagState
    updated_by: str
    # None when --description is left out: the stored description is kept.
    description: str | None


@dataclass(frozen=True)
class ListCommand:
    pass


type Command = SetCommand | ListCommand

STATE_VALUE_MAP: Mapping[FlagState, bool] = {FlagState.ON: True, FlagState.OFF: False}


def parse_command(argv: Sequence[str]) -> Command:
    parser = argparse.ArgumentParser(prog="python -m kasa_flags", description="set or list kasa's feature flags")
    commands = parser.add_subparsers(dest="command", required=True)
    set_parser = commands.add_parser("set", help="create a flag or switch it on or off")
    set_parser.add_argument("key", choices=[key.value for key in FlagKey], help="a key from kasa_flags.flag_keys")
    set_parser.add_argument("state", choices=[state.value for state in FlagState])
    set_parser.add_argument("--by", required=True, help="who is changing it (recorded in the history)")
    set_parser.add_argument("--description", help="why the flag exists; left out, the stored one is kept")
    commands.add_parser("list", help="every stored flag and its value")
    args = parser.parse_args(argv)
    if args.command == "list":
        return ListCommand()

    return SetCommand(
        key=FlagKey(args.key), state=FlagState(args.state), updated_by=args.by, description=args.description
    )
