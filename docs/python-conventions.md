# the house rules, translated to python

the global rules, `~/.claude/docs/testing-conventions.md` and `~/.claude/docs/backend-conventions.md` are written for typescript and enforced there by eslint. this file is their python form for kasa, as decided in adr 0002. it was ported from the a/b test repo's `python-conventions.md` on 3 december 2026, with that repo's paths and history removed.

**enforcement today.** no python code, ruff config or mypy config exists yet. they land with the 0.1 tooling. until then every row is a review item at `/story-done`, with `lint-index.md` applied (the untooled-repo override). the "enforced by" column names the tool that will hold each rule once it lands. when a row's tool changes, this file changes in the same commit.

## what adr 0002 settled

| sub-decision | the rule |
| --- | --- |
| a. type checker | mypy, strict, with the pydantic plugin. in the commit gate and ci |
| b. sync or async | async only where concurrent i/o is the point (the 0.6 worker). other services are sync. never a blocking call (`requests`, a sync db driver, `time.sleep`, geopandas) inside `async def`: it holds the event loop's one thread and stalls every other task |
| c. ruff | mirror the typescript lint rules (eslint-config-shalev and `lint-index.md`), rule for rule where ruff has one. a rule beyond them is added only with a reason. each ignore is listed with its reason |
| d. `None` | `None` plays `undefined`: the one absence value, declared `T \| None`, checked with `is None`. db `NULL` and json `null` become `None` at the pydantic boundary |
| e. python by hand | one python "i write" piece in 0.6 (the worker's consumer), and 2-3 python language questions in every phase's explain-back |

## not settled yet

the python service's shape (fastapi or not, the worker runtime) is a 0.6 crossroads. the orm and migrations tool for python, if python writes to postgres at all, follow from it. rows below that need one of these say "from 0.6".

## tests

| house rule | python form | enforced by |
| --- | --- | --- |
| test names are behaviour sentences | `def test_a_dealbreaker_removes_the_candidate_before_scoring()` | review |
| given / when / then, each phase has one home | **given:** a fixture (`conftest.py`) for shared setup, `driver.given.*` for test-specific setup. **when:** `driver.when.*` in the body, never in a fixture. **then:** `driver.then.*` after the when. a blank line between phases | review |
| no assertions or logic in test bodies | tests through a driver hold only driver calls. `assert` lives in `tests/drivers/**` | ruff `S101` allowed only under `tests/**`. "drivers only" is review |
| pure-function exemption | a pure module's unit test asserts with bare `assert`. no driver for a property read | review |
| driver namespaces | `given / when / then` on an entity driver, whose subject is a behaviour (`when.the_household_is_scored(...)`). `given / get / post / patch / delete / then` on a transport driver, whose subject is the http call. `then` replaces `assert` (a python keyword). driver methods return `None`, never a value | review |
| builders for all test data | `tests/builders/<entity>.py`: factory `a_listing(**overrides)`, builder class module-private (`_ListingBuilder`), `with_*` returns a **new** builder (`dataclasses.replace`), never mutates. `build()` returns the model. no `cast`, no `Any` | review |
| fakes over mocks | each port gets an in-memory fake in `tests/fakes/` that satisfies the same `Protocol`. `unittest.mock` is not used for our own ports | review |
| real store only in integration tests | `tests/integration/**` hits the compose postgres, each test inside a savepoint rolled back at the end. unit tests never open a connection. a `pytest_collection_modifyitems` hook marks every test under `tests/integration/` by location, so `pytest -m "not integration"` is a real database-free run | pytest hook (from 0.6) |
| no state leaks between tests | fixtures are function-scoped by default | pytest |
| warnings are failures | `filterwarnings = ["error"]` | pytest |
| coverage maps untested branches, never a target | `pnpm test:coverage`: branch coverage, only files with gaps listed, no `fail_under` | pytest-cov |
| async tests | only in the async service, through one async test plugin, chosen with the 0.6 worker | from 0.6 |

## types

| house rule | python form | enforced by |
| --- | --- | --- |
| strict null checks, no `!` | `T \| None` declared explicitly. `if x is None: return` or `raise` as a guard. no `assert x is not None` in production code | mypy strict + review |
| no casts, no `any` | no `typing.cast`, no `Any`, no `# type: ignore` in production code. wire input is narrowed by a pydantic model at the boundary. an untyped library (geopandas, shapely, an llm sdk) gets a typed wrapper so `Any` never leaks past it | mypy strict (`disallow_any_*`, `warn_unused_ignores`), ruff `ANN401`, `PGH003` + review for `cast` |
| `None` is the one absence value | db `NULL` and json `null` become `None` at the boundary. `is None`, never `== None` | mypy, ruff `E711` |
| never a falsy sentinel | `if x is None:`, never `if not x:` on a value that can be `0`, `""` or `[]` | review |
| discriminated unions over optional fields | `Literal` or `StrEnum` tags, pydantic `Field(discriminator=...)`. `is_*` predicates in a `selectors.py` when narrowing is needed | review |
| enums, never string literals for a set | `class ListingStatus(StrEnum)` | review |
| explicit optionality | `def f(x: int \| None)`. no `None` default as a sentinel. no optional dependencies: inject a fake | review |
| no unused params | `_` prefix only when a framework signature forces it | ruff `ARG` (if a framework's false positives allow it, else review) |

## structure

| house rule | python form | enforced by |
| --- | --- | --- |
| functional core, imperative shell | pure modules (the matcher's scoring, geo calculations) do no i/o and import nothing from the db, adapters or the framework. handlers and consumers are thin shells | review (import check) |
| guard clauses, early return | `return` or `raise` at the top, happy path unnested | ruff `RET` (incl. `RET505`, no else after return), `PLR1702` (nesting depth) |
| named predicates | `def is_within_walking_distance(...)`, `def can_invite(...)`. compound conditions are extracted | review |
| data-table lookups over if/else chains | `dict[Enum, Callable]` named `*_map` (`score_fn_map`) | review |
| immutability | `@dataclass(frozen=True)` for values, pydantic models `frozen=True` where they are values. never mutate an argument. read-only parameters are typed `Mapping` / `Sequence` | review |
| named options over positional args | keyword-only params after a bare `*` for any function with 2+ params: `def f(*, a: int, b: int)` | ruff `PLR0913` (too many args) + review |
| no boolean parameters | an enum or two functions | ruff `FBT` |
| expensive objects once | http clients, db engines, compiled regexes built in the composition root and injected | review |
| wrap borrowed code once | a third-party library is imported in one wrapper module, everything else imports the wrapper | ruff `TID251` (banned imports) + review |
| command-query separation | a function returns a value **or** has side effects. `find_*` has none; `insert_*` returns `None` or the id | review |
| error messages are on-call docs | `raise ...("score_household: unknown dealbreaker - id=..., kind=...")`: function name, ids, expected against found | review |
| delete aggressively | no commented-out code, no dead code | ruff `ERA`, `F401`, `F841` |
| no stray output | `structlog`-style logger only, never `print` | ruff `T20` |
| ports and composition root | `Protocol` ports, one composition root per service (`main.py`) | review |

## http and the broker

| house rule | python form | enforced by |
| --- | --- | --- |
| validate at the boundary | a pydantic model in the handler's signature. the handler never touches raw input | review |
| error shape `{ error }` and correct status codes | one error handler per service rewrites the framework default (a 422 becomes `400 { error }`) | tests |
| idempotent consumer, stale-update guard | `INSERT ... ON CONFLICT DO NOTHING` on the event id; drop an event older than the stored entity | tests (from 0.6) |
| dlq on every queue | bounded redelivery, dead-letter after the limit, persisted for manual replay | tests (from 0.6) |
| single write per entity per flow | transform first, one write last | review |

## logging

| house rule | python form | enforced by |
| --- | --- | --- |
| structured, with a correlation id | json logs, the correlation id bound per request or message via `contextvars` (the library is a 0.6 call) | tests |
| function-name prefix, ids, transitions | `log.info("handle_viewing_requested: started", viewing_id=...)` | review |
| never log sensitive values | `SecretStr` for secrets. no phone numbers or names in log calls | ruff `S` family (partial) + review |

## naming

| typescript | python |
| --- | --- |
| `camelCase` functions, `PascalCase` types | `snake_case` functions, variables and modules, `PascalCase` classes, `UPPER_CASE` constants |
| `handle*` event handlers | `handle_*` for consumers. routes are `get_* / list_* / create_* / update_*` |
| `*Map` lookup tables | `*_map` |
| verb-first pure utils | `calculate_*`, `apply_*`, `build_*` |
| `fromDTO` / `toAPI` | `from_dto(raw)` / `to_payload(model)` in the adapter |
| `*Model` domain types | a dataclass named for the thing (`Listing`). a db table class, if one exists, takes a `Row` suffix (`ListingRow`) so the two never collide |
| `is* / has* / can*` | `is_* / has_* / can_*` |
| ports `*.port.ts`, fakes `Fake*` | `ports/<name>.py` with a `<Name>Port` protocol. `tests/fakes/<name>.py` with `Fake<Name>` |
