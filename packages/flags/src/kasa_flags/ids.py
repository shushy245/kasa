# prefixed, time-sortable ids (the global id rule): `<prefix>_<8 chars of milliseconds><12 random chars>`, base 62.
# python's copy of generateUniqueId until a shared python utils package has a second user.
import secrets
import time

_ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
_TIME_LENGTH = 8  # 62**8 milliseconds lasts until the year 8888
_RANDOM_LENGTH = 12


def generate_unique_id(prefix: str) -> str:
    return f"{prefix}_{_to_base62(time.time_ns() // 1_000_000)}{_random_base62()}"


def _to_base62(number: int) -> str:
    digits = []
    remaining = number
    for _ in range(_TIME_LENGTH):
        remaining, digit = divmod(remaining, len(_ALPHABET))
        digits.append(_ALPHABET[digit])

    return "".join(reversed(digits))


def _random_base62() -> str:
    return "".join(secrets.choice(_ALPHABET) for _ in range(_RANDOM_LENGTH))
