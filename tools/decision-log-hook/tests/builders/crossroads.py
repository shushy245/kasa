from dataclasses import dataclass, replace

from decision_log_hook.registry import Crossroads


@dataclass(frozen=True)
class _CrossroadsBuilder:
    id: str = "0.9-the-broker"
    phase: str = "0.9"
    title: str = "the broker"
    globs: tuple[str, ...] = ("apps/worker/**",)
    adr: int | None = None

    def with_id(self, id: str) -> "_CrossroadsBuilder":
        return replace(self, id=id)

    def with_title(self, title: str) -> "_CrossroadsBuilder":
        return replace(self, title=title)

    def with_globs(self, *globs: str) -> "_CrossroadsBuilder":
        return replace(self, globs=globs)

    def with_adr(self, adr: int) -> "_CrossroadsBuilder":
        return replace(self, adr=adr)

    def build(self) -> Crossroads:
        return Crossroads(id=self.id, phase=self.phase, title=self.title, globs=self.globs, adr=self.adr)


def a_crossroads() -> _CrossroadsBuilder:
    return _CrossroadsBuilder()
