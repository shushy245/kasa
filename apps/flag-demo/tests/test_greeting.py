from datetime import UTC, datetime

from flag_demo.greeting import choose_greeting
from kasa_flags.flag_keys import FlagKey
from kasa_flags.model import FeatureFlag
from kasa_flags.overrides import NO_OVERRIDES
from kasa_flags.snapshot import FlagSnapshot


def _demo_flag(*, value: bool) -> FlagSnapshot:
    flag = FeatureFlag(
        id="ff_test",
        key=FlagKey.DEMO_NEW_GREETING.value,
        name="demo",
        description="",
        default_value=value,
        deleted=False,
        updated_by="test",
        updated_at=datetime(2026, 12, 8, tzinfo=UTC),
    )
    return FlagSnapshot(flags=(flag,), overrides=NO_OVERRIDES)


def test_the_flag_on_picks_the_new_greeting() -> None:
    assert "new greeting is on" in choose_greeting(_demo_flag(value=True))


def test_the_flag_off_picks_the_old_greeting() -> None:
    assert "old greeting" in choose_greeting(_demo_flag(value=False))


def test_no_stored_flag_picks_the_registry_default_the_old_greeting() -> None:
    assert "old greeting" in choose_greeting(FlagSnapshot(flags=(), overrides=NO_OVERRIDES))
