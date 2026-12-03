# changelog

newest first. one entry per closed phase.

## 0.1 repo, tooling, ci, the decision-log hook (3 december 2026)

- **pain:** nothing stopped claude from coding past an open decision or closing a phase without shalev's own parts, which would quietly turn kasa into ai-built code he can't explain.
- **fix:** three local hooks: one blocks code for a decision whose record isn't accepted, one refuses to close a phase with a missing stage, and one stops claude editing shalev's hand-written files. plus ci on every push.
- **trade-off:** the hooks check that a stage is recorded, not that it's true, and a shell write gets past them. both rest on shalev's review.
- **result:** 102 tests across the two hook projects (pytest), every mutant killed, ci green in about a minute; the review found three holes and all three were closed before the phase closed.
