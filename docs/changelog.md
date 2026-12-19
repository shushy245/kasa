# changelog

newest first. one entry per closed phase.

## 0.3b the walking skeleton (19 december 2026)

- **pain:** every layer existed alone, but nothing proved one request could travel page → api → database → event → worker → whatsapp and be followed as one story.
- **fix:** one throwaway ping path through every layer, with named stand-ins for the outbox, the broker and the python worker, each tagged with the phase that replaces it, and the trace carried inside the event.
- **trade-off:** the path is synchronous until 0.5, so a failed send after the row is written stays visible on purpose (the dual-write gap the outbox fixes).
- **result:** one click makes one connected trace of 12 spans (27.65 ms on the server, measured in tempo); the stand-ins cost under 1 ms together; 38 new tests (vitest); review found no bug to fix now, and the challenger showed the outbox will need a reshaped publish step in 0.5.

## 0.3 backend framework, orm, ids (10 december 2026)

- **pain:** kasa had a database but no api: nothing to answer a request, check its input, shape its errors, or say which request a log line came from.
- **fix:** a nestjs api on express with one health route, a zod validation pipe and `{ error }` filter shalev wrote, correlation ids in every log line, drizzle migrations that own every table, and kasa's own sortable ids *(instead of plain express, adr 0006; and instead of prisma, adr 0007)*.
- **trade-off:** nest brings a framework's structure and decorators to a small api; drizzle is typescript only, so python shares the database and sql migrations, not the orm.
- **result:** 2 ms p95 on `/health` at one connection and 12 ms at ten (measured); 76 unit and 9 integration tests across the api, db and ids packages (vitest); the review found four real bugs (shutdown dropping the last telemetry, a missing query timeout, two id formats, a test file in the build) and all four were fixed before the phase closed.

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
