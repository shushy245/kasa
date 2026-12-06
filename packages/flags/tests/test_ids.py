import time

from kasa_flags.ids import generate_unique_id


def test_an_id_starts_with_its_prefix() -> None:
    assert generate_unique_id("ff").startswith("ff_")


def test_an_id_made_in_a_later_millisecond_sorts_after() -> None:
    earlier = generate_unique_id("ff")
    time.sleep(0.002)
    later = generate_unique_id("ff")

    assert earlier < later


def test_ids_made_in_the_same_millisecond_are_still_unique() -> None:
    ids = {generate_unique_id("ff") for _ in range(1000)}

    assert len(ids) == 1000
