# python primer for a typescript reader

written for me: fluent in typescript, new to python, aiming at interview level by about 1 february 2027 (adr 0002, e2). each python construct kasa uses is mapped to the typescript idea it resembles, with the honest caveats. it was ported from the a/b test repo's `python-primer.md` on 3 december 2026. a section is added each phase for the constructs that actually landed, so this file grows with the code.

## the stack, side by side

| typescript | python | one-line why |
| --- | --- | --- |
| pnpm | **uv** | package manager, lockfile and virtual env in one tool. `uv sync` = `pnpm install`, `uv run x` = `pnpm exec x` |
| `tsc --strict` | **mypy --strict** | the static checker (adr 0002, a). python ignores types at runtime; mypy makes them mandatory at commit |
| eslint + prettier | **ruff** | lints and formats. its rules mirror our eslint rules (adr 0002, c) |
| vitest | **pytest** | a test is any `def test_*` function in a `test_*.py` file |
| zod | **pydantic** | runtime validation from a declared schema. the model *is* the type, no `z.infer` step |
| `interface` | **`typing.Protocol`** | a structural interface: anything with the right method signatures satisfies it, no `implements`. this is how ports are declared |
| `readonly` object | **`@dataclass(frozen=True)`** | an immutable value with named fields. assigning after construction raises |
| `enum` | **`enum.StrEnum`** | members compare equal to their string value |
| `T \| undefined` | **`T \| None`** | `None` is python's one absence value; there is no separate `null` (adr 0002, d) |
| `try / finally` cleanup | **`with ...:`** | a context manager guarantees cleanup (closing a session, a client) |
| express | **fastapi?** | the http framework is a 0.6 crossroads, not settled |
| drizzle, drizzle-kit | **?** | python's db access and migrations follow from the 0.6 service shape |

## conventions that will look strange at first

- **naming:** `snake_case` for functions and variables, `PascalCase` for classes, `UPPER_CASE` for constants. a file is a module: `worker/consumer.py` is imported as `worker.consumer`.
- **indentation is syntax.** four spaces, no braces.
- **explicit `self`.** a method receives its instance as the first parameter.
- **`is None` / `is not None`**, never `== None`. same spirit as `=== undefined`.
- **truthiness is broad.** `0`, `""`, `[]`, `{}` and `None` are all falsy. the house rule carries over: write `if x is None:`, never `if not x:` when `x` can be `0` or empty.
- **keyword arguments are the named-options object.** a bare `*` forces them: `def score(*, household: Household, candidate: Member)` is called `score(household=h, candidate=c)`, like `score({ household, candidate })`.
- **type hints everywhere.** `def f(x: int) -> str:`. mypy strict rejects a missing one.

## sync and async (adr 0002, b)

| typescript | python |
| --- | --- |
| node has one event loop, and everything is async by default | python is sync by default. `async def` opts a function into an event loop (`asyncio`) |
| `await` on a sync function is harmless | a sync blocking call inside `async def` (`requests.get`, `time.sleep`, a sync db driver, geopandas) freezes the loop's one thread, and every other task waits |
| `Promise.all([...])` | `asyncio.gather(*coros)` |
| `AsyncLocalStorage` | `contextvars` |
| node has no threads for your code | python has real threads. the gil lets only one run python code at a time, so threads help with waiting on i/o, not with cpu work. 3.15 can be built without the gil, opt-in |

kasa's rule: the worker is async, because waiting on the broker and the network at once is its job. the other services are sync. cpu-heavy work (geo, scoring) stays sync.

## how to read a port and adapter

```python
# ports/geocoder.py - the interface. no i/o here.
class GeocoderPort(Protocol):
    def locate(self, *, address: str) -> Point | None: ...

# adapters/geocoder.py - the only file that knows the real service exists.
class HttpGeocoder:
    def __init__(self, *, client: HttpClient) -> None:
        self._client = client

    def locate(self, *, address: str) -> Point | None:
        raw = self._client.get_json(GEOCODE_PATH, params={"q": address})
        return from_dto(raw)  # wire -> our model, through pydantic

# tests/fakes/geocoder.py - same shape, in memory.
class FakeGeocoder:
    def __init__(self, *, points: Mapping[str, Point]) -> None:
        self._points = points

    def locate(self, *, address: str) -> Point | None:
        return self._points.get(address)
```

(illustrative, labelled as such: no geocoder exists yet.) `HttpGeocoder` never says `implements GeocoderPort`. mypy checks the shape wherever a `GeocoderPort` is expected. swapping providers is a new adapter and one changed line in the composition root.

## how to read a test

```python
def test_the_same_inputs_always_give_the_same_score() -> None:
    household = a_household().with_dealbreakers([Dealbreaker.SMOKING]).build()
    candidate = a_member().build()

    first = score(household=household, candidate=candidate)
    second = score(household=household, candidate=candidate)

    assert first == second
```

(illustrative.) `assert` is the whole assertion library for a pure function; pytest rewrites it to show both sides on failure. a fixture (a function decorated `@pytest.fixture`) is `beforeEach` with injection: a test asks for one by naming it as a parameter.

## what to be suspicious of when reviewing claude's python

1. **a function without a return type.** mypy strict should reject it; if it landed, the gate is misconfigured.
2. **`Any`, `cast` or `# type: ignore`.** the `as any` of python. allowed nowhere; an untyped library gets a typed wrapper.
3. **`except Exception:` that swallows.** a silent fallback. every `except` re-raises, returns an explicit error, or logs with context and fails visibly.
4. **a handler that reads raw input.** it bypasses pydantic.
5. **a blocking call inside `async def`.** the event loop stalls (see above).
6. **`hash()` for anything that must be stable.** python salts it per process (see below).
7. **a test that doesn't fail when the code is deleted.** ask for red before green.

## carried over from the a/b test repo

lessons the earlier repo paid for, kept because they are the python-specific traps a typescript instinct walks into.

- **`hash()` is salted per process.** `hash("abc") % 100` gives a different answer in every process (`PYTHONHASHSEED`). for anything reproducible, use `hashlib.sha256(...).digest()` and `int.from_bytes(...)`.
- **`zip(a, b, strict=True)`.** the default silently truncates to the shorter sequence. always pass `strict=True`.
- **a pydantic validator must return the value.** a `@field_validator` that falls off the end returns `None`, and pydantic stores `None` in a field typed as a list. `@classmethod` sits below the decorator.
- **`SecretStr`.** its `repr` prints `**********`; the real value comes only from `.get_secret_value()`, one grep-able call. use it for every secret.
- **`hmac.compare_digest(a, b)`.** compares secrets in constant time. a plain `==` leaks the answer byte by byte to anyone who can time responses (node's `crypto.timingSafeEqual`).
- **`AwareDatetime`.** a pydantic type that refuses a timestamp without an offset. a naive `datetime` compared with `datetime.now(UTC)` raises `TypeError` and turns a bad request into a 500.
- **postgres `now()` against `clock_timestamp()`.** `now()` is the transaction's start time and doesn't move inside one transaction. two writes in one transaction mint the same optimistic-lock token. use `clock_timestamp()` for lock tokens.
- **`json.loads` accepts `NaN` and `Infinity`**, which a browser's `JSON.parse` doesn't. a test that reads json the way the browser will passes a `parse_constant` that raises.
- **`threading.Event.wait(timeout)`.** always pass a timeout: a test that can hang forever is worse than one that fails.
- **`Mapping` over `dict` in a signature** says the function only reads. the immutability rule, expressed as a type.
- **`MappingProxyType`.** a read-only view over a dict, the nearest python gets to `as const`.
- **a frozen dataclass as a parameter object.** when ruff's `PLR0913` refuses too many arguments, the fix is to compute every value first and pass one frozen value (fowler's parameter object), never to raise the limit.
- **`random` is not for secrets.** ruff `S311` flags it; use `secrets` or `random.SystemRandom()`.
- **ruff `S105`** flags a name containing `TOKEN` or `PASSWORD` assigned a string literal, even a header name. rename the constant; never suppress.
- **`itertools.pairwise(seq)`** gives `(a, b), (b, c), ...`. ruff `RUF007` refuses `zip(seq, seq[1:])` for it.
- **`__init__.py`** makes a folder a package. without it mypy can see one file under two module names and refuse the whole run.

## added in 0.1

nothing yet: no python code has landed.
