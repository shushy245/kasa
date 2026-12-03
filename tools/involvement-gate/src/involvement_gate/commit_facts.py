from dataclasses import dataclass


@dataclass(frozen=True)
class CommitMissing:
    """git can't resolve the sha the phase notes name."""


@dataclass(frozen=True)
class CommitFound:
    signed_by_allowed_key: bool
    in_head_history: bool
    files: frozenset[str]


CommitFacts = CommitMissing | CommitFound
