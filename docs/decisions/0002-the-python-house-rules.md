# 0002 - the python house rules

- **status:** accepted
- **date:** 2026-12-03 (accepted: 2026-12-03)
- **workplan phase:** 0.1 (workplan §10, meeting point 5)
- **bible sections and screens:** none directly. goals §1 (python is a gap to close), §4 (python owns geo and ai), §5 (python held to the same tdd and typing standard as typescript)
- **interview question it maps to:** how do you keep a python codebase as safe as a strict typescript one, and when do you reach for async?

## context

the global rules are written for typescript and enforced by eslint. kasa's python (the 0.6 worker, the 0.7 generator, the 0.8 geo ingestion, the 0.10 llm check, the 1.4 matcher) needs the same principles: schema-first pydantic, `Protocol` ports with `Fake*`, builders, a functional core, no `Any`, no casts. python is my least fluent language, so the rules must hold when i can't spot a mistake in review, and the project has to teach me python to interview level before about 1 february 2027.

prior art from the a/b test repo: `python-conventions.md` (house rule, its python form, what enforces it), about 75% reusable, and `python-primer.md` (each construct mapped to typescript, grown per story).

research, 3 december 2026 (medium confidence: job aggregators and tool-vendor blogs):
- tel aviv python backend postings ask for fastapi or flask, pydantic, postgres, docker and kubernetes, event-driven work (kafka, sqs) and, more and more, llm integration. async is listed as a plus more often than as a requirement.
- mypy is the most used checker (about 4x the downloads of each other one). pyright catches the most by default and follows the typing spec most closely. ty (from astral, who make uv and ruff) reached 1.0 on 1 december 2026 and is growing fast, but follows the spec least closely today.
- ruff has two schools: select every rule and list the ignores, or keep a curated list.
- python 3.15 shipped on 9 october 2026. the build without the gil is supported but opt-in. the gil, asyncio against threads, generators, decorators and context managers are standard interview topics.

## options

five independent sub-decisions.

- **a. the type checker**, strict, in the commit gate and ci: 1. mypy · 2. pyright · 3. ty
- **b. sync or async:** 1. sync everywhere · 2. async end to end · 3. async only where concurrent i/o is the point (the worker), other services sync
- **c. ruff:** 1. select all, each ignore listed with its reason · 2. a curated list, a rule added when a need shows
- **d. `None` against "never null":** 1. `None` plays `undefined`: the one absence value, declared `T | None`, checked with `is None`, db and json nulls become `None` at the pydantic boundary · 2. as 1, but domain models never hold `None`: absence is a union variant, and `None` stays at the edges
- **e. python by hand:** 1. as planned: python "i write" pieces in 0.7, 0.8, 0.10 and 1.4, likely after the interview window · 2. one python piece moved before it (the 0.6 consumer in the python worker), and 2-3 python language questions in every phase's explain-back

## trade-offs

| question | a1 mypy | a2 pyright | a3 ty |
| --- | --- | --- | --- |
| catches in strict mode | most | most, plus spec edge cases | fewest today |
| pydantic and sqlalchemy | pydantic has a mypy plugin | no plugin, standard typing only | no plugin, young |
| editor | separate from vs code's checker | is vs code's checker (pylance) | its own language server |
| what israeli teams run | most common | common | new |

| question | b1 sync | b2 async | b3 worker only |
| --- | --- | --- | --- |
| what i learn | threads and pools | the event loop, async drivers, cancellation | both, and the seam between them |
| library fit | every library | async drivers needed, one sync call stalls everything | per service |
| tests | plain pytest | an async test plugin | two styles |

| question | c1 select all | c2 curated |
| --- | --- | --- |
| day-one noise | high | low |
| a ruff upgrade | new rules switch on by themselves | nothing changes until added |
| what goes wrong | the ignore list grows unread | a useful rule never gets selected (the a/b test cited a rule it never turned on) |

d: 1 is how most python reads. 2 is stricter than common practice, costs more types, and removes `is None` guards from domain code. e: 1 costs no pace. 2 trades pace for python i've written myself before interviews.

## scale

python load at mvp is small. async pays off only under concurrent i/o, and 0.6 records the worker's first throughput number. at kasa's size all three checkers run in seconds.

## challenges

- the tools catch type and lint slips, not unidiomatic python. a wrong idiom lands unless the conventions file names it and review checks it.
- geopandas and shapely are sync, cpu-bound and partly untyped. under async they block the loop. under strict typing they need a typed wrapper so `Any` doesn't leak out.
- the nx python plugin (adr 0001) must run whichever checker and ruff setup wins.
- 3.15 is two months old, so some libraries may lag (low confidence).

## hardest part

keeping strict typing intact at the edge of untyped libraries (geo, llm sdks) without `Any` or `# type: ignore` creeping in, and reviewing that edge while i can't yet read python fluently.

## decision (mine)

- **a (a1):** mypy. i wanna focus on building valuable experience for myself through is project, even more important than quality
- **b (b3):** async where it is actually needed and as commonly used in the industry, i don't have enough knowledge to decide myself at the moment
- **c (mirror the ts rules):** configure the linter ruff same as our usual lint rules that exist for ts. yes, and maybe add some suggested oned, but focus and base it on ours current ones
- **d (d1):** our never null rule is more applicable to ts. just do what's commonly done
- **e (e2):** e2

## what would change my mind (mine)

- **a:** if mypy shows gaps that another option would close (which i doubt would happen since it's an industry standard)
- **b:** if i see inconsistencies in results or bugs that always async would solve
- **c:** if i see our existing rules simply do not fit python
- **d:** as i get more into python i will see what none/null does there and if it's similar enough to what i know from ts

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## explain-back

_after acceptance, claude asks 2-3 drill-down questions an interviewer would ask. my answers go here._

1. **q:** a teammate puts `requests.get(...)` inside an `async def` endpoint. what happens to the service, and why?
   **a:** it would be able to perform actions while get is still running. if there is a put action concurrently, there's less certainty about what data would be returned, but that's solvable with timestamps on the db layer
   **correction (claude):** `requests` blocks, so inside `async def` it holds the event loop's one thread and every request stalls until it returns. the fix is an async client (`httpx.AsyncClient`) or a plain `def` endpoint, which runs on a thread. revisit in 0.6, once i've written python.
2. **q:** python doesn't check types at runtime. why a strict type checker in the commit gate, and what does it cost?
   **a:** it costs me flexibility, but it gives me more control and clarity over the code, less errors and exceptions. like moving from js to ts
