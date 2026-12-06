from dataclasses import dataclass, replace


@dataclass(frozen=True)
class _PhaseNotesBuilder:
    """a phase notes file in the workplan §6 shape, every involvement stage recorded by default."""

    explain_back: str = "- adr 0007 q1: answered with the outbox, missed the relay's ordering."
    drill: str = "killed the relay mid-batch; found the duplicate by its idempotency key."
    phase_end_review: str = "- the relay polls every 500ms."
    i_write: str = "- **files:** `apps/worker/src/relay.py`\n- **commits:** abc1234"
    old_gaps: str = "- adr 0004 q2 (0.2): now names the safe default per flag."
    milestone_mock: str = ""

    def with_explain_back(self, body: str) -> "_PhaseNotesBuilder":
        return replace(self, explain_back=body)

    def with_drill(self, body: str) -> "_PhaseNotesBuilder":
        return replace(self, drill=body)

    def with_phase_end_review(self, body: str) -> "_PhaseNotesBuilder":
        return replace(self, phase_end_review=body)

    def with_i_write(self, body: str) -> "_PhaseNotesBuilder":
        return replace(self, i_write=body)

    def with_old_gaps(self, body: str) -> "_PhaseNotesBuilder":
        return replace(self, old_gaps=body)

    def with_milestone_mock(self, body: str) -> "_PhaseNotesBuilder":
        return replace(self, milestone_mock=body)

    def build(self) -> str:
        return "\n".join(
            [
                "# 0.5 - events and the outbox",
                "",
                "## goal",
                "",
                "the outbox.",
                "",
                "## the hand-written piece and what review found",
                "",
                self.i_write,
                "",
                "## the drill",
                "",
                self.drill,
                "",
                "## the explain-back gaps",
                "",
                self.explain_back,
                "",
                "## the old gaps re-asked",
                "",
                self.old_gaps,
                "",
                "## the milestone mock",
                "",
                self.milestone_mock,
                "",
                "## the phase-end review (decisions made without an adr)",
                "",
                self.phase_end_review,
                "",
                "## what's next",
                "",
            ]
        )


def phase_notes() -> _PhaseNotesBuilder:
    return _PhaseNotesBuilder()
