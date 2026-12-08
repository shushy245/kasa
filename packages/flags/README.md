# kasa-flags

kasa's feature flags (adr 0005): anchor's design, ported to python. one on/off value per flag, for everyone. every check reads postgres, so a flip takes effect on the next check, with no deploy.

## use it

```sh
docker compose up -d --wait                                    # postgres must be up
pnpm exec nx run db:migrate                                    # the flags tables come from packages/db's migrations
uv run --env-file .env python -m kasa_flags set DEMO_NEW_GREETING on --by shalev
uv run --env-file .env python -m kasa_flags list
```

a key must exist in `src/kasa_flags/flag_keys.py` (the registry) before it can be set. the registry gives each flag a name, an owner and the default used when the flag has no stored row or postgres is down.

## add a flag

1. add the key to `FlagKey` and its spec to `FLAG_SPECS` in `flag_keys.py`. a test fails if one is missing.
2. ship the code that reads it. until a row exists, the registry default applies.
3. `python -m kasa_flags set <KEY> on|off --by <you>` when you want it changed.

## remove (merge) a flag

merging a flag means the feature is on for good: the new code path becomes the only one and the flag disappears.

merge when the flag has been on for everyone and stable, no rollback is expected, and the old code path is no longer needed. never merge a kill switch (`DISABLE_*`): those stay as permanent operational switches.

checklist:

- [ ] delete the key from `FlagKey` and its spec from `FLAG_SPECS`
- [ ] keep only the new code path: remove every check of the flag and the old path's code
- [ ] remove the flag client from constructors and fields that only needed it for this flag
- [ ] delete the tests for the old behaviour and any test setup that sets the flag
- [ ] set the stored row to deleted, or leave it: a key missing from the registry is never read
- [ ] run the tests (`pnpm exec nx affected -t lint typecheck test`)

## tests

- `pnpm exec nx run flags:test` runs everything that needs no database, including the repository contract against the in-memory fake.
- `pnpm exec nx run flags:integration` runs the same contract against the compose postgres, after `db:migrate`. ci runs both.
