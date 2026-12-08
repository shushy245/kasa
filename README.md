# kasa

a roommate matching platform for tel aviv, built as a technical exercise: ai writes the code, and every design decision is mine, written down and defended.

- **every decision, with its trade-offs and what would change my mind:** [docs/decisions/](docs/decisions/README.md)
- **the plan, phase by phase:** [docs/workplan.md](docs/workplan.md)
- **why the project exists:** [docs/goals.md](docs/goals.md)

run it locally: `docker compose up -d --wait`, then `pnpm exec nx run db:migrate` (needs a `.env` from `.env.example`). the schema is drizzle's migration history in `packages/db/migrations` (adr 0007).
