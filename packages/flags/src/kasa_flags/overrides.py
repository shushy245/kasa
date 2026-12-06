# per-request values that beat the stored ones (anchor's `ff` cookie). parsed here; honoured only outside production,
# which the 0.3 http layer enforces where it reads the cookie (adr 0005, point 3).
from collections.abc import Mapping

type ValueOverrides = Mapping[str, bool]

NO_OVERRIDES: ValueOverrides = {}

_BOOL_MAP: Mapping[str, bool] = {"true": True, "false": False}
_PAIR_LENGTH = 2  # key and value


class OverrideParseError(ValueError):
    pass


def parse_overrides(text: str) -> ValueOverrides:
    """`key:true,other:false` -> {"KEY": True, "OTHER": False}. a malformed pair refuses the whole string."""
    if text == "":
        return NO_OVERRIDES

    return dict(_parse_pair(pair=pair, text=text) for pair in text.split(","))


def _parse_pair(*, pair: str, text: str) -> tuple[str, bool]:
    parts = pair.split(":")
    if len(parts) != _PAIR_LENGTH or parts[1].lower() not in _BOOL_MAP:
        raise OverrideParseError(
            f"parse_overrides: expected key:true|false pairs, found pair={pair!r} in text={text!r}"
        )

    return parts[0].strip().upper(), _BOOL_MAP[parts[1].lower()]
