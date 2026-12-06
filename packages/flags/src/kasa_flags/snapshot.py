# everything the evaluation needs for one request: the stored flags and that request's overrides.
from dataclasses import dataclass

from kasa_flags.model import FeatureFlag
from kasa_flags.overrides import ValueOverrides


@dataclass(frozen=True)
class FlagSnapshot:
    # empty when the store was down: the evaluation then falls back to the registry defaults.
    flags: tuple[FeatureFlag, ...]
    overrides: ValueOverrides
