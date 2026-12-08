# one flag as stored (anchor's FeatureFlag, without business overrides: kasa has one value for everyone, adr 0005).
from dataclasses import dataclass
from datetime import datetime


@dataclass(frozen=True)
class FeatureFlag:
    id: str
    key: str
    name: str
    description: str
    default_value: bool
    deleted: bool
    updated_by: str
    # set by postgres on every save; also the optimistic-lock token.
    updated_at: datetime


@dataclass(frozen=True)
class FeatureFlagDraft:
    """a flag before it is saved: no id or timestamp yet."""

    key: str
    name: str
    description: str
    default_value: bool
    deleted: bool
    updated_by: str


@dataclass(frozen=True)
class FlagChange:
    """what a caller asks upsert_flag for. a description left out (None) keeps the stored one, so switching a flag on
    or off never erases why it exists."""

    key: str
    name: str
    description: str | None
    default_value: bool
    deleted: bool
    updated_by: str
