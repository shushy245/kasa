import json
import time
from pathlib import Path

import pytest
from kasa_flags.ids import format_id, generate_unique_id

# the one written form of a kasa id, shared with packages/ids so the two generators can't drift.
_VECTORS = json.loads((Path(__file__).parents[2] / "ids" / "format-vectors.json").read_text())
_ZERO_RANDOM = "0" * 12


@pytest.mark.parametrize("vector", _VECTORS["ids"], ids=lambda vector: vector["id"])
def test_an_id_is_written_the_same_way_as_in_typescript(vector: dict[str, str | int]) -> None:
    assert format_id(prefix=str(vector["prefix"]), ms=int(vector["ms"]), random_part=_ZERO_RANDOM) == vector["id"]


@pytest.mark.parametrize("prefix", _VECTORS["invalidPrefixes"])
def test_refuses_a_prefix_typescript_refuses(prefix: str) -> None:
    with pytest.raises(ValueError, match="generate_unique_id: invalid prefix"):
        generate_unique_id(prefix)


def test_an_id_starts_with_its_prefix_and_a_dash() -> None:
    assert generate_unique_id("ff").startswith("ff-")


def test_an_id_made_in_a_later_millisecond_sorts_after() -> None:
    earlier = generate_unique_id("ff")
    time.sleep(0.002)
    later = generate_unique_id("ff")

    assert earlier < later


def test_ids_made_in_the_same_millisecond_are_still_unique() -> None:
    ids = {generate_unique_id("ff") for _ in range(1000)}

    assert len(ids) == 1000
