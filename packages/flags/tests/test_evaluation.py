# the cases shalev's evaluation must pass (0.2's hand-written piece: anchor's isOpenFor, GetValues and IsOpen).
# a pure module, so bare asserts, no driver.
import logging

import pytest
from kasa_flags.evaluation import get_values, is_open
from kasa_flags.flag_keys import FLAG_SPECS, FlagKey
from kasa_flags.overrides import NO_OVERRIDES
from kasa_flags.snapshot import FlagSnapshot

from tests.builders.feature_flag import a_feature_flag

_KEY = FlagKey.DEMO_NEW_GREETING
_REGISTRY_DEFAULT = FLAG_SPECS[_KEY].default_value


# get_values: every stored flag's value by key


def test_get_values_returns_each_stored_flags_value_by_key() -> None:
    on = a_feature_flag().with_key("A").open().build()
    off = a_feature_flag().with_key("B").closed().build()

    assert get_values(FlagSnapshot(flags=(on, off), overrides=NO_OVERRIDES)) == {"A": True, "B": False}


def test_get_values_leaves_out_deleted_flags() -> None:
    deleted = a_feature_flag().with_key("A").open().deleted().build()

    assert get_values(FlagSnapshot(flags=(deleted,), overrides=NO_OVERRIDES)) == {}


def test_get_values_lets_an_override_beat_the_stored_value() -> None:
    off = a_feature_flag().with_key("A").closed().build()

    assert get_values(FlagSnapshot(flags=(off,), overrides={"A": True})) == {"A": True}


def test_get_values_ignores_an_override_for_a_flag_with_no_stored_row() -> None:
    assert get_values(FlagSnapshot(flags=(), overrides={"A": True})) == {}


def test_get_values_of_an_empty_snapshot_is_empty() -> None:
    assert get_values(FlagSnapshot(flags=(), overrides=NO_OVERRIDES)) == {}


# is_open: one flag, falling back to the registry default


def test_is_open_is_true_for_a_stored_flag_that_is_on() -> None:
    on = a_feature_flag().with_key(_KEY.value).open().build()

    assert is_open(snapshot=FlagSnapshot(flags=(on,), overrides=NO_OVERRIDES), key=_KEY) is True


def test_is_open_is_false_for_a_stored_flag_that_is_off() -> None:
    off = a_feature_flag().with_key(_KEY.value).closed().build()

    assert is_open(snapshot=FlagSnapshot(flags=(off,), overrides=NO_OVERRIDES), key=_KEY) is False


def test_is_open_lets_an_override_beat_the_stored_value() -> None:
    off = a_feature_flag().with_key(_KEY.value).closed().build()

    assert is_open(snapshot=FlagSnapshot(flags=(off,), overrides={_KEY.value: True}), key=_KEY) is True


def test_is_open_uses_the_registry_default_for_a_flag_with_no_stored_row() -> None:
    other = a_feature_flag().with_key("SOME_OTHER_FLAG").open().build()

    assert is_open(snapshot=FlagSnapshot(flags=(other,), overrides=NO_OVERRIDES), key=_KEY) is _REGISTRY_DEFAULT


def test_is_open_uses_the_registry_default_when_the_store_was_down() -> None:
    assert is_open(snapshot=FlagSnapshot(flags=(), overrides=NO_OVERRIDES), key=_KEY) is _REGISTRY_DEFAULT


def test_is_open_uses_the_registry_default_for_a_deleted_flag() -> None:
    deleted = a_feature_flag().with_key(_KEY.value).deleted().build()

    assert is_open(snapshot=FlagSnapshot(flags=(deleted,), overrides=NO_OVERRIDES), key=_KEY) is _REGISTRY_DEFAULT


def test_is_open_logs_the_key_when_it_reads_a_stored_flag(caplog: pytest.LogCaptureFixture) -> None:
    flag = a_feature_flag().with_key(_KEY.value).build()

    with caplog.at_level(logging.INFO, logger="kasa_flags.evaluation"):
        is_open(snapshot=FlagSnapshot(flags=(flag,), overrides=NO_OVERRIDES), key=_KEY)

    assert _KEY.value in caplog.text


def test_is_open_logs_the_key_when_it_falls_back_to_the_registry_default(caplog: pytest.LogCaptureFixture) -> None:
    with caplog.at_level(logging.INFO, logger="kasa_flags.evaluation"):
        is_open(snapshot=FlagSnapshot(flags=(), overrides=NO_OVERRIDES), key=_KEY)

    assert _KEY.value in caplog.text
