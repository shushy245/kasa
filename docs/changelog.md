# changelog

newest first. one entry per closed phase.

## 0.2 docker compose, observability, feature flags (8 december 2026)

- **pain:** kasa had nothing to run against locally, no way to see what a request did, and no way to change behaviour without a deploy.
- **fix:** one docker compose stack (postgres with postgis, redis, grafana's all-in-one box for traces, logs and metrics) and feature flags stored in postgres, ported from anchor *(instead of a separate collector, adr 0004; and instead of a cached flag read, adr 0005)*.
- **trade-off:** every flag check reads postgres, so a flip lands on the next request but each request pays a query; the all-in-one box is for a laptop, not production.
- **result:** 6s cold start and about 295 mb at idle (measured, m1); 63 tests across flags and the demo (pytest), every mutant killed; a flag flip seen live without a restart; the review found four bugs and all four were fixed before the phase closed.

## 0.1 repo, tooling, ci, the decision-log hook (3 december 2026)

- **pain:** nothing stopped claude from coding past an open decision or closing a phase without shalev's own parts, which would quietly turn kasa into ai-built code he can't explain.
- **fix:** three local hooks: one blocks code for a decision whose record isn't accepted, one refuses to close a phase with a missing stage, and one stops claude editing shalev's hand-written files. plus ci on every push.
- **trade-off:** the hooks check that a stage is recorded, not that it's true, and a shell write gets past them. both rest on shalev's review.
- **result:** 102 tests across the two hook projects (pytest), every mutant killed, ci green in about a minute; the review found three holes and all three were closed before the phase closed.
