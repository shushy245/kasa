# prefixed, time-sortable ids (the global id rule): `<prefix>-<8 chars of milliseconds><12 random chars>`, base 62.
# python's copy of packages/ids' generateUniqueId until a shared python utils package has a second user.
# packages/ids/format-vectors.json pins the written form for both; python has no same-millisecond counter,
# so two python ids from one millisecond are unique but not in creation order.
import re
import secrets
import time

_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
_TIME_LENGTH = 8  # 62**8 milliseconds lasts until the year 8888
_RANDOM_LENGTH = 12
# lowercase letters only, so the prefix reads as an entity name in logs and rows ("ff", "mem").
_PREFIX = re.compile(r"[a-z]{2,8}")


def generate_unique_id(prefix: str) -> str:
    if _PREFIX.fullmatch(prefix) is None:
        raise ValueError(f"generate_unique_id: invalid prefix - expected 2-8 lowercase letters, found {prefix!r}")
    return format_id(prefix=prefix, ms=time.time_ns() // 1_000_000, random_part=_random_base62())


def format_id(*, prefix: str, ms: int, random_part: str) -> str:
    return f"{prefix}-{_to_base62(ms)}{random_part}"


def _to_base62(number: int) -> str:
    digits = []
    remaining = number
    for _ in range(_TIME_LENGTH):
        remaining, digit = divmod(remaining, len(_ALPHABET))
        digits.append(_ALPHABET[digit])

    return "".join(reversed(digits))


def _random_base62() -> str:
    return "".join(secrets.choice(_ALPHABET) for _ in range(_RANDOM_LENGTH))
