# 0001 - the monorepo layout and package tooling

- **status:** accepted
- **date:** 2026-11-24 (accepted: 2026-12-03)
- **workplan phase:** 0.1
- **bible sections and screens:** none directly. goals §4 (a modular monolith in typescript, python for geo and ai), §5.7 (the ai-native workflow visible in the repo)
- **interview question it maps to:** how do you structure one codebase that holds several services in two languages, and how does ci stay fast as it grows?

## context

kasa has a typescript api and frontend, and python services for geo and ai (goals §4). they share one repo, one ci and one decision-log hook. two things get decided here: **the tooling** (what installs, builds and runs tasks across both languages) and **the layout** (which folders exist). both are expensive to reverse: every path in ci, the hook's matcher, the docker files and the imports bakes them in. the hook in this phase maps a changed path to a crossroads, so the layout is also the hook's input.

## options

tooling:

1. **each language's own tool, glued at the root** - pnpm workspaces for typescript, a uv workspace for python, and a thin root task file (a `Makefile` or `justfile`) that calls both.
2. **one orchestrator over both** - nx (or turborepo) as the single task graph, with python projects driven through a plugin or wrapper scripts, on top of pnpm and uv.
3. **a polyglot build system** - pants (or bazel), one hermetic build graph for both languages.

layout:

- **a. by kind** - `apps/` (api, web, geo, ai) and `packages/` (shared code), languages mixed.
- **b. by language, then kind** - `ts/apps`, `ts/packages`, `py/services`, `py/packages`.

## trade-offs

| question | 1. native + root file | 2. one orchestrator | 3. polyglot build |
| --- | --- | --- | --- |
| what you learn | each ecosystem's standard tool, as teams use it | task graphs, caching, "affected" builds | hermetic builds, remote caching |
| ci runs only what changed | written by hand (path filters in ci) | built in | built in |
| python is first class | yes | through a plugin or scripts, so second class | pants: yes. its javascript support is younger (medium confidence) |
| lock-in | low, plain tools | medium, the config is nx's | high, every build file is its own |
| cost at $0 | free | free; remote cache is paid but optional | free; remote cache is self-hosted |
| a new engineer's first day | read two familiar tools | learn nx too | learn pants or bazel first |

| question | a. by kind | b. by language |
| --- | --- | --- |
| the hook's path rules | one rule per app | rules split by language first |
| a python and a typescript app side by side | yes, reads as one system | no, reads as two repos in one |
| per-language lint and type config | scattered across apps | one config per language root |

## scale

about 6 apps and 10 shared packages by m5. ci at that size: no measured number yet; this phase records ci duration as its first number. option 1 starts running everything on every change and stays fine until that duration hurts; 2 and 3 cache from day one, and their gain shows only once the graph is big enough to skip work.

## challenges

- the root file in option 1 drifts from ci unless ci calls the same targets.
- a plugin in option 2 lags uv or python releases, and you debug someone else's plugin.
- option 3's sandbox breaks tools that expect a normal filesystem (vite, playwright), found the first time one fails only under the build.
- either layout: shared types between typescript and python (event schemas, goals §4) need one home, not two copies.

## hardest part

the event schemas cross the language line. whichever layout wins, one place has to own a schema that both a zod parser and a pydantic model are generated or checked from.

## decision (mine)

so we decided to use nx in order to only run ci and tests for packages of code that was changed in that commit plus anything that depends on or imports from it rather than run everything. we will have services written in python which nx does not natively support, so we will rely on a community plugin. we usually prefer to avoid those and write native code, but it seems like a solid, proven, supported solution that will help us avoid 'reinventing the wheel' - this is always a dilemma where there is a balance to be struck, and this time we chose the tradeoff of using 3rd party code. if possible we will have some sort of infra learning tests to make sure it works and never breaks as we update it. in terms of layout i chose to separate deployables in apps/ and common code in packages/, because 'apps' is more readable and standard than 'deployables', and packages is the naming convention so we'll go with it. we usually wanna avoid such constraints on naming and we find it an underrated and important part of this work, but the names we picked are good enough. schemas will live in a neutral 3rd space between the app publishing events and the app recieving it- to be determined if we use a tool like protobuf of keep it native. this way no party has more control over the neutral data - each side will have a dto and translators layer to tailor the data to their needs.

## what would change my mind (mine)

i would switch if i see that the 3rd parties code we use is unreliable - if it fails the learning tests we set up for it

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## explain-back

_after acceptance, claude asks 2-3 drill-down questions an interviewer would ask. my answers go here._

1. **q:** your learning tests only run when something changes. the plugin's single maintainer quietly stops working on it, nothing fails, and a year later uv moves on without it. how would you notice, and what would you do?
   **a:** run the learning tests whenever the lockfile is updated and periodically. dependabot is good, we used it in anchor. this could be added in the future, not for an mvp.
2. **q:** why nx instead of each language's own tools (pnpm and uv) plus a few hand-written ci path rules, with no third-party plugin and no single-maintainer risk?
   **a:** nx keeps track of inner dependencies and who imports what, automatically. it removes the need for manual updating of folders and files by name, and makes more sense than writing the same mechanism from scratch manually
