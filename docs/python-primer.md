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

## the interview track

the sections above grow only when kasa's code uses something. interviews start by about 1 february 2027, and some standard python topics land late in kasa or never. this track lists them, the phase that exercises each, and the python questions for each phase's explain-back (adr 0002, e2). "self-study" means kasa doesn't honestly force it: learn it from a short exercise outside the repo, never by shoehorning it into kasa (goals §0.3).

| topic | where it lands | status |
| --- | --- | --- |
| type hints, `Protocol`, mypy strict | 0.6 (the worker's consumer, my "i write" piece) | open |
| pydantic models and validators | 0.6 (the event schema at the boundary) | open |
| `async def`, `await`, the event loop, `asyncio.gather` | 0.6 (the async worker) | open |
| a blocking call inside `async def` | 0.6 (the explain-back miss in adr 0002 is revisited here) | open |
| context managers (`with`, `__enter__` / `__exit__`, `contextlib.contextmanager`) | 0.6 (a session or connection per message) | open |
| exceptions, `try / except / else / finally`, custom exception classes | 0.6 (permanent against transient errors, the dlq) | open |
| pytest fixtures, scopes, `parametrize` | 0.6 onward | open |
| generators, `yield`, lazy iteration | 0.7 (streaming a large fake cast without holding it in memory) | open |
| comprehensions (list, dict, set, generator expressions) | 0.7 | open |
| `dataclasses`, `frozen=True`, `replace` | 0.7 (builders and the cast's people) | open |
| `itertools`, `collections` (`Counter`, `defaultdict`, `deque`) | 0.7, 1.4 | open |
| the gil, threads against processes, cpu-bound work | 0.8 (geo is cpu-bound) | open |
| `concurrent.futures` (`ThreadPoolExecutor`, `ProcessPoolExecutor`) | 0.8, if the ingestion is measured as slow. else self-study | open |
| wrapping an untyped library without leaking `Any` | 0.8 (geopandas, shapely), 0.10 (the llm sdk) | open |
| hashing for stable keys (`hashlib`, never `hash()`) | 0.10 (the llm cache key) | open |
| pure functions, sorting with `key=`, `functools` (`lru_cache`, `partial`) | 1.4 (the matcher) | open |
| decorators: writing one, `functools.wraps`, decorators with arguments | self-study (kasa only uses framework decorators) | open |
| dunder methods (`__eq__`, `__hash__`, `__repr__`, `__iter__`) | self-study | open |
| mutable default arguments (`def f(x=[])`) | self-study, 15 minutes | open |
| `*args` / `**kwargs`, unpacking | self-study, 15 minutes | open |
| python's data model: everything is an object, references, `is` against `==`, mutability | self-study, before 0.6 | open |
| `__slots__`, `abc.ABC` against `Protocol` | self-study | open |
| the free-threaded build (no gil) in 3.15 | self-study, one read | open |

**how it's used.** at each phase's explain-back, claude asks 2-3 questions from that phase's rows, and the status moves to `covered` once i've answered well. the gap and a better answer go in the phase's notes. self-study rows are asked at the nearest phase end, once i say i've done them.

### question bank

drafted by claude, per adr 0002 e2. asked one at a time, basic to hard.

- **0.6:** what does the event loop do while a coroutine awaits? what happens if one handler calls `time.sleep(5)`? what does `with` guarantee that `try / finally` also does, and why prefer it? when do you retry an exception and when do you dead-letter it?
- **0.7:** what's the difference between a list comprehension and a generator expression, and when does it matter? what happens when you iterate a generator twice? why does `with_*` on a builder return a new object?
- **0.8:** why don't threads speed up cpu-bound python? what does a process pool cost that a thread pool doesn't? how do you keep `Any` from an untyped library out of the rest of the code?
- **0.10:** why is `hash()` wrong for a cache key? how does pydantic turn an llm's json into a typed value, and what happens when it doesn't fit?
- **1.4:** how do you sort by two keys, one descending? what does `lru_cache` need from its arguments, and why?
- **self-study:** what does `def f(x=[])` do on the second call? write a decorator that logs a function's run time, and explain why it needs `functools.wraps`. `Protocol` or `abc.ABC`: when each?

## added in 0.1

nothing yet: no python code has landed.
