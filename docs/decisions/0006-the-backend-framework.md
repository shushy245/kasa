# 0006 - the backend framework

- **status:** accepted
- **date:** 2026-12-08 (accepted: 2026-12-08)
- **workplan phase:** 0.3
- **bible sections and screens:** none directly. every [mvp] screen that reads or writes data goes through this api. goals §4 names nestjs as a target
- **interview question it maps to:** why this framework? why not microservices?

## context

kasa's typescript api starts in 0.3 and every later phase builds on it: validation, the `{ error }` shape, logging context, the outbox (0.5), consumers (0.6), auth and rls (0.4). goals §4 lists nestjs as a target technology; the global default is express. the framework sets how a request flows, where dependencies get built (the composition root) and how tests swap real parts for fakes, so changing it later means rewriting every route and every test harness.

primer (8 december 2026): nestjs is a framework on top of express (or fastify) that organises code into modules, controllers and services, and builds and injects each part for you. the one problem it solves: every module looks the same, so a large team finds its way around. how it fails: decorators and the injection container hide the request flow, and a wiring mistake surfaces at boot or runtime, not at compile time.

## options

1. **express** - a thin router: one function per route, middleware chained by hand, the composition root written by us in `main.ts`.
2. **nestjs** - modules, controllers and providers wired by its injection container, with built-in slots for validation (pipes), errors (exception filters) and context (interceptors), running on express underneath.
3. **fastify** - a thin router like express, with schema-based validation and serialisation built in, and faster request handling.

## trade-offs

| question | 1. express | 2. nestjs | 3. fastify |
| --- | --- | --- | --- |
| cost at $0 | free | free | free |
| the composition root | ours, explicit in `main.ts` | the container's, declared per module | ours, explicit, plus its plugin system |
| validation with zod in middleware | a `validateBody(schema)` middleware we write | a zod pipe we write, against its default (class-validator) | its own json-schema validation; zod through a type provider |
| the `{ error }` shape | one error middleware we write | an exception filter we write; the framework's own errors need catching too | an error handler we write |
| testing with fakes | we pass fakes into the root | its testing module overrides providers | we pass fakes into the root |
| what's hidden | nothing | the wiring, the request pipeline order, decorators | the plugin encapsulation rules |
| learning curve from shalev's start | none, already known | new: modules, decorators, di container, pipes, filters | small: close to express |
| interview vocabulary | middleware, the request pipeline | dependency injection, inversion of control, modular structure, common in israeli job posts | performance, schema-first apis |
| lock-in | low | high: decorators and modules spread into every file | medium |

## scale

framework overhead is small next to a postgres round trip. public benchmarks put fastify ahead of express, and nestjs on express close to express itself. at kasa's mvp traffic none of them is the bottleneck; the database is. 0.3 measures request p95 for a hello-world route through the full middleware stack, so the overhead becomes a number, not a guess.

## challenges

- the house rules assume hand-written middleware (`validateBody(schema)`, zod, no casts). nestjs's defaults lean on class-validator and decorators, so the house rules mean replacing defaults, not adopting them.
- the house rules allow one composition root. a di container spreads wiring across modules, so "where is this built" gets a different answer.
- the framework's own errors (bad json, body too large, unknown route) can bypass our error shape in any of the three (pre-mortem 1).

## hardest part

keeping one explicit `{ error }` shape and zod validation on every path, including the errors the framework throws before our code runs.

## decision (mine)

option 2, nestjs (shalev, 8 december 2026: "nestjs it is then").

- **my role:** i will write certain parts of it, just enough to let me claim control and knowledge over this project and of nestjs in general. as always the goal is for it to be defensible for me in interviews where i say i've used it and am experienced
- **the single criterion that tipped it:** industry standard i want on my cv, but there's a reason it's a standard. it seems more scalable and organized
- **the bad consequences i accept:** i think we might actually go with the nestjs way of building things over our own way in case of a massive clash, i wanna give it a shot as it's an industry standard.

## what would change my mind (mine)

visibility is genuinely a big issue and if it would be a massive downgrade that would hurt bug-seeking flows i would consider giving it up if there's a clearly better, industry standard alternative

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## after the phase (mine)

_filled at the phase end, from the numbers and the drill._

- **validation:**
- **at 100x:**
- **hindsight:**

## explain-back

_the phase-end quiz asks about this decision (workplan §7). my answers go here._

- **q (10 december 2026):** "an interviewer says 'nestjs is overkill, express is 5 lines'. what does nest give kasa that you'd otherwise have to build and keep consistent yourself?" **a:** "i dont know honestly". **gap.** what kasa uses today: dependency injection (the composition root wires the real postgres probe in `main.ts` and a fake in tests, with no hand-written wiring), modules that fence each feature, and one standard place per job: pipes validate, filters shape every error into `{ error }`, guards will check auth. with plain express each of these is a convention kasa would write and police itself. the "scalable" in nest's pitch is about a growing team and codebase, not traffic: at 2 ms p95 the framework isn't the bottleneck either way.
