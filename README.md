# kasa

a roommate matching platform for tel aviv, built as a technical exercise: ai writes the code, and every design decision is mine, written down and defended.

- **every decision, with its trade-offs and what would change my mind:** [docs/decisions/](docs/decisions/README.md)
- **the plan, phase by phase:** [docs/workplan.md](docs/workplan.md)
- **why the project exists:** [docs/goals.md](docs/goals.md)

run it locally: `docker compose up -d --wait`, then `pnpm exec nx run db:migrate` (needs a `.env` from `.env.example`). `db:migrate` also sets the password of `kasa_api`, the api's own database user, from `POSTGRES_API_PASSWORD`. then `pnpm exec nx run db:seed-local` adds tel aviv and one made-up member, and `pnpm exec nx serve api` serves a throwaway page at `localhost:3030/skeleton` that creates a household as that member. until sign-in exists the api believes the `x-kasa-member-id` header, so it refuses to start with `KASA_ENV=production`. a postgres volume made before phase 0.3 already holds the flags tables from the old init scripts, so `db:migrate` fails on it: run `docker compose down -v` once to start it fresh. the schema is drizzle's migration history in `packages/db/migrations` (adr 0007).
