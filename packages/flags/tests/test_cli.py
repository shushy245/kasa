import pytest
from kasa_flags.cli import FlagState, ListCommand, SetCommand, parse_command
from kasa_flags.flag_keys import FlagKey


def test_set_parses_the_key_state_and_author() -> None:
    command = parse_command(["set", "DEMO_NEW_GREETING", "on", "--by", "shalev"])

    assert command == SetCommand(
        key=FlagKey.DEMO_NEW_GREETING, state=FlagState.ON, updated_by="shalev", description=None
    )


def test_list_parses() -> None:
    assert parse_command(["list"]) == ListCommand()


def test_a_key_missing_from_the_registry_is_refused() -> None:
    with pytest.raises(SystemExit):
        parse_command(["set", "NOT_A_FLAG", "on", "--by", "shalev"])


def test_set_without_an_author_is_refused() -> None:
    with pytest.raises(SystemExit):
        parse_command(["set", "DEMO_NEW_GREETING", "on"])


def test_set_keeps_a_given_description() -> None:
    command = parse_command(["set", "DEMO_NEW_GREETING", "on", "--by", "shalev", "--description", "why"])

    assert command == SetCommand(
        key=FlagKey.DEMO_NEW_GREETING, state=FlagState.ON, updated_by="shalev", description="why"
    )
