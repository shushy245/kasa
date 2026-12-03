from pathlib import Path

from pydantic import BaseModel, ConfigDict, TypeAdapter


class Crossroads(BaseModel):
    """one entry in docs/decisions/crossroads.json: a crossroads, the paths it governs and its adr, if one exists."""

    model_config = ConfigDict(frozen=True, extra="forbid")

    id: str
    phase: str
    title: str
    globs: tuple[str, ...]
    adr: int | None


_registry_adapter = TypeAdapter(tuple[Crossroads, ...])


def load_registry(*, path: Path) -> tuple[Crossroads, ...]:
    return _registry_adapter.validate_json(path.read_bytes())
