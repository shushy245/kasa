# test data for flags. drafts are what the contract tests save; a saved FeatureFlag comes back from a repository.
from dataclasses import dataclass, replace
from datetime import UTC, datetime
from typing import Self

from kasa_flags.ids import generate_unique_id
from kasa_flags.model import FeatureFlag, FeatureFlagDraft, FlagChange

# a fixed clock: a test that reads the wall clock passes or fails by the hour it runs.
BUILT_AT = datetime(2026, 1, 1, tzinfo=UTC)


@dataclass(frozen=True)
class _DraftBuilder:
    draft: FeatureFlagDraft

    def with_key(self, key: str) -> Self:
        return replace(self, draft=replace(self.draft, key=key))

    def open(self) -> Self:
        return replace(self, draft=replace(self.draft, default_value=True))

    def closed(self) -> Self:
        return replace(self, draft=replace(self.draft, default_value=False))

    def deleted(self) -> Self:
        return replace(self, draft=replace(self.draft, deleted=True))

    def build(self) -> FeatureFlagDraft:
        return self.draft


def a_flag_draft() -> _DraftBuilder:
    return _DraftBuilder(
        draft=FeatureFlagDraft(
            key=generate_unique_id("TEST").upper(),
            name="a test flag",
            description="",
            default_value=False,
            deleted=False,
            updated_by="a test",
        )
    )


@dataclass(frozen=True)
class _FlagBuilder:
    flag: FeatureFlag

    def with_key(self, key: str) -> Self:
        return replace(self, flag=replace(self.flag, key=key))

    def open(self) -> Self:
        return replace(self, flag=replace(self.flag, default_value=True))

    def closed(self) -> Self:
        return replace(self, flag=replace(self.flag, default_value=False))

    def deleted(self) -> Self:
        return replace(self, flag=replace(self.flag, deleted=True))

    def build(self) -> FeatureFlag:
        return self.flag


def a_feature_flag() -> _FlagBuilder:
    """a stored flag, for tests that skip the repository (the evaluation's)."""
    draft = a_flag_draft().build()

    return _FlagBuilder(
        flag=FeatureFlag(
            id=generate_unique_id("ff"),
            key=draft.key,
            name=draft.name,
            description=draft.description,
            default_value=draft.default_value,
            deleted=draft.deleted,
            updated_by=draft.updated_by,
            updated_at=BUILT_AT,
        )
    )


@dataclass(frozen=True)
class _ChangeBuilder:
    change: FlagChange

    def open(self) -> Self:
        return replace(self, change=replace(self.change, default_value=True))

    def closed(self) -> Self:
        return replace(self, change=replace(self.change, default_value=False))

    def build(self) -> FlagChange:
        return self.change


def a_flag_change() -> _ChangeBuilder:
    """what a caller hands upsert_flag."""
    draft = a_flag_draft().build()

    return _ChangeBuilder(
        change=FlagChange(
            key=draft.key,
            name=draft.name,
            description=draft.description,
            default_value=draft.default_value,
            deleted=draft.deleted,
            updated_by=draft.updated_by,
        )
    )
