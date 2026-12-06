import pytest
from kasa_flags.overrides import OverrideParseError, parse_overrides


def test_an_empty_string_means_no_overrides() -> None:
    assert parse_overrides("") == {}


def test_pairs_are_parsed_and_keys_upper_cased() -> None:
    assert parse_overrides("demo_new_greeting:true,other:false") == {"DEMO_NEW_GREETING": True, "OTHER": False}


@pytest.mark.parametrize("text", ["a", "a:yes", "a:true:b:false", "a:true,"])
def test_a_malformed_override_is_refused(text: str) -> None:
    with pytest.raises(OverrideParseError):
        parse_overrides(text)
