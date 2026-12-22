# the decision log

every crossroads in kasa gets an architecture decision record (adr) before any code for it exists. the point is that every architecture decision in this repo is one i made, wrote down in my own words and can defend in an interview drill-down. source: `docs/goals.md` §6.

## what counts as a crossroads

a crossroads is a choice that is expensive to reverse, or one an interviewer would drill into. if either is true, it gets an adr.

- **always a crossroads:**
  - pulling a [traffic] item forward. the adr names the item and its §23 entry, the learning reason, and what the build covers. it changes when the item is built, never how it behaves: the bible still governs that.
  - adding a technology to the stack, or dropping a target technology from `docs/goals.md` §5.
  - splitting anything out of the modular monolith.
  - anything that sets the shape of stored data or a boundary between modules, roles or households.
- **not a crossroads:** naming, a local refactor, a small library pick behind an interface, a test helper, and anything about our own repo tooling or workflow (hooks, ci layout, where docs live). these go in the commit message and the phase notes' phase-end review.
- **when unsure:** if an interviewer would drill into it, it's a crossroads. if not, claude decides, logs it in the phase-end review, and doesn't ask me (decided 3 december 2026).

## who writes what

- claude drafts: context, 2-3 options, trade-offs, scale, challenges, the hardest part.
- the draft is neutral. no "recommended", no ranking, no leaning wording, and every option gets the same questions in the trade-offs.
- before a crossroads on a technology i haven't used, claude gives me a short plain primer in chat first (workplan §7b), so i don't decide blind.
- i write: my pick and my reasoning first, my role, the single criterion that tipped it and the bad consequences i accept, then what would change my mind, in my own words. until i do, the adr stays `proposed`. claude asks for each in chat and pastes my words in.
- at the phase end i add validation, what breaks at 100x and hindsight, from the numbers and the drill.
- only after that, and only if i ask, claude gives its view in the adr's "claude's view" section and we compare.
- no questions at acceptance. the phase-end quiz (workplan §7) asks about every adr of the phase, and my answers go into each adr's explain-back.
- one screen max per adr.

## statuses

- `proposed` - drafted, waiting on my decision. no code for this crossroads yet.
- `accepted` - i wrote the decision. code may start.
- `superseded by NNNN` - a later adr replaced it. the old one stays as written.

an accepted adr is not edited, except to add the after-the-phase fields, explain-back answers or a superseded-by line. a changed mind is a new adr.

## files

- `NNNN-short-title.md`, numbered in order from 0001. `0000-template.md` is the template.
- start every adr by copying the template.

## the index

one line per adr, newest last, kept below. format:

`- [NNNN](NNNN-short-title.md) · title · status · date accepted (or -) · workplan phase`

example: `- [0001](0001-the-broker.md) · the broker · proposed · - · phase 1`

### index

- [0001](0001-the-monorepo-layout-and-tooling.md) · the monorepo layout and package tooling · accepted · 2026-12-03 · phase 0.1
- [0002](0002-the-python-house-rules.md) · the python house rules · accepted · 2026-12-03 · phase 0.1
- [0003](0003-the-ci-provider.md) · the ci provider · accepted · 2026-12-03 · phase 0.1
- [0004](0004-the-observability-stack.md) · the observability stack · accepted · 2026-12-03 · phase 0.2
- [0005](0005-how-feature-flags-work.md) · how feature flags work · accepted · 2026-12-03 · phase 0.2
- [0006](0006-the-backend-framework.md) · the backend framework · accepted · 2026-12-08 · phase 0.3
- [0007](0007-the-orm-and-migrations.md) · the orm and migration tool · accepted · 2026-12-08 · phase 0.3
- [0008](0008-the-schema-shape-for-members-households-and-roles.md) · the schema shape for members, households and their roles · accepted · 2026-12-19 · phase 0.4
- [0009](0009-how-a-request-carries-who-you-are-into-postgres.md) · how a request carries who you are into postgres · accepted · 2026-12-20 · phase 0.4
- [0010](0010-how-the-city-is-scoped.md) · how the city is scoped · accepted · 2026-12-23 · phase 0.4

## the hook

a hook blocks code for a crossroads that has no `accepted` adr. claude code builds it in phase 0, before any other code, and how it maps code to a crossroads is part of phase 0's work with me. what it must do:

- block, not warn.
- when it blocks, name the adr it's waiting on, or say that no adr exists yet.
- run on every code change claude makes, so no crossroads can be coded around it.

### how it maps a change to a crossroads

- `crossroads.json` in this folder lists every crossroads: an id, its phase, a title, the path globs it governs (code and tests) and its adr number, or `null` if none exists yet. a new crossroads gets its entry here when it's raised, before its adr is drafted.
- the adr's status lives only in the adr file. the registry points at the adr and never copies its status.
- the code is in `tools/decision-log-hook/`. it reads the tool call claude code sends, makes the path repo-relative, reads the registry and each adr's status line, and asks the matcher (`matcher.py`) which crossroads block the change. any crash blocks too.
