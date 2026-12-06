from dataclasses import dataclass, replace

_DEFAULT_ROWS: tuple[tuple[str, str, str], ...] = (
    ("0.4", "m0", "done"),
    ("0.5", "m0", "done"),
    ("1.2a", "m1", "not started"),
    ("0.6", "m0", "not started"),
    ("1.1", "m1", "not started"),
    ("p1", "post", "not started"),
)


@dataclass(frozen=True)
class _WorkplanBuilder:
    """a workplan whose §1 status board holds (phase, milestone, status) rows, 0.5 done and mid-milestone."""

    rows: tuple[tuple[str, str, str], ...] = _DEFAULT_ROWS

    def with_status(self, *, phase: str, status: str) -> "_WorkplanBuilder":
        return replace(self, rows=tuple((p, m, status if p == phase else s) for p, m, s in self.rows))

    def without_phase(self, phase: str) -> "_WorkplanBuilder":
        return replace(self, rows=tuple(row for row in self.rows if row[0] != phase))

    def build(self) -> str:
        table = [f"| {phase} | a name | {milestone} | {status} | - |" for phase, milestone, status in self.rows]

        return "\n".join(
            [
                "# kasa - the workplan",
                "",
                "## 1. the status board",
                "",
                "| phase | name | milestone | status | adrs |",
                "| --- | --- | --- | --- | --- |",
                *table,
                "",
                "**milestones:**",
                "",
                "## 2. how this plan was built",
                "",
                "| phase | not | the | board | x |",
                "| 9.9 | ignored | m9 | done | - |",
            ]
        )


def a_workplan() -> _WorkplanBuilder:
    return _WorkplanBuilder()
