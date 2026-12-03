from collections.abc import Iterable
from pathlib import Path

# the status line as docs/decisions/0000-template.md writes it. everything after this prefix is passed on raw,
# so the matcher, not this reader, decides what counts as accepted (pre-mortem 4).
_STATUS_PREFIX = "- **status:** "


def read_adr_statuses(*, decisions_dir: Path, adr_numbers: Iterable[int]) -> dict[int, str]:
    statuses = {number: _read_status(decisions_dir=decisions_dir, number=number) for number in adr_numbers}

    return {number: status for number, status in statuses.items() if status is not None}


def _read_status(*, decisions_dir: Path, number: int) -> str | None:
    files = sorted(decisions_dir.glob(f"{number:04d}-*.md"))
    if len(files) > 1:
        names = ", ".join(file.name for file in files)
        raise ValueError(f"read_adr_statuses: adr {number:04d} has {len(files)} files, expected 1 - {names}")
    if not files:
        return None
    status_lines = (line for line in files[0].read_text().splitlines() if line.startswith(_STATUS_PREFIX))

    return next((line.removeprefix(_STATUS_PREFIX) for line in status_lines), None)
