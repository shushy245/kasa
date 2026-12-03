from dataclasses import dataclass, replace

from involvement_gate.commit_facts import CommitFound


@dataclass(frozen=True)
class _CommitBuilder:
    signed_by_allowed_key: bool = True
    in_head_history: bool = True
    files: frozenset[str] = frozenset({"apps/worker/src/relay.py"})

    def unsigned(self) -> "_CommitBuilder":
        return replace(self, signed_by_allowed_key=False)

    def off_main(self) -> "_CommitBuilder":
        return replace(self, in_head_history=False)

    def touching(self, *files: str) -> "_CommitBuilder":
        return replace(self, files=frozenset(files))

    def build(self) -> CommitFound:
        return CommitFound(
            signed_by_allowed_key=self.signed_by_allowed_key, in_head_history=self.in_head_history, files=self.files
        )


def a_commit() -> _CommitBuilder:
    return _CommitBuilder()
