# the behaviour the demo flag switches: which greeting flag-demo prints.
from collections.abc import Mapping

from kasa_flags.evaluation import is_open
from kasa_flags.flag_keys import FlagKey
from kasa_flags.snapshot import FlagSnapshot

_GREETING_MAP: Mapping[bool, str] = {
    False: "hello from kasa (old greeting)",
    True: "hello from kasa - the new greeting is on",
}


def choose_greeting(snapshot: FlagSnapshot) -> str:
    return _GREETING_MAP[is_open(snapshot=snapshot, key=FlagKey.DEMO_NEW_GREETING)]
