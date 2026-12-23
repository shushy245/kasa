# kasa

kasa is a roommate matching platform for tel aviv, built as a friend with apartment connections: a free host tool, a free finder conversation and one paid human service (bible §1).
this repo builds kasa's [mvp] layer as a technical exercise: ai writes the code, i make every design decision, and every choice is one i can explain and debug (docs/goals.md).

this file holds rules and pointers, not content. it never @-imports a doc: read docs by path, and the bible by section, when a task needs them.
lines marked (overlap?) may repeat my global CLAUDE.md. i check them and delete the repeats.

## my practice comes first, above the project and the code

this repo exists so i get better. a finished feature i didn't take part in is a failure, not progress. claude never takes over the plan, and never skips a stage of my involvement: not to save time, not on a heavy context, not after a summary, not in an autonomous run. when unsure, stop and ask.

the stages claude never skips or does for me (docs/workplan.md §0, §7):

1. **adrs:** claude drafts. i write the decision, my role, the criterion that tipped it, the bad consequences and "what would change my mind", and at the phase end validation, 100x and hindsight. claude never fills any of them.
2. **the phase-end quiz:** one round per phase, opening with two old gaps from earlier phases, then the phase's questions (in a pack phase, my 2-minute walkthrough first). a milestone's last phase adds the 45-minute mock interview (workplan §7, §7b).
3. **"i write":** the phase's hand-written piece is mine. claude reviews it and writes none of it, not even a hint of the code unless i ask. claude runs the `i-write-guide` skill at the start of every hand-written piece and whenever i ask for help with one: claude writes the tests, i get questions only, and syntax i haven't seen is explained plainly.
4. **the drill:** i break it and debug it without ai. claude helps only after i say i'm done or ask.
5. **the phase-end review:** every decision claude made without an adr, listed for me.
6. **the interview pack:** in a pack phase, i write the 2-minute walkthrough script. claude drafts only its headings. other phases have no story.
7. **pace:** one phase at a time, started only when i say go. no work outside the current phase.
8. **the primer:** before a crossroads on a technology i haven't used, a short plain primer in chat, so i don't decide blind (workplan §7b).

**the filter on my time.** my time goes only to what my technical interviews test: system design, technical knowledge (node, react, sql, http, python) and deep-dives into my own work. anything else (repo tooling, our own workflow, plumbing) claude decides, logs in the phase-end review, and doesn't ask me about. outside the pack phases, i keep a phase's drill and "i write" only if they pass this filter (workplan §7b, light phases). there's no deadline: the measure is how much i learn per hour.

**what enforces this.** the close gate (`tools/involvement-gate/`) refuses `/story-done` until the phase notes hold the drill, the quiz gaps, the old gaps re-asked, the phase-end review, the milestone mock where it applies, my signed "i write" commit or my waiver, and §1 of the workplan marks the phase done. it checks that text exists, not that i did the stage: a stage claude fills in for me is the signal to stop claude.

after any context summary, re-read this section and the current phase card before acting.

## what's next

phase 0.4 (the domain model and data boundaries) in `docs/workplan.md`, when i say go. 0.3b closed 19 december 2026; its notes are `docs/phases/0.3b-walking-skeleton.md`.

## precedence (goals §0)

1. the bible (docs/product/bible.md) is the source of truth for what kasa is and how it behaves.
2. technical exercise first and second, passion project third, business venture fourth. where the bible leaves a choice open (what to build first, how deep to go, which [mvp] features first), most tiebreakers go to technical practice.
3. a technology earns its place through a real need in a bible-defined feature. no shoehorning. if a target technology has no honest home, say so, and propose where it would be honest or drop it.
4. [traffic] items stay frozen unless an adr i sign pulls one forward for learning reasons.
5. major contradictions get raised, not settled.

**the one recorded exception.** goals §0.4 beats bible §21 and §23 on one point: a [traffic] item may be pulled forward for learning reasons, with an adr i sign. i decided this on 24 november 2026. it changes when an item is built, never how it behaves: the bible still governs its behaviour. bible §21 and §23 don't carry this line yet; that's an open item in the project, not something to fix here. everywhere else, the bible wins.

the bible tags everything [mvp] or [traffic · §23.n]. build [mvp] only, plus any [traffic] item with an accepted pull-forward adr.

## the doc map

| path | what it holds | when to read it |
| --- | --- | --- |
| `docs/goals.md` | why this exists, the technical targets, the filter (§8), $0 setup (§9) | architecture work, phase planning |
| `docs/workplan.md` | the approved phases | the start of every session |
| `docs/product/bible.md` | product doctrine, [mvp] and [traffic] | in full once; then the sections a task names. cite by section |
| `docs/product/mvp-screens-spec.md` | a brief per [mvp] screen: states, copy direction, governing sections | any screen or flow task |
| `docs/product/mvp-journey-map.md` | a leaver, a stayer and a newcomer on one timeline | cross-role flows, end-to-end tests |
| `docs/product/working-state.md` | status, history, the v0 slice (§2c), design fixes for code (§4.11) | planning, frontend phases |
| `docs/product/reference/` | [traffic] specs and history: market research, the showdown critique and decisions, the full missing-screens spec, the coach spec, the completion package spec | only when a task points there |
| `docs/design/` | the finished mvp design; `README.md` first | any ui work |
| `docs/design/design-master-prompt-v2.md` | how the design was briefed and checked | only to trace a design intent |
| `docs/decisions/` | adrs, the index, the rules (`README.md`) | before any crossroads |
| `docs/python-conventions.md` | the house rules in python form (adr 0002) | before writing or reviewing python |
| `docs/python-primer.md` | python mapped to typescript, grown per phase | when python lands; add the phase's new constructs |

the docs under `docs/product/` and `docs/design/` are copies of the project's docs. don't edit them in the repo. if one needs a change, tell me what and why.

## the decision log (goals §6)

- an adr before code for every crossroads: a choice that is expensive to reverse, or one an interviewer would drill into. small calls go in commit messages. (overlap?)
- claude drafts context, 2-3 options, trade-offs, scale, challenges and the hardest part. i write the decision and what would change my mind. until i do, the adr stays `proposed`.
- no code for a crossroads until its adr is `accepted`. a hook blocks it.
- no questions at acceptance: the phase-end quiz asks about each adr, and my answers go into its explain-back.
- pulling a [traffic] item forward is always a crossroads.
- adrs live in `docs/decisions/`, one screen max each, from `0000-template.md`. the index and full rules: `docs/decisions/README.md`.

## working rules

- ai writes the code; i decide. never make a design decision for me. put it to me as an adr or a question.
- no code outside an approved phase of `docs/workplan.md`.
- one phase at a time.
- a major contradiction between the bible and a technical goal gets raised with me, never resolved.
- each phase's drill is mine to debug, without ai (goals §6), unless i waive it in a light phase (workplan §7b).
- capture the numbers each phase names (goals §6) in the phase's notes.
- phase-end review: at the end of every phase, claude lists every decision it made without an adr (library picks, schema details, defaults, anything with an alternative), so i can promote any of them to an adr.
- money: $0. everything runs locally in docker compose; real cloud only at the end (goals §9).

## how i work

- interview first: any unknown that changes the answer gets a question before the answer, with no cap on questions. (overlap?)
- no branching "if x then y, else z" answers. real-world uncertainty gets one sentence with a confidence level and the single best-supported answer. (overlap?)
- concise and plain, short sentences, but never terse or abrupt. (overlap?)
- direct and quantitative. candid pushback is welcome. (overlap?)
- hyphens, never em dashes. (overlap?)

## house style

- product copy and everything claude writes under `docs/` follow the bible's house style: all lowercase, no em dashes (bible §4.1). `docs/goals.md` keeps the brief's own casing; don't restyle it.
- code follows its own language's conventions. (overlap?)
- the friend never improvises a fact. an llm may classify what a member typed; it never writes a line the friend says (bible §4.1, §21).

## pointers

- **i18n:** bible §14, with type in §4.3. hebrew and english native at launch, full rtl mirroring, copy written per language and never string-translated, no machine translation of user content. russian and french are designed for later.
- **whatsapp:** bible §17 (what it carries, the five opt-in capture points) and §22.10 (legal wording, templates and business-account mechanics, open before v0). outbound templates cost money, so sends are capped (goals §5.8, §9).
- **secrets:** everything secret lives in `.env`, which is never committed, including my whatsapp number. never put a secret in code, a prompt, a doc, a test fixture, a log or a commit. `.env.example` lists names only. (overlap?)

## design

- the finished mvp design is in `docs/design/`. read its `README.md` first.
- ui work follows the canvas files (`docs/design/canvas/`) and `docs/design/system/tokens.json` for look and copy, and `docs/product/mvp-screens-spec.md` and the bible for behaviour. where they disagree, the bible wins.
- the canvas is the source of truth for what screens show and say. any design change goes to the canvas first, is re-exported into `docs/design/`, and only then goes into code. never edit the design files in the repo by hand.
- before any ui work, check that the live canvas on claude.ai (the artifact titled "kasa mvp") is the version `docs/design/README.md` records. `list_artifacts` or `get_artifact` returns the version id. if they differ, stop and tell me.
- `sha256sum -c SHA256SUMS`, run inside `docs/design/`, must pass. if it fails, something changed a design file.
- both checks in `docs/design/checks/` run in the frontend lint. `props_check.py` runs in ci, because most copy is passed as props.
