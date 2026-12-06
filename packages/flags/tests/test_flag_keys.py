from kasa_flags.flag_keys import FLAG_SPECS, FlagKey


def test_every_flag_key_has_a_spec_and_every_spec_a_key() -> None:
    assert set(FLAG_SPECS) == set(FlagKey)


def test_flag_keys_are_upper_snake_case() -> None:
    assert all(key.value == key.value.upper() and " " not in key.value for key in FlagKey)
