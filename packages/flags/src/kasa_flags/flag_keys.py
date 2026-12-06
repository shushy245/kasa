# the code registry (anchor's feature-flag-names.go): every flag the code reads, with its owner and default.
# create a flag in the store with `python -m kasa_flags set`; remove one with the checklist in packages/flags/README.md.
from collections.abc import Mapping
from dataclasses import dataclass
from enum import StrEnum


class FlagKey(StrEnum):
    # rollout flags: merged (deleted) once fully on.
    DEMO_NEW_GREETING = "DEMO_NEW_GREETING"


@dataclass(frozen=True)
class FlagSpec:
    name: str
    owner: str
    # the value when the flag has no stored row or the store is down (adr 0005, point 2). anchor's was for tests only.
    default_value: bool


FLAG_SPECS: Mapping[FlagKey, FlagSpec] = {
    FlagKey.DEMO_NEW_GREETING: FlagSpec(
        name="0.2's demo: flag-demo greets in the new way", owner="shalev", default_value=False
    ),
}
