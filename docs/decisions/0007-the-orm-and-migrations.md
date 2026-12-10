# 0007 - the orm and migration tool

- **status:** accepted
- **date:** 2026-12-08 (accepted: 2026-12-08)
- **workplan phase:** 0.3
- **bible sections and screens:** §20 (the [mvp] objects the schema will hold), §6 (the boundaries rls enforces in 0.4)
- **interview question it maps to:** how do you evolve a schema safely? why this orm, and when do you drop to raw sql?

## context

the nestjs api (adr 0006) needs typed queries and migrations from 0.3 on. 0.4 puts kasa's hardest postgres work on top: postgis for where people live and look, row-level security for every boundary in bible §6, optimistic locking on `updatedAt`. the orm decides how comfortably those land. migrations are forward-only (global rule), and the phase's drill is a migration applied out of order.

one wrinkle only kasa has: python already shares this database. the flags tables live in `infra/postgres/init/002-feature-flags.sql`, a file that runs only on a fresh volume, and python reads them with raw sql (psycopg). once migrations exist, something has to own every table, including those.

primer (8 december 2026): an orm maps tables to typed code and builds queries for you; its migration tool turns schema changes into ordered sql files. the one problem it solves: queries and schema stay in step with the types. how it fails: the generated sql isn't what you expected, or the migration history drifts from the real database.

## options

1. **drizzle** with drizzle-kit - tables as typescript, sql-like queries, sql migration files generated from the schema.
2. **prisma** - its own schema language, a generated client, prisma migrate.
3. **typeorm** - tables as decorated classes in the nestjs style, its own migrations.

## trade-offs

| question | 1. drizzle | 2. prisma | 3. typeorm |
| --- | --- | --- | --- |
| cost at $0 | free | free | free |
| postgis | geometry columns in its postgres core | an `Unsupported` column type plus raw sql | spatial columns supported |
| row-level security | policies declared beside the table | no built-in support; raw sql in migrations, the session variable set per transaction by hand | no built-in support; raw sql |
| type safety | inferred from the schema, no codegen step | strong, from a generated client | weaker: decorators and loose query builder types |
| how close to sql | close; what you write is what runs | further; its own query api | middling |
| migrations | sql files you can read and edit | sql files from its own diff | ts files, generated or hand-written |
| shalev's experience | used before | none | none |
| interview vocabulary | sql fluency, schema as code | the most common node orm in job posts | common in older nestjs codebases |
| lock-in | low: the output is plain sql | medium: its schema language and client | medium: decorators in every entity |

## scale

an orm's own overhead is small next to the query it sends. what matters at scale is whether you can see and control the sql: n+1 queries, missing indexes, query plans (0.4's numbers). an orm close to sql makes those visible.

## challenges

- **who owns the flags tables.** two shapes: the typescript migrations own every table, including the flags ones (python keeps reading them with raw sql), or each language owns its own tables and the database has two migration histories. this needs settling before the first migration.
- **the migration history drifts from the database:** an applied migration file edited by hand, or two branches each adding the next-numbered migration. the drill rehearses this.
- **the generated sql surprises you:** a column rename generated as drop-and-add loses data.

## hardest part

one migration history that both languages trust, with forward-only fixes when it goes wrong.

## decision (mine)

option 1, drizzle (shalev, 8 december 2026: "drizzle it is then"). one owner for the schema: "one owner seems good. i guess drizzle can be language agnostic" (drizzle itself is typescript-only; what python shares is the database and the plain sql migrations drizzle-kit writes).

- **my role:** same as adr 0006 (shalev: "yes"): i will write certain parts of it, just enough to let me claim control and knowledge over this project and of drizzle, defensible in interviews
- **the single criterion that tipped it:** it handles well, is lean, has no bugs compared to typeorm for example, and supports postgis unlike primer [prisma]
- **the bad consequences i accept:** it's less supported and younger and less common than prisma, and is more 'low level' which in this instance i am fine with because sql is comfortable to write in

## what would change my mind (mine)

anything that would make prisma/typeorm or any alternative significantly better for our needs, particularly with postgis. we work with ports and adapters so it should be seamless. we will use it as long as it's the best fit and most reliable option.

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## after the phase (mine)

_filled at the phase end, from the numbers and the drill._

- **validation:**
- **at 100x:**
- **hindsight:**

## explain-back

_the phase-end quiz asks about this decision (workplan §7). my answers go here._

- **q (10 december 2026):** "kasa picked drizzle over prisma. later a python service needs to read the same `members` table. what does drizzle give that python service, and what doesn't it give?" **a:** "i don't know, it might be more language agnostic or more compatible with python". **gap.** drizzle is typescript only, so python gets none of drizzle itself: no schema, no types, no query builder. what python shares is the database and the plain sql migration files drizzle-kit writes into one history. python reads the same tables with its own library and never migrates. prisma would have given the same sharing (its migrations are sql too). the honest win over prisma is elsewhere: sql-shaped queries and no generated client or engine binary.
