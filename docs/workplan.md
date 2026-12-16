# kasa - the workplan

- **status:** approved by shalev, 16 december 2026.
- **the first rule:** shalev's technical practice matters more than the project or the code. claude never skips a stage of his involvement (`CLAUDE.md`, "my practice comes first"), and phase 0.1's hook enforces it.
- **date:** 24 november 2026
- **additions:** the interview layer (§7b), phase 1.2 split into 1.2a and 1.2b with 1.2a moved after 0.6, and deeper 0.6, 0.9, 1.4, 1.5, 3.2 and 5.1. approved by shalev, 1 december 2026. source: `docs/study_guide.md`
- **revised 6 december 2026, after a full review against the goals:** one quiz at the phase end instead of questions after every adr, two old gaps re-asked every phase, a mock interview at each milestone's end, a short primer before deciding on a technology shalev hasn't used, the interview pack cut to the walkthrough script, no readme line or story outside pack phases, 0.10 moved to right after 1.2a, 0.10 and 2.3 made pack phases, and five missing bible items placed (49b, §5.3, §9.2's badge, §13's address check, §15). no deadline: the measure is learning per hour (shalev, 6 december 2026). the close gate enforces the new steps (§6).
- **revised 14 december 2026, after the canvas fix pass of 13 december:** the remaining phases now build what the fixed canvas shows, and the five qa decisions (bible v3.2) are placed. the list is §1b. finished phases (0.1 to 0.3b) keep their history; where the pass touches one, a note says so. fixture data now comes from `docs/product/seed-story.md`, and the canvas cast is canonical (qa-038). the questions it raised were answered on 16 december 2026 (§1b).
- **sources:** `docs/goals.md`, `docs/product/bible.md` v3.2, `docs/product/mvp-screens-spec.md`, `docs/product/mvp-journey-map.md`, `docs/product/working-state.md` §2c and §4.11, `docs/design/README.md`, `docs/product/seed-story.md`, `docs/qa/prototype_qa.md` (§3 findings, §4 decisions, §7 run 2)

this file is the thing to follow. if you're ever lost, come back here: §1 says where we are, the phase card says what to do, §3 says what was already agreed.

---

## 0. how to use this file

**every session starts the same way.**

1. read §1, the status board. the next phase is the first one not `done`.
2. read that phase's card in §8 or §9.
3. run `/story-start` with the phase name. claude creates the phase notes file, `docs/phases/{id}-{name}.md`, from §6's shape, and marks the phase `in progress` on §1.
4. outside the pack list (§7b), shalev says at the start whether the card's drill and "i write" stay or are waived: they stay only if they practise something a technical interview asks (§7b, light phases).
5. before a crossroads that needs a technology shalev hasn't used, claude gives the primer (§7b).
6. take the phase's crossroads with shalev, one at a time, as adrs. no code for a crossroads until its adr is `accepted`.

**every phase ends the same way.**

1. the phase's done criteria are met, including the shared definition of done (§7).
2. the phase-end quiz (§7): two old gaps first, then the phase's own questions. answers about a decision go into that adr's explain-back; the gaps go into the phase notes.
3. if the phase is the last of its milestone on §1, the milestone mock (§7b).
4. the phase notes hold the numbers, the drill result, the gaps and the phase-end review: every decision claude made without an adr, so shalev can promote any of them.
5. a pack phase has its interview pack (§7b) in `docs/stories/`, written by shalev.
6. §1 marks the phase `done`, and `CLAUDE.md` points at the next phase.
7. `/story-done` with the phase name. the close gate refuses it while any of steps 2-6 is missing (§6).

**one phase at a time.** a phase may take several sessions, but the next one starts only when this one is closed and shalev says go. a phase that grows past about a week of work is split into two phases here, and the board is updated, before the work continues.

**what a phase card holds: the eight fields.** the kickoff asked every phase to name the same seven things, and an eighth was added on 24 november 2026 (i write), so each card has them in this order:

| field | what it answers |
| --- | --- |
| covers | which bible sections and screens this phase builds |
| exercises | which technologies it practises |
| crossroads | the decisions it raises. each one is an adr, decided by shalev before its code |
| interview | the classic interview questions it prepares (goals §6) |
| drill | the one thing shalev breaks and debugs himself, without ai |
| i write | the one core piece shalev writes by hand. claude reviews it and writes none of it |
| numbers | what gets measured and written down (goals §6) |
| done when | how we know the phase is finished |

---

## 1. the status board

| phase | name | milestone | status | adrs |
| --- | --- | --- | --- | --- |
| 0.1 | repo, tooling, ci, the decision-log hook | m0 | done | 3 december 2026 |
| 0.2 | docker compose, observability, feature flags | m0 | done | 0004, 0005 |
| 0.3 | backend framework, orm, ids | m0 | done | 0006, 0007 |
| 0.3b | the walking skeleton | m0 | in progress | - |
| 0.4 | the domain model and data boundaries | m0 | not started | - |
| 0.5 | events, the outbox and privacy by design | m0 | not started | - |
| 0.6 | the broker and the python worker, on the skeleton | m0 | not started | - |
| 1.2a | whatsapp, sending reliably (runs here, after 0.6) | m1 | not started | - |
| 0.10 | the llm foundation and the allergy check (runs here, after 1.2a) | m0 | not started | - |
| 0.7 | the synthetic cast | m0 | not started | - |
| 0.8 | geo ingestion | m0 | not started | - |
| 0.9 | routing and derived distances | m0 | not started | - |
| 0.11 | the frontend foundation | m0 | not started | - |
| 1.1 | entry and sign-in | m1 | not started | - |
| 1.2b | whatsapp, receiving replies and statuses | m1 | not started | - |
| 1.3 | the conversation engine and host onboarding | m1 | not started | - |
| 1.4 | the host link, the intake and the host match screen | m1 | not started | - |
| 1.5 | the listing wizard and media | m1 | not started | - |
| 1.6 | the room checks | m1 | not started | - |
| 2.1 | finder onboarding | m2 | not started | - |
| 2.2 | matching rag, part 1: ingestion and retrieval | m2 | not started | - |
| 2.3 | matching rag, part 2: re-rank, reasons, evals | m2 | not started | - |
| 2.4 | the reveal and the first session | m2 | not started | - |
| 2.5 | the shortlist, the swap, the passed list, the cluster ask | m2 | not started | - |
| 2.6 | listing detail, the scout report, profile, anchors | m2 | not started | - |
| 3.1 | mutual match and real-time chat | m3 | not started | - |
| 3.2 | booking viewings | m3 | not started | - |
| 3.3 | the viewing lifecycle and strikes | m3 | not started | - |
| 3.4 | reviews, verdicts and nudges | m3 | not started | - |
| 3.5 | the handoff, the close and the check-ins | m3 | not started | - |
| 4.1 | report, block, settings, consent and deletion | m4 | not started | - |
| 4.2 | the founder's tool and the measures | m4 | not started | - |
| 4.3 | the case desk: rag and an agent with approval | m4 | not started | - |
| 4.4 | the in-chat call and live video | m4 | not started | - |
| 5.1 | load, the slo and capacity | m5 | not started | - |
| 5.2 | failure drills, security and the zero-downtime migration | m5 | not started | - |
| p1 | temporal for the viewing lifecycle | post | not started | - |
| p2 | aws and terraform | post | not started | - |
| p3 | the real-launch gate | post | not started | - |
| p4 | [traffic] pull-forwards, as proposals | post | not started | - |
| p5 | the articles | post | not started | - |

the board's order is the order phases run in. statuses are `not started`, `in progress` or `done`. the close gate reads this table: a phase can't close until its row says `done`, and the last row of each milestone (0.11, 1.6, 2.6, 3.5, 4.4, 5.2 today) owes the milestone mock (§7b). keep the five columns.

**milestones, each ending on a demo against the journey map:**

- **m0 - foundations and the engines.** one thin request crosses every layer, traced end to end. the parts that need no screen (geo, routing, the llm check) run on the synthetic cast.
- **m1 - the host side.** noam and rotem's lanes (the journey map's yuval and maya, qa-038), from the post to sorted link applicants with listing facts computed. the link goes live before the listing is finished (qa-047). this is the v0 slice's host half.
- **m2 - the finder side.** lena's lane, from the invite to tapping interested on vitruv.
- **m3 - courtship to handoff.** all three lanes, a to z, as one end-to-end test.
- **m4 - trust, the founder, the call.** what the mvp needs before anyone real could use it.
- **m5 - hardening.** the numbers, the drills, the incident stories.

---

## 1b. design changes from the canvas fix pass (13 december 2026)

on 13 december the qa of the tap-through prototype (`docs/qa/prototype_qa.md`) found 38 design findings (qa-001 to qa-038). shalev chose to fix the canvas before any code, so the canvas and the build never drift. run 2 (§7 of the report) checked every canvas finding fixed, with no blocker open. the new export replaces `docs/design/canvas/` and its `SHA256SUMS`. qa-039 to qa-056 were prototype wiring only and don't enter this plan; where one carried a design rule, the seed story absorbed it (qa-047, qa-048, qa-049, qa-056).

**the rule this adds.** the remaining phases build the fixed canvas, state by state. a phase's "covers" names the new states it owns, and the five decisions of qa §4 (bible v3.2) are build rules, each tested in the phase named below.

| what changed | where it lands | qa |
| --- | --- | --- |
| new components: `ReportEntry`, `WalkthroughPlayer`, `ViewingsLine`, `ClosedThreadBar`, `InlineNotice`, the four-tab `TabBar` variant (home · chats · profile · hosting). extended: `HostCandidateCard`, `VerdictCard`, `ShortlistCard`, `StateChip`, `InlineScheduling`, `CallBar`, `ViewingRow`, `LinkCard`, `ReviewSheet`, `HouseholdCard`, `RevealCard`, `ChatListRow`, `NoticeCard`, `TextField` | 0.11 | 001, 003, 005, 021, 026, 034 |
| the fixture data is `docs/product/seed-story.md`, today fixed at tue 1 dec 2026, 08:00 on the fake clock. the canvas cast is canonical | 0.7, and every demo | 038 |
| one account can find and host at once; a leaver can't decide; a pass by any household member resolves the card for the household | 0.4 (the model), then 1.4, 2.6, 3.4 | 003, 011, 012 |
| the vouch path, a failed phone code, the invite states, the approved ping | 1.1 | 017, 018, 019, 035, 037 |
| the stayer's link asks the language chain and background, and the read has "not quite". the leaver's order: fork, who's staying, when out, acts 1-3, the dealbreakers, the send. "no stayers left". sorting on habits once the first stayer is done | 1.3 | 006, 037, 049 |
| the host link goes live after acts 1-3, the dealbreaker set (45 step 3) and approval, before the listing is finished. the hosting tab appears only then | 1.3 (the dealbreakers), 1.4 (the link and the tab) | 002, 047 |
| the link intake collects severe allergies (free text through 0.10's check), the language chain, the move-in date and the guarantee answer, before the phone. "passed" and the one offer to finish onboarding | 1.4 | 007, 037 |
| a stayer's pass before any invite resolves the card for the whole household, with no invite button. a stayer's pass after an invite and before a booking ends the invite | 1.4 | 012, 014 (decision 2) |
| the host's pass keeps its undo toast. the applicant hears the pass only after the toast is gone | 1.4, and a new crossroads there | 016 (decision 3) |
| the consent gate's footnote uses the pre-viewing pass line | 1.4 | 015 |
| the host profile, the host tab bar, the chat list's frame with only the pinned kasa chat, and 51's shell with the quiet row | 1.4c (question 1) | 004, 047 |
| the wizard's other four steps around step 3; slots published in step 5 are the only ones offered; "nobody yet" | 1.5 | 009, 037, 047 |
| a room is checked only after the recorder ran; "refilmed" restores the claim; "kasa verified" only where earned | 1.6 | 037, 048 |
| act 4's missing questions, "connection lost", the link applicant's version ending on the household chat, "dates changed" | 2.1 | 008, 020, 021, 037 |
| the swap prompt offers only unlocked cards; a restore at a full list; the household pass before a viewing resolving the card; the household hearing a swap-out | 2.5 | 023, 024, 027, 034, 037 |
| no house number before booking; the walkthrough plays; the report entry on listing, household and scout report; "not quite" on the profile; the finder-who-also-hosts profile; "no background in common" | 2.6 | 001, 003, 025, 026, 028, 037 |
| the host chat list; the report entry in every chat header; the link applicant's chat opening; "it's mutual." on 34; a thread closed after a pass | 3.1 | 001, 004, 008, 034 |
| the calendar opens from the shortlist's "your viewings" line (only when booked), the chat's booked line and the host dashboard's viewings line. "slot gone", "no slots published", the host's scout visit and in-person states. offered slots are the published ones | 3.2 (51's line in 3.4) | 005, 009, 029, 030, 031, 037 (decision 4) |
| "cancelled" in the calendar; a missed or disputed viewing returns the card to matched; strikes only from real no-shows and late cancels | 3.3 | 024, 036, 037 |
| the host review ends without a verdict; the leaver's tray is read-only; "went another way" in the tray; "they said yes" and the verdict-answered ping; "you're in their tray now" as the one exception | 3.4 | 010, 011, 013, 032, 033, 034 (decision 1) |
| the after-viewing pass for the finder not chosen; the thread after match-confirmed; 48b paused; the closing line | 3.5 | 034, 037 |
| the report entry turned on everywhere; a block mid-courtship; 30b's five states | 4.1 | 001, 037 |
| the founder issues 30b's warning, suspension and revocation | 4.2 | 037 |
| "ringing" | 4.4 | 037 |
| the whatsapp pings, each drawn as a frame on 28 | 1.2a (the sender), then each ping in its trigger's phase | 035 |

**what the pass doesn't change.** the order of phases, the milestones, the pack list, the technology homes and every finished phase. no phase is added. 1.4 grows most, so its proposed split now has a third part (1.4c). §6 gains two boundaries. §7 gains one line for ui phases.

**questions from the pass.** all answered by shalev on 16 december 2026; each answer is placed in the phase named.

1. **the host's tabs before their screens.** the hosting tab appears at link live (1.4), but the host chat list is 3.1 and the dashboard (51) is 3.4. proposed: the host profile in 1.4, the dashboard's "link live, listing unfinished" row in 1.5. (1.4, 1.5, 3.4) **answered: before 3.1 the chats tab shows the chat list's frame with only the pinned kasa chat (31 draws kasa "pinned on top, always"), built in 1.4c. 51's shell, with only the quiet row, is built in 1.4c too, so the hosting tab never leads nowhere (moved from 1.5 after the challenge below); 3.4 fills it in.**
2. **an agreed time with no published slots.** old north has no slots; times are agreed in the chat, yet the calendar shows a booked viewing with its address. who turns the agreed time into a booking, and does it go through the same exclusion constraint? (3.2) **answered: the host saves the agreed time as a booking, through the same exclusion constraint as a slot booking. one way to book, one guarantee.**
3. **the finder's undo.** qa-016 says the applicant hears the host's pass only after the toast. does the household hear a finder's pass (14b) only after its toast too? (2.4, and 1.4's crossroads) **answered: yes, the same rule on both sides. a pass that is undone never reaches anyone.**
4. **a finder's own overlap.** qa-031 was fixed as data. should the database also refuse one finder holding two viewings at the same time? (3.2) **answered: yes. a second exclusion constraint on the finder, with its own race test.**
5. **25's "the full picture".** the expander has no content on the canvas, and the seed gives none. (2.6) **answered: the canvas draws its open state first (the profile facts not already shown, §8.4), re-exported before 2.6 starts. the code never invents it.**
6. **hebrew host screens.** 48b.he and 51.he showed an english tab bar and english card text. **closed 16 december 2026 on the canvas** (canvas 1797382953-54b9, `docs/product/working-state.md` §3, rows 6c-4 and 6c-6): the tab bar and the cards are rtl and in hebrew. the build copies the canvas; no code fix.
7. **the 30-day check-in before the move.** keyed off match-confirmed (bible §12.6), it can ask "settled in?" weeks before move-in. a bible question. (3.5) **answered: the 30 and 90 day check-ins count from the move-in date. bible §12.6 changes in the project copy (shalev).**
8. **lines written without a seed source** (qa §7.4): the canvas lines the fix pass invented, from the gate's second option to 30b's five states. the build copies the canvas, so each needs a check before the phase that builds it. **answered: claude checks them against the bible and the seed at each phase's `/story-start`, and brings shalev only the ones that state a fact or seem to break a rule. a line that fails goes back to the canvas first (question 10), never patched in code.** (1.1, 1.3, 1.4, 1.5, 2.1, 2.4, 2.6, 3.1, 3.4, 4.1)
9. **a far anchor.** tel aviv university is 1h 35 on foot from florentin; bible §9.2 says walking. does a far anchor get a transit time? (0.9, 2.6) **answered: the mvp shows walking time only, as §9.2 says. later, not in the mvp: a walk over 20 minutes also shows an approximate public-transport time. that needs a [traffic] line in the project's bible (shalev), worded as approximate, since §9.2 says derived numbers are exact.**
10. **the canvas or the code.** which governs a gap found during the build, the canvas or the code? (0.11, every ui phase) **answered 16 december 2026: the canvas, always. a design change goes to the canvas first, is re-exported into `docs/design/`, and only then goes into code. `CLAUDE.md` and `docs/product/working-state.md` §1 already say so.**
11. **the report entry before its sheet.** proposed: the entry is placed in 2.6 and 3.1 behind a flag and turned on in 4.1. bible §13 says never absent. keep the flag, or pull 29's sheet forward into 2.6? (2.6, 4.1) **answered: keep the flag. no real user sees the build before v0, so §13 holds at launch.**
12. **the names.** this plan maps the journey map's yuval to noam, maya to rotem and omer to tomer by role. check against the journey map's mapping block, which wasn't among this revision's inputs. (1.1, 1.3, 1.4) **answered: confirmed. the journey map's block says yuval → noam, maya → rotem, omer → tomer.**
13. **the leaver never shown to a finder.** the new §6 boundary comes from the seed story (§2.4) and qa-056, not from a bible line read for this revision. confirm it's a bible rule. (0.4, 2.6) **answered: the bible (§9.1) says less, and the seed has noam chatting with dana. the boundary now reads: the leaver is never shown as a roommate on a household profile or card; in the shared chat they appear as themselves.**
14. **1.4's third split.** confirm 1.4c, or keep 1.4 in two parts and accept a longer 1.4a. (1.4) **answered: 1.4c confirmed, and it also builds question 1's chat list frame.**

**challenged by the references** (principles-challenger, 16 december 2026, on these answers).

- the hosting tab leads nowhere between 1.4 and 1.5 (tracer bullets): adopted with shalev's yes, 51's shell moves to 1.4c.
- a host-saved booking refused by the finder's overlap had no defined outcome (command-query separation): adopted in 3.2, with a canvas state first and active bookings only.
- check-ins keyed off a move-in date that can change (technical debt): adopted in 3.5, rescheduled on change and deduped on the date.
- question 11's flag had no removal point (feature toggles): adopted, deleted in 4.1's done-when.
- a failing no-seed-source line had no route (bounded context): adopted in question 8, back to the canvas.

**notes on finished phases (history unchanged).**

- **0.1:** the design checks and the `sha256sum -c SHA256SUMS` step in ci now run on the new export (197 files). nothing in 0.1's code changes; if a check fails on the new files, that's a finding for 0.11, not a reopened 0.1.
- **0.3b:** its fake whatsapp sender (`send(text)`) is still the seed 1.2a extends. the pass adds more ping kinds (qa-035), not a second port.

**the repo copies this revision assumes.** `docs/product/` holds copies of the project's docs, which claude doesn't edit in the repo (`CLAUDE.md`). before the next phase starts, shalev copies in: the bible v3.2 (the five decisions), the journey map with its name mapping, the working state with stage 6c, `docs/product/seed-story.md`, and the qa report with run 2 at `docs/qa/prototype_qa.md`. the new canvas export goes into `docs/design/` with its `SHA256SUMS` passing.

---

## 2. how this plan was built, and why it's shaped this way

checked against standard industry planning practice, as a product lead and a tech lead would.

1. **a walking skeleton first.** phase 0.3b sends one thin request through every layer before any feature exists, with named stand-ins for the outbox, the broker and the python worker. every later phase swaps a stand-in for the real piece on a path that already runs; the cross-process risks are retired in 0.5 and 0.6, not at 0.3b.
2. **vertical slices after that.** from m1 on, every phase ends with something a person can do, from the screen down to the database. no phase builds a layer nobody uses yet. the exceptions are 0.8, 0.9 and 0.10 (geo, routing, the llm check), which run with no screen on the synthetic cast. their output reaches screens in 1.4 (the link intake's allergy answer, qa-007), 1.5, 2.1 and 2.6. that's the price of principle 10.
3. **risk first.** the product's biggest risk is the host side (working state §6, r2), so m1 is the host side. the biggest technical unknowns (the routing engine, llm quality, whatsapp webhooks) all land by phase 1.2b, early enough to change course.
4. **decisions at the last responsible moment.** each crossroads sits in the phase that needs it, not earlier. deciding the embedding model in phase 0 would mean deciding blind.
5. **milestones you can demo.** every milestone opens its journey-map lane as a red end-to-end test and ends with it green. "done" means the story works, not just that the code exists.
6. **shift left on quality.** tdd, security and observability start in phase 0 and are part of every phase's definition of done (§7). they aren't a cleanup phase at the end. m5 measures and drills them; it doesn't introduce them.
7. **no real users: a synthetic cast.** goals §2 says no real users for now. phase 0.7 builds the seed story's cast (`docs/product/seed-story.md`, the canvas cast, qa-038) plus a generator for load, so every flow is tested against realistic fake people in hebrew and english.
8. **one phase at a time.** each phase is sized to about a week of work at most, and is split if it grows past that. there is no deadline (shalev, 6 december 2026): what's measured is how much shalev learns per hour, so a step that teaches him nothing he needs is cut, and a step that teaches him something isn't skipped to go faster.
9. **a technology appears only where a bible feature forces it** (goals §0.3). §3 lists each target's home.
10. **the target technologies come early.** redis, the broker, postgis and the llm check each get a real home in the first third of the mvp phases (0.1 to 0.11), before any feature ui: the broker in 0.6, postgis in 0.8, redis in 0.9 (the routing cache, then the rate limiter in 1.1) and the llm check in 0.10. the bible allows this order: geo and routing serve tier-1 listing facts (§9.2), the allergy check serves the link intake (§9.4, qa-007) and finder onboarding (§7), and none of them needs its screen first. it costs three phases with no screen (principle 2), and the allergy check's interface is set before the conversation that calls it (principle 4). that interface is small, text in and a validated result out, so the risk is low. set on 24 november 2026 at shalev's request.

---

## 3. agreed direction

decided in conversation on 24 november 2026. these are directions, not adrs: each one still gets its adr in the phase that builds it.

- **an llm wherever the bible allows one.** it's the main practice target. the uses: the allergy check (0.10, asked first in 1.4's link intake, qa-007, then in 2.1), room-by-room photo and video checks (1.6), turning free text into structured answers (2.1), a matching re-ranker (2.3), an llm judge for matcher quality in ci (2.3), choosing which curated fact-base line to show, choosing and never writing (2.1), and the founder's case desk with suggestions only (4.3).
- **what stays out, because the bible bans it:** an llm writing anything in the friend's voice (§4.1, §21), reading chats (§11.5), or inferring outcomes from behaviour (§12.6, §21).
- **rag in matching, as the main rag** (2.2, 2.3). a second rag for the founder's case desk (4.3).
- **the matcher lives in python.** it's pure scoring, and its weights are later tuned against outcomes (§8.7), which is data work where python is genuinely stronger.
- **the founder makes every call.** software sorts and suggests; it never approves, strikes, suspends or sends on its own.
- **every real event is stored, thoroughly, with infrastructure that makes it automatic** (0.5). no click or session tracking (§13, §21).
- **street view is dropped from the mvp.** it's free up to 5,000 views a month, but only with a billing account and a card.
- **five emphases carried through the plan:** real-time chat (3.1), deletion and consent alongside "every event stored" (0.5, 4.1), security basics (0.1, 1.1, 5.2, plus every phase's done criteria), ci/cd and feature flags (0.1, 0.2), and cost tracking on every llm call (0.10).

### each target's home

| target (goals §5) | phases | home in the bible |
| --- | --- | --- |
| postgres, in depth | 0.4, 0.5, 3.2, 5.2 | the verdict, cap and slot rules (§8.1, §9.1, §11.5). the outbox for every event. one zero-downtime migration |
| postgis and the geo stack | 0.8, 0.9, 2.2 | tier-1 derived facts (§9.2), anchors (§7.3), neighbourhoods (§15) |
| pgvector | 2.2 | matching rag |
| redis | 0.9, 0.10, 1.1, 1.2a, 1.2b, 1.4, 2.2, 2.3, 2.4, 3.1 | the routing cache, the whatsapp send pacing (if 1.2a's adr puts it there), the llm quota limiter and result cache, phone codes and sessions with expiry, the rate limiter on phone codes and the link intake, idempotency keys for webhooks and taps, the burst cache on the public link page, the embedding and re-rank caches, the reveal queue as a sorted set, chat fan-out and the connection registry |
| the broker | 0.6, 0.9, then every m1-m3 phase | derived distances, re-embedding, timed sends, whatsapp |
| llm, rag, agent, mcp | 0.10, 1.6, 2.1, 2.2, 2.3, 4.3 | the uses in the list above. the agent and the mcp server live in the case desk (4.3), with approval before any action |
| operations | 0.2, 0.6, 5.1, 5.2 | traces across every hop, one slo, k6, the drills |
| authorization and rls | 0.4, every phase after | the boundaries in §6 below |
| ai-native workflow | 0.1 and every phase | the hook, the adrs, the eval harness |
| whatsapp | 1.2a, 1.2b | §17, §22.10 |
| i18n | 0.11 and every ui phase | §14 |
| temporal | p1 | the viewing lifecycle (§11.2, §12.3) |
| aws and terraform | p2 | the mandatory videos in s3 (§8.3), then the deploy |

**where a home is thin, said plainly:** redis has many honest jobs, but little load at mvp traffic (about 19 applicants per host over 5 days, well under one request per second). its hit rates and limits are proven by k6 in 5.1, not by real users. temporal re-implements work the broker already does in 3.3, which is the comparison p1 exists to make.

---

## 4. how this differs from the v0 slice and the 8-week plan (working state §2c)

- **same priority: the host side first.** v0 slice items 1-3 and 5 are m1. item 4 (finder onboarding) opens m2.
- **wider: the full [mvp], not just the slice.** the slice tests two business assumptions with real people. this plan builds every [mvp] screen, because the goal is technical practice (goals §0.2).
- **no real hosts in week 3.** the 8-week plan recruits real hosts from week 3. goals §2 says no real users for now, and goals §9 puts real cloud at the end. so the mvp runs on the synthetic cast, and real people arrive only through p3, the launch gate, when shalev decides.
- **the four before-v0 items gate p3, not the build:** the city fact base (3 neighbourhoods × 10 lines, hebrew and english), the whatsapp opt-in legal wording and templates, the matcher's launch weights, and the guarantee partner conversation. until then the fact base holds clearly marked development lines in development only, the guarantee promise copy stays off behind a flag, and the matcher's weights are hypotheses.
- **no payments,** the same as the slice. the abroad service is recorded by hand in the founder's tool (4.2).

---

## 5. open items and where each becomes a crossroads

| open item (kickoff §5) | phase |
| --- | --- |
| the broker: kafka or rabbitmq | 0.6 |
| where an llm, rag, agent or mcp server belongs | the direction in §3. each use is its own adr in 0.10, 1.6, 2.1, 2.2, 2.3 and 4.3 |
| the routing engine | 0.9 |
| the whatsapp number setup | 1.2b |
| the order of work | this file, approved by shalev |
| a listing scraper, as a learning project (raised 1 december 2026). bible lines 573, 769 and 1000 ban scraping, so it needs an adr shalev signs first. kept separate from kasa's real data, local only, with redaction at ingestion. no facebook (its terms ban it); public telegram channels through the official api, or sites whose robots.txt and terms allow it. 0.7 stays fully synthetic | after m5 |

---

## 6. registers

### the contradictions, raised and not resolved

each one is raised again in the phase where it bites.

| # | contradiction | where it bites |
| --- | --- | --- |
| 1 | load-ready engineering (goals §2) against "build for the traffic you have" (§18.21): founder jobs stay manual | 4.2, 4.3 |
| 2 | an llm near the friend's voice or the fact base (§4.1, §21) | 2.1, 2.3 |
| 3 | product analytics against the ban on engagement metrics (§21) | 0.5, 4.2 |
| 4 | real whatsapp templates against §22.10 still being open | 1.2b, p3 |
| 5 | free-tier llm prompts against real members' privacy: allergies are health data, and host videos show homes | 0.10, 1.6, p3 |
| 6 | street view against $0: dropped from the mvp | 2.6 |
| 7 | phone verification for every account against $0 (about $0.005 per whatsapp authentication message in israel, medium confidence) | 1.1, p3 |
| 8 | the in-chat call and live video are [mvp], with no target technology in goals §5 | 4.4 |
| 9 | the north star needs real hosts, and there are none for now: days to fill can only be simulated | 4.2, p3 |
| 10 | gap: the bible gives the founder jobs, and no screen | 4.2 |

### the data boundaries, each enforced by row-level security and proven by a test

sealed reviews, which nobody sees (§12.1) · a report never reaches its subject (§13) · one stayer never sees another's answers (6c) · the address appears only at booking (§11.1) · full names appear only at the handoff (§11.5) · a member sees exactly one city (§15) · the household's chats and schedule are shared, the leaver's included until match-confirmed (§10.1) · each viewer gets their own slice (§8.4) · a link applicant is not a member (§9.4) · the leaver is never shown as a roommate on a household profile or card; in the shared chat they appear as themselves (§9.1, §1b question 13) · the leaver sees the tray and can't decide it: a leaver's invite-in or went-another-way is refused at the database, not only hidden (§9.1, qa-011).

### the phase notes shape

`docs/phases/{id}-{name}.md`: goal · adrs raised and their status · what was built · the hand-written piece and what review found · the numbers · the drill (what broke, how it was found) · the explain-back gaps · the old gaps re-asked · the milestone mock (only in a milestone's last phase) · the phase-end review (decisions made without an adr) · stuck/unstuck log · what's next.

the involvement gate (built in 0.1, `tools/involvement-gate/`) reads this file and §1 when `/story-done` runs. it refuses the close, naming each gap, unless:

- §1's row for the phase says `done`.
- the drill, the explain-back gaps, the old gaps re-asked and the phase-end review each have text under their heading. so does the milestone mock, when §1 makes this phase its milestone's last row.
- the hand-written piece has these lines, which shalev writes:

```
- **files:** `apps/worker/src/relay.py`, `apps/worker/src/relay_test.py`
- **commits:** 1a2b3c4
```

each commit signed with a key in `tools/involvement-gate/allowed_signers` (`git commit -S`), or, for a phase with no hand-written piece, `- **waived:** <why>`. claude can't edit a listed file from the moment it's listed.

the gate checks that each section has text, not that shalev did the stage. a waiver or a quiz answer written by claude is the signal to stop claude (0.1's card).

---

## 7. the definition of done, shared by every phase

- tdd, red-green-refactor. vitest for typescript, pytest for python. typed with strict typescript and mypy or pyright, pydantic at python boundaries, zod at typescript boundaries
- lint and typecheck clean. ci green
- every crossroads in the phase has an `accepted` adr, with its explain-back answers from the phase-end quiz
- every new boundary has an rls test. every new input is validated at entry. no secret anywhere but `.env`
- every new flow is traced end to end and logs with correlation ids
- every new llm call has a schema, an eval in ci, cost and latency tracing, and a prompt-injection test
- every new event goes through the outbox and is stored
- ui phases: hebrew and english with rtl, light and dark, both design checks pass, `sha256sum -c SHA256SUMS` passes, and the independent visual review at 390, 768 and 1280
- ui phases (added 14 december 2026, §1b): every state the fixed canvas draws for the phase's screens is built and reachable by tapping, not only from a list (the prototype's lesson, qa-050). the tests' sample data comes from the seed story's fixtures (0.7), never invented in a test
- docs updated in the same commit
- the phase's hand-written piece (the card's "i write") is written by shalev and reviewed by claude, who wrote none of it
- **the phase-end quiz,** the one round of questions per phase (adrs get no separate questions when accepted). it opens with two gaps from earlier phases' notes, picked by claude, oldest unfixed first, re-asked in new words. shalev's answers go under "the old gaps re-asked": fixed, or still a gap (which keeps it in the pool). then the phase's own questions: in a pack phase, the walkthrough and the guide quiz (§7b); otherwise 3 drill-down questions an interviewer would ask, at least one per adr. answers about a decision go into that adr's explain-back; the gaps go into the phase notes. one question at a time, asked in chat, shalev's words pasted verbatim
- §10's engineering practices hold. anything that bends one is flagged in the phase notes, never bent silently
- the phase notes are complete: the hand-written piece, numbers, drill, the gaps, the old gaps re-asked, the milestone mock where it applies, the phase-end review
- §1 marks the phase `done` and `CLAUDE.md` points at the next phase
- a short stuck/unstuck log in the phase notes: where shalev got stuck and how he got unstuck
- each decision has exactly one home, its adr. the phase notes, the pack and the readme link to it and never restate it

---

## 7b. the interview layer

added 1 december 2026. the standard is `docs/study_guide.md`: its decision template (§3), backend concepts (§4), 25 drill-down questions (§5) and side-project mistakes (§6). shalev's interviews start by about 1 february 2027, so the interview-heavy phases come first where the bible allows it.

**the pack phases.** these phases cover a common interview topic and get an interview pack: 0.4, 0.5, 0.6, 0.8, 0.9, 0.10, 1.1, 1.2a, 1.2b, 1.4, 1.5, 2.2, 2.3, 2.4, 2.5, 3.1, 3.2, 3.3, 4.3, 5.1, 5.2. 0.10 and 2.3 were added on 6 december 2026: llms in production are the target role and the most-asked skill in goals §3, and design rounds now ask about them (goals §3).

**the interview pack.** `docs/stories/{id}-{name}.md`, written by shalev; claude drafts only the headings. it holds one thing: **a 2-minute walkthrough script** in the guide's §3 order (opening line, problem, constraints, role, options, decision and its single criterion, trade-off and bad consequences, validation, what breaks at 100x, hindsight), naming the design's weak spot before anyone asks. it links the phase's adrs and notes for the detail and never copies them: the decision and its fields live in the adr, the quiz answers in the adr's explain-back, the drill, numbers (each with the machine it ran on) and stuck/unstuck log in the phase notes. `docs/stories/` stays out of git until shalev decides what's public.

**the phase-end quiz in a pack phase.** after the two old gaps (§7), shalev gives the 2-minute walkthrough without the repo open. then claude quizzes him from the guide's 25 questions that fit the phase, basic to hard, one at a time, and pushes back on weak answers. about an hour.

**the milestone mock.** at the close of each milestone's last phase on §1, a 45-minute mock interview in two parts. first, claude plays two engineers drilling into all of kasa built so far, as in wix's "project drilling" (guide §1): "walk me through it", "who built that", "why", "what if it fails". second, one design question from the guide's §1 list that kasa's built parts answer, run in the guide's §2 format (clarify, high level, one deep dive, bottlenecks). one question at a time, with pushback. the gaps go under "the milestone mock" in that phase's notes, and they join the old-gaps pool. the close gate refuses the milestone's last phase without it. why: real loops drill one project across a whole hour, and a per-phase quiz never practises holding all of it in your head at once.

**the primer.** before a crossroads that needs a technology shalev hasn't used (redis, the broker, the routing engine, an embedding model, webrtc), claude gives a plain primer in chat, about 15 minutes: what it is, the one problem it solves, how it fails, and the two or three words an interviewer will use. then shalev gives his instinct and the adr follows. the adr's context keeps three lines of it. why: on 3 december shalev picked nx without having used it and couldn't say what it added. a decision made blind isn't one he can defend.

**light phases.** a phase off the pack list gets adrs only for crossroads an interviewer would drill (`docs/decisions/README.md`). at `/story-start` shalev keeps its drill and "i write" only if they practise something a technical interview asks (system design, node, react, sql, http, python), and waives them otherwise, in his words. claude decides everything else, logs it in the phase-end review, and doesn't ask. the phase-end quiz still runs, so old gaps keep coming back.

**the adr template has the guide's fields** (done 6 december 2026): my role, the single criterion that tipped it, the bad consequences, validation, what breaks at 100x, and hindsight. shalev writes the first three with the decision; the last three at the phase end, from the numbers and the drill.

**load is framed by one scenario, never invented.** "kasa at full size in tel aviv": volumes built from public numbers (for example, how many people look for a room in tel aviv each month), each with its source, written down and labelled as a scenario. phase 0.7's load generator produces it, and every load test uses it. a burst is described as a real event, for example one strong listing that fits many finders at once, with its size taken from the scenario.

**compare, don't boast.** where a test can compare two options (with and without the cache, one worker against four), the comparison is the number that goes in the pack.

**dropped on 1 december 2026, so they are not proposed again:** an email channel (the bible makes whatsapp the only mvp channel), a cache on the reveal card (one card per member, sliced per viewer, so a near-zero hit rate and a leak risk), expiring booking holds (booking is one tap with no checkout step), and an anti-spam limit on contacting hosts (the 4-listing shortlist already caps contact).

---

## 8. part 1 - the technical mvp

### m0 - foundations

#### 0.1 repo, tooling, ci, the decision-log hook

- **covers:** goals §5.7, §6. `docs/decisions/README.md`, "the hook".
- **exercises:** `/project-init` for the standard tooling, a monorepo for typescript and python, eslint with the house rules, ruff and mypy or pyright, vitest and pytest, commit hooks, ci, secret and dependency scanning, both design checks and the sha256 check in ci.
- **crossroads:** the monorepo layout and package tooling for two languages. how the hook maps a code change to a crossroads. the ci provider. the python house rules (§10, meeting point 5). where adrs live (§10, meeting point 2).
- **interview, drill, i write:** none. dropped by shalev on 3 december 2026: 0.1 is repo plumbing with nothing for his technical interviews (system design, tech knowledge, deep-dives into his own work), so claude builds all of it and his time goes to the phases that have them.
- **numbers:** ci duration. the hook's own run time per change.
- **involvement gate:** a second hook makes `/story-done` refuse to close a phase until its notes record the explain-back, shalev's drill result, the phase-end review, and the "i write" piece in a commit signed with shalev's own ssh key, which carries a passphrase claude can't use. a third hook blocks every claude edit to the files the phase notes list as the "i write" piece. this way the involvement stages hold even when claude's context is heavy. what no hook can prove (that shalev ran the drill and did the explain-back himself) rests on shalev: a finished stage handed to him by claude is the signal to stop claude.
- **done when:** the involvement gate refuses a phase with a missing stage and names the stage. it refuses an unsigned "i write" commit. the edit block refuses a claude edit to a listed "i write" file. the hook blocks a test change tied to a `proposed` adr and names that adr. it passes the same change once the adr is `accepted`. ci runs both languages' lint, types and tests.

#### 0.2 docker compose, observability, feature flags

- **covers:** goals §5.5, §9. product signals (feature flags).
- **exercises:** docker compose, postgres with postgis, redis, grafana's all-in-one opentelemetry box (adr 0004: the collector runs inside it, not as its own service), feature flags.
- **crossroads:** the observability stack. how feature flags work.
- **interview:** how do you observe a system before it has users?
- **drill:** break the trace path so traces silently vanish (the app's otlp endpoint, or the collector config inside the all-in-one box), then find where they stop.
- **i write:** the feature-flag evaluation: given a flag and a request, on or off.
- **numbers:** cold start time of the whole stack. memory use per service.
- **done when:** `docker compose up` starts everything from zero, with health checks. a sample trace and log reach grafana. a flag flips behaviour without a deploy.

#### 0.3 backend framework, orm, ids

- **covers:** goals §4.
- **exercises:** typescript on node, the chosen framework and orm, migrations, prefixed sortable ids.
- **crossroads:** the backend framework (goals §4 says nestjs, and shalev's default is express). the orm and migration tool. the full dilemma is laid out when this phase starts. ids follow the global rule (prefixed, sortable, from `generateUniqueId`), so they are not a crossroads.
- **interview:** why not microservices?
- **drill:** a migration applied out of order. find it and recover by moving forward only.
- **i write:** the validation middleware and the `{ error }` shape.
- **numbers:** request p95 for a hello-world route through the full middleware stack.
- **done when:** an api boots with validation middleware, the error shape, logging context and a health route, all tested.

#### 0.3b the walking skeleton

added 9 december 2026 (claude's call, no adr, in 0.3's phase-end review): gall's law, a complex system that works grows from a simple one that worked. before 0.4-0.6 build their layers, one request crosses everything that exists, and each later phase swaps a stand-in for the real piece.

- **covers:** goals §5.3, the first thin path through every layer.
- **exercises:** one request from a throwaway html page through the api and postgres to a fake whatsapp sender and back, traced end to end. what it proves is honest but limited: http, postgres and tracing are real and already proven by 0.2 and 0.3; the risky hops (the outbox, the broker, the python worker) are stand-ins, so cross-process surprises still arrive in 0.5 and 0.6. what it buys is a running path that every later phase changes instead of assembling at the end.
- **seams, not shortcuts:** each stand-in sits behind a named port wired at the composition root (a publisher, a whatsapp sender with `send(text)` only), with a fake as its 0.3b implementation, so 0.5 and 0.6 add adapters and change only the wiring. the whatsapp fake is the seed 1.2a extends, never a second one. the one row is a throwaway `ping` table that 0.4 deletes.
- **costs accepted:** about a day of stand-in code; the hardest call is how thin is thin, settled above.
- **crossroads:** none.
- **interview:** how do you sequence a greenfield build, and when does it first run end to end?
- **drill:** break one hop and find it from the trace alone.
- **i write:** none: a light phase (§7b), unless shalev adds one.
- **numbers:** end-to-end latency with stand-ins, labelled a baseline that is not comparable to 0.6; it exists to show what each real hop adds.
- **done when:** one request goes from the page to the fake whatsapp sender and back as one trace in grafana, each stand-in emits its own named span and names the phase that replaces it.
- **size:** 4-6 hours.

#### 0.4 the domain model and data boundaries

- **covers:** bible §20 ([mvp] objects only), the boundaries in §6.
- **exercises:** postgres schema design, row-level security, discriminated unions in the model, optimistic locking with `updatedAt` tokens on every entity a person edits (profile, anchors, household, listing, availability).
- **crossroads:** the schema shape for member, household, listing and their roles. the rls model (how a request carries who you are, and through which roles). how the city is scoped.
- **interview:** data modelling at scale. authorization and isolation.
- **drill:** an rls policy that leaks a sealed review. find the leak.
- **i write:** the rls policies and their test for one boundary: sealed reviews.
- **numbers:** query plans for the household-scoped reads. the cost of rls on those queries.
- **from the canvas fix pass (§1b):** the model has to hold three things the fixed canvas shows. one account can search and host at once (the four-tab bar, qa-003). household roles carry what each may do: the leaver sees the tray and can't decide it (qa-011). a card can be resolved by any household member's pass, before an invite or after one and before a booking, and the resolution records why, so each side hears the honest line (qa-012, qa-034). these shape the schema crossroads above; no new crossroads.
- **done when:** the schema is migrated, 0.3b's throwaway `ping` table is gone, and an rls test proves every boundary in §6, the two added on 14 december included.

#### 0.5 events, the outbox and privacy by design

- **covers:** bible §12.6 (outcomes are review-sourced only), §13 (minimization, consent), §21 (no engagement metrics). direction: every event stored.
- **exercises:** the transactional outbox, an append-only event store, versioned event schemas shared by typescript and python, crypto-shredding.
- **crossroads:** the event schema format and where schemas live. how deletion works when events are permanent. which events exist and which never will.
- **interview:** the dual-write problem. erasure in an event-sourced system.
- **drill:** kill the process between the write and the publish. prove nothing is lost or doubled.
- **i write:** **the outbox:** the entity write and its event in one transaction, and the relay that publishes it.
- **numbers:** outbox lag p95. write overhead per event.
- **done when:** writing an entity records its event in the same transaction, with no extra code in the handler. a deleted member's personal data in old events can no longer be read.

#### 0.6 the broker and the python worker, on the skeleton

- **covers:** goals §5.3. the skeleton's stand-in hops (0.3b) become the real broker and python worker.
- **exercises:** the broker, competing consumers or consumer groups, retries, the dead-letter queue, idempotent consumers, a python worker, end-to-end tracing.
- **crossroads:** **the broker: kafka or rabbitmq**, chosen from kasa's requirements (ordering per viewing, delayed sends, replays when the routing engine changes, mvp volume). the python service's shape (fastapi, the worker runtime).
- **interview:** message bus semantics: delivery guarantees, ordering, replays.
- **drill:** kill a consumer mid-batch.
- **i write:** **the idempotent consumer with retries and the dead-letter queue,** including the consumer that stores dead events, and **the written retry rulebook:** which errors are retried and which never are, exponential backoff with jitter, the attempt cap.
- **retry decision points (added 1 december 2026):** retry delays done by the broker or by the app. how many attempts before the dead-letter queue. retries at one layer only, and which one. requirement: a failed message is retried sensibly and never retried forever.
- **numbers:** end-to-end latency. throughput on a k6 smoke run. redelivery counts.
- **done when:** the skeleton's request (0.3b) goes from its throwaway html page (0.11's frontend replaces it) through the api, postgres and the outbox to the broker, a python worker and the fake whatsapp adapter, and back to the page, as one trace. a poison message lands in the dead-letter table. a permanent error is never retried, and a transient one is retried with backoff and jitter up to the cap.

#### 1.2a whatsapp, sending reliably (runs right after 0.6)

moved here on 1 december 2026, so the notification story exists before interviews start. it needs no screen.

- **requirement:** a viewing reminder or a match-confirmed message is never lost or sent twice, and urgent messages go first.
- **covers:** §17 and screen 28's outbound messages: fresh-reveal pings, the morning digest, viewing reminders, verdict answers, host applicant pings, the host review link, check-ins. whatsapp is the only channel (no email, §7b).
- **from the canvas fix pass (§1b, qa-035):** 28 now draws each ping as a whatsapp frame with its words and a seed date: application approved ("approved. your link is live."), strong applicant, morning digest, fresh reveal, viewing reminder, verdict answered, and pings off. the approved ping joins the list above. this phase builds the sender, not the pings: it stays message-agnostic, and each ping is wired, with its copy from 28, in the phase that raises its trigger (approved 1.1, strong applicant 1.4, fresh reveal and digest 2.4, reminder 3.3, verdict answered 3.4, check-ins 3.5). the priorities set here are tested with 28's kinds: a reminder leaves before a digest.
- **exercises:** a fake whatsapp provider that injects latency, 429s, 5xx errors, timeouts and duplicate acknowledgements. outbound pacing against meta's daily limit on new business-initiated conversations for a new number (and the 80 messages a second ceiling). priorities. the $0 hard send cap. workers scaled as competing consumers.
- **crossroads:** where the pacing counter lives (redis, the database, the broker's own limit). priorities as separate queues or a field on the message. what happens when the daily limit is hit (wait, or drop the digest first). how one person's messages keep their order when several workers run, and how the database behind them is protected. how a send is guaranteed once (an idempotency key per message, a sent-record check, both).
- **interview:** design a notification system (monday.com). rate control for a mailing service (wix). guide questions 4-6, 9-11, 18, 21, 23.
- **drill:** the fake provider acknowledges a send, then times out and the worker retries. find the double send.
- **i write:** **the paced, prioritised sender.**
- **numbers:** duplicate and lost sends per 10k (zero is the target). enqueue-to-send p50 and p95. throughput per worker count (1, 2, 4). backlog drain time. recovery time after killing a worker, postgres, redis and the provider. the machine each test ran on.
- **done when:** a burst built from the §7b scenario's send numbers, by a small burst script written in this phase that reads the scenario's numbers from one shared file (0.7's generator replaces it), drains with zero lost or doubled sends, urgent messages leave before the digest, the daily limit and the send cap hold, and each kill test recovers on its own.
- **size:** 10-14 hours. an interview pack phase (§7b).

#### 0.10 the llm foundation and the allergy check (runs right after 1.2a)

moved here on 6 december 2026: llm work is the target role and the most-asked skill in goals §3, and the check needs nothing built after 1.2a. its labelled answers are written in this phase; 0.7's cast reuses them.


- **covers:** goals §5.4. bible §7 and §13 for the allergy check: what a finder types about allergies, and what may be kept. since the canvas fix pass the link intake asks it first (1.4, qa-007: daniel's "something else" answer, "latex", checked and kept), then finder onboarding (2.1). the labelled set includes link-intake answers as well as onboarding ones; the interface doesn't change.
- **exercises:** a swappable provider (gemini free tier, ollama locally), structured outputs validated with pydantic, an eval harness in ci, tracing of tokens, latency and cost, prompt-injection tests. two redis jobs: a limiter that keeps outbound calls under the provider's free-tier quota, and a cache of llm results keyed by a hash of the input, so the same text never costs twice.
- **crossroads:** the provider abstraction and the first model. how the outbound limiter shares one quota across workers. how the eval set is built. what the allergy classifier may store (allergies are health data, contradiction 5).
- **interview:** llms in production: evals, cost, failure. llm classification with untrusted input.
- **drill:** the llm returns malformed output, then times out. the check says it couldn't decide, never a made-up answer.
- **i write:** **the pydantic-validated llm allergy check,** malformed output and timeouts included.
- **numbers:** allergy-check eval accuracy. cost per check. p95.
- **done when:** the check classifies a labelled set of typed allergy answers (hebrew and english, written in this phase) in ci, every call is traced with its cost, and malformed or late output is refused loudly.

#### 0.7 the synthetic cast

- **covers:** `docs/product/seed-story.md`, the one sample story, which is now the build's fixture data (qa-038, decision 5): the canvas cast (dana, noam, tomer, rotem, daniel, lena, shira, yuval at old north, noa, ido, tamar, camille, the founder), the seven listings, every dated history and the screen-state index (§8 of the story). `docs/product/mvp-journey-map.md` maps its older names onto this cast. goals §2 (no real users).
- **from the canvas fix pass (§1b):** the fixtures follow the seed story's rules: today is tue 1 dec 2026, 08:00, set on the fake clock, never the real one. every date has its weekday. one viewing per slot. a pass, a strike and a card state never disagree across screens. phone numbers are 050-000-00xx placeholders only (41's canvas numbers look real; the fixtures don't copy them). states the story marks "alternate" are seeded as named scenarios, outside the main timeline. the story's walking times are estimates that 0.9's routing replaces, so no test asserts them as truth. the story holds more neighbourhoods than launch (seed §9 item 5): the fixtures can, the fact base can't, which is why kerem has no vibe line.
- **exercises:** python data generation, realistic hebrew and english fake people, seed scripts by scenario.
- **crossroads:** none expected. a small call goes in a commit message.
- **interview:** how do you test realistically without users?
- **drill:** a seed that isn't repeatable. find the hidden randomness.
- **i write:** the seeded, repeatable generator core.
- **numbers:** time to seed 1,000 members and 200 listings.
- **done when:** one command seeds the seed story: its cast, listings and histories, landing every card, slot, strike and thread in the state its tables give for tue 1 dec, 08:00, and a test checks that against the story's tables (dana's shortlist §3.3, calendar §3.6, strikes §3.7, the florentin applicants §4.2). a second command generates load-test volume from the "kasa at full size in tel aviv" scenario (§7b), with the scenario's numbers and sources written down. both are development-only and can't run against anything else. 1.2a's burst script is deleted, 1.2a's drain test is re-run on the generator, and the difference from 1.2a's numbers is recorded.

#### 0.8 geo ingestion

- **covers:** §9.2 tier 1, §13 (the protected space), §14 (hebrew and english geocoding), §15.
- **exercises:** python with shapely, geopandas and pyproj. postgis geometry and geography, gist indexes, geojson at the api edge.
- **crossroads:** the geocoder. data sources: the municipal shelter map, transit stops, supermarkets, neighbourhood polygons. h3 or geohash, if it has a job.
- **interview:** proximity search.
- **drill:** drop the gist index and find the slow query.
- **i write:** **one python geo ingestion: the municipal shelter map,** from source to postgis, re-runnable.
- **numbers:** nearest-shelter query time with and without the index, under explain analyze.
- **done when:** every source loads repeatably, and re-ingesting a changed source updates only what changed.

#### 0.9 routing and derived distances

- **covers:** §9.2 (real routing, walking, door to door), §8.3, §3 (a generous number is a lie).
- **exercises:** a self-hosted routing engine, a distance worker on the broker, a redis cache-aside with invalidation and stampede protection.
- **crossroads:** **the routing engine.** what a cache key is (place or bucket). what "can't be computed" means.
- **interview:** caching. fan-out work.
- **drill:** the routing engine goes down. no distance may appear rather than a wrong one.
- **i write:** **cache-aside with stampede protection** for routes.
- **added 1 december 2026:** what happens when redis is down (load on the routing engine and postgres, fail open or closed). route p95 and database load with and without the cache, as a comparison (§7b). stale reads after an anchor change.
- **numbers:** route p95. cache hit rate. time to compute one listing's full set.
- **from the canvas fix pass (§1b):** the seed story's walks (§2.2) are rounded estimates, and florentin's 14 minutes to the beach is kept by instruction where the real walk is about 17. the engine's numbers win; the tests compare them with independently checked routes, not with the seed's table. a far anchor (tel aviv university is 1h 35 on foot from florentin, seed §9 item 4) gets its true walking time only, as §9.2 says (§1b, question 9). an approximate transit time for walks over 20 minutes comes later, not in the mvp.
- **done when:** a seeded listing's address (0.7) produces exact walking times to shelter, rail, bus and supermarket. an anchor change recomputes only what it affects.

#### 0.11 the frontend foundation

- **covers:** `docs/design/` (tokens, system laws, the capitalised components), bible §4.3, §14, working state §4.11.
- **exercises:** react with typescript, tokens from `tokens.json`, the layout primitives, the design components, hebrew and english with full rtl, both design checks as lint.
- **crossroads:** how copy is stored per language (written per language, never translated). the frontend build tool.
- **interview:** building rtl and i18n so they don't break later.
- **drill:** break the rtl mirroring in one component, then find it.
- **i write:** the layout primitives' rtl mirroring.
- **numbers:** bundle size. largest contentful paint at 390 on a throttled phone profile.
- **from the canvas fix pass (§1b):** the new export replaces `docs/design/canvas/`. it adds five components and a showcase of the tab bar's variants, and gives fourteen others new states or props (a few more change sample data only). this phase builds them all, with no screen yet:
  - new: `ReportEntry` (the quiet "something wrong here?", line and header variants, 44 px tall, opens the existing `ReportSheet`, qa-001), `WalkthroughPlayer` (playing and paused, the rooms as tappable chips, qa-026), `ViewingsLine` (the tappable row that opens the calendar, qa-005), `ClosedThreadBar` (replaces the message input in a closed thread, qa-034), `InlineNotice` (a one-line waiting or settled strip), and the four-tab `TabBar` variant `finder + hosting` (home · chats · profile · hosting, qa-003; `TabBarVariants` is a showcase only).
  - extended: `HostCandidateCard` (`resolvedLine`), `VerdictCard` (`viewed`, `decide`, "went another way"), `ShortlistCard` and `StateChip` ("they said yes", "resolved"), `InlineScheduling` (seed slots, `gone`, empty slots, the booked line as a button), `CallBar` (ringing), `ViewingRow` (cancelled, `wide`), `LinkCard` (paused, empty count hidden), `ReviewSheet` (`role="host"` ends on "done"), `HouseholdCard` (`title`, `addressLine`), `RevealCard` (`verified`), `ChatListRow` (`closed`), `NoticeCard` (empty facts hidden), `TextField` (skip at least 44 × 44, qa-021).
  - the canvas passes a person's name as `person`, never `name` (a clash in the canvas runtime). the react props follow the house rules, not this quirk.
  - three components (`WhatsappFrame`, `FriendLineCard`, `NoticeCard`) keep a bracketed default ("[the ping]"). every canvas screen overrides it, so the build copies the screens and no code fixes it. the test below only guards that no screen ever shows one.
- **done when:** every design component renders at 390, 768 and 1280, light and dark, hebrew and english, with the checks green and the visual review passed. a test fails any component rendered with a bracketed default. §4.11's two fixes are applied: real data instead of the fixed dana and florentin, and the real device's status bar instead of 9:41. 0.3b's trace test is re-run through the real frontend, and the throwaway page is deleted.

**m0 demo:** the walking skeleton's trace in grafana, every hop named. the seeded vitruv listing's walking times, computed with no screen, and the allergy check's eval run in ci.

### m1 - the host side

#### 1.1 entry and sign-in

- **covers:** §5, §5.1, §13. screens 1, 2, 2b, 4, 10.
- **exercises:** phone verification behind a fake sender, phone codes and sessions held in redis with expiry, invite codes, the vouch graph, the redis token-bucket rate limiter.
- **crossroads:** the sign-in and session model (phone codes for members, the founder's sign-in). whether the rate limiter fails open or closed when redis is down. how the vouch graph is stored.
- **interview:** design a rate limiter. sessions done right.
- **drill:** take redis down during a phone-code burst.
- **i write:** **the token-bucket rate limiter** in redis, including the fail-open or fail-closed path.
- **numbers:** limiter overhead p95. codes blocked in an abuse run.
- **from the canvas fix pass (§1b):** 1 gains the vouch path after "someone can vouch for me": name a member, waiting for them to confirm, approved straight to acceptance (qa-017). 1 gains "that code didn't work. new one's on its way." (qa-037). 4 gains all used, more given and an invitee joined, whose vouch then shows as yours (qa-037). member-since and the voucher come from the seed (qa-018, qa-019). the approval sends 28's approved ping through 1.2a's sender (qa-035). 4's share text says "it's how i'm finding my place" until match-confirmed and "it's how i found my place" after it; the switch is tested in 3.5, where match-confirmed exists.
- **big circle (proposed 9 december 2026):** this phase opens the milestone's demo as a red end-to-end test, noam and rotem's lanes up to sorting link applicants (1.4's done-when), steps as stubs. it lives in its own `e2e-demo` suite, outside the commit gate and ci's required checks, and runs each phase as a report; unbuilt steps are marked pending by name, never skipped. each later phase of the milestone turns its steps green, and the phase notes name the next red step. this phase's done-when includes: the demo test exists and fails at its first unbuilt step.
- **done when:** all three entry paths work (code, vouch, plain application), pending and decline included, and acceptance lands "you're in" once. the vouch path reaches acceptance only after the named member confirms. a failed phone code shows its line and a new code is sent, inside the rate limiter.

#### 1.2b whatsapp, receiving replies and statuses

the sending half moved to 1.2a on 1 december 2026.

- **requirement:** a reply or a status from whatsapp is handled once and ends in the right final state, even when it arrives twice or out of order.
- **covers:** §17, §22.10. screen 28. the five opt-in capture points. 28's "pings off" state (qa-035) is what a member sees when opt-in is off.
- **exercises:** the whatsapp cloud api, webhook signature checks, answering 200 fast and processing afterwards (meta retries anything else for up to 7 days), deduplication (messages by id, statuses by id plus status), delivery statuses that arrive out of order (a "read" with no "delivered" before it), inbound replies. 1.2a's fake provider now also sends duplicate and out-of-order webhooks, at about 3x the send volume.
- **crossroads:** **the whatsapp number setup.** how inbound replies are routed (check-in replies, "reply here" appeals). how delivery status is stored: a forward-only state machine, an event log, or last-write-wins. where the dedupe record lives and for how long.
- **interview:** reliable webhooks. idempotency. guide questions 9, 16, 19, 21.
- **drill:** fail the webhooks, then replay a burst of duplicates and out-of-order statuses.
- **i write:** the webhook signature check, the dedupe, and **the forward-only status tracker** (or whichever model the adr picks).
- **numbers:** webhook acknowledgement p95. duplicates absorbed. out-of-order statuses that ended in the right state (all is the target). sends against the cap.
- **done when:** a real message reaches the test number and its delivery status comes back. opt-in is recorded at each capture point. a duplicate or late status never moves a message backwards.
- **size:** the original phase plus about 4 hours. an interview pack phase (§7b).

#### 1.3 the conversation engine and host onboarding

- **covers:** §9.1, §10.1. screens 6, 6b, 6c, 43, and 10's stayer version.
- **exercises:** a conversation engine defined as data (shared later by finder onboarding and the link intake), the household card, stayer links.
- **crossroads:** the conversation engine's design: how scripts, branches and saved answers are stored.
- **interview:** state machines for long, resumable flows.
- **drill:** crash mid-conversation. resume exactly where the person was.
- **i write:** the conversation engine's step interpreter, including resume from a saved answer.
- **numbers:** completion per act (bible §7), from events.
- **from the canvas fix pass (§1b):**
  - the leaver's order (qa-049, as the seed story has it): the fork, who's staying, when he's out, act 1, act 2, act 3 with the last-fill tap, the dealbreaker set, then sending the stayers their links. 6b gains "no stayers left": a roommate listing needs someone staying, said plainly (qa-037).
  - the dealbreaker set (45 step 3: pets, stairs, kitchen allergens, the protected space, the landlord's ask, with "i'll ask the landlord" allowed) is built here, ahead of the rest of the wizard, because the host link goes live on it (qa-047). 1.5 builds the other four steps.
  - 6c gains the language chain (the gate "a roommate whose hebrew is still ulpan-level:", then languages spoken well), the background opt-ins (army, where you studied, hometown, each skippable, with the why-line), and "not quite" on the household read with its one-line correction, "then fix me. one line." (qa-006). 6c's expired link (tomer) is a real state.
  - the link sorts on habits once the first stayer is done, not once every stayer joins (seed decision, bible §9.4): 43 and 48b say "tomer hasn't joined yet. i'm sorting on rotem's answers until he does."
- **done when:** noam's fork (the journey map's yuval), his acts 1-3, the last-fill tap and the dealbreaker set work, in the order above. rotem (the journey map's maya) joins by her link and answers her own taps, the language chain and the background included. the household read confirms, and "not quite" saves a correction. an expired stayer link says so, and a fresh one works.

#### 1.4 the host link, the intake and the host match screen

- **covers:** §9.4, §9.1's consent gate and preference prompt. screens 48b, 48c, 49, 49b, 50. the strong-applicant ping. 49b, the host preference prompt, asks the host once when one restriction blocks 3 strong applicants in 7 days (§9.1, §20), never on gender, kosher, step-free access, allergens or the protected space (§13); placed 6 december 2026.
- **exercises:** the python matcher's first version (deterministic: dealbreakers, then habits), the typescript-python boundary, the scout-report slice. a redis cache in front of the public link page, because one post in a big group can send hundreds of clicks in an hour, and k6 replays that burst.
- **from the canvas fix pass (§1b):**
  - **the link goes live before the listing is finished** (qa-047, qa-002). it goes live after acts 1-3, the dealbreaker set (1.3) and approval (1.1), with the landlord's ask still allowed to be pending. the wizard and the video come later (1.5). 48b "not live yet" has no tab bar; the host tab bar (hosting · chats · profile) appears the moment the link goes live, and a test checks both sides of that moment.
  - **the host profile** (26's host version: the household, the host link, invites, settings; no finder sections) is built here with the tab bar, so the profile tab is never dead (qa-004). before 3.1 the chats tab shows the chat list's frame with only the pinned kasa chat (31), so it is never dead either (§1b, question 1). both are built in 1.4c, with 51's shell and its quiet row behind the hosting tab.
  - **the intake collects the dealbreakers it sorts on** (qa-007). between the habit taps and phone verification, 48c asks severe allergies (the taps, and "something else" opening one line, checked by 0.10's allergy check), the language chain, the move-in date and the guarantee answer ("an israeli guarantor for the lease:" i have one / i don't, with the pending-partner tag). the matcher's dealbreakers use every one, and 49's card shows what was asked ("severe latex allergy · ok at yours?", "he can move in a week after the room's free"), never a fact nobody asked for. 48c also gains "passed" (the pre-viewing pass line) and the one offer to finish onboarding for other flats (qa-037).
  - **a stayer's pass before any invite resolves the card for the whole household** (qa-012, decision 2). no invite button shows, and the applicant hears the pass line: "rotem passed on ido, so i've let them know." a stayer's pass after an invite and before anything is booked ends the invite: "rotem passed on tamar, so i've let her know. nothing was booked yet." (qa-014). the seed names ido and tamar, never daniel, who is invited.
  - **the host's pass keeps its undo toast, and the applicant hears the pass only after the toast is gone** (qa-016, decision 3). 50 shows "passed · wait, bring it back." an undo inside the window leaves no trace the applicant can see: no line, no ping, no state change on their side. this is the crossroads added below.
  - **49's consent-gate footnote uses the pre-viewing line:** "a pass is quiet - she hears \"the florentin household went another way on this one. happens to everyone.\"" (qa-015). the after-viewing line is never used before a viewing.
  - the strong-applicant ping is 28's frame: "a strong one just applied for your room." (qa-035).
  - 48b gains "sorting on habits too" (1.3's rule) and later "paused" (3.5).
- **crossroads:** how the matcher's first version scores. how typescript and python talk for ranking (a request or events). how the link page cache is invalidated when the household changes. **added by the fix pass:** how a pass waits out the undo window: held until the toast closes, or committed at once with the applicant's notice delayed until the window ends. it must hold when the undo and the window's end race, and when the process dies inside the window. this is the first delayed effect in kasa, ahead of 3.3's timer crossroads; whichever this adr picks, 3.3's adr starts from it (principle 4: this is its last responsible moment). the finder's own undo (14b, 2.4) follows the same rule, so 2.4 reuses this adr's mechanism (§1b, question 3).
- **the cache is a measurement story (added 1 december 2026).** requirement: a facebook post's click burst never slows the page or shows old household details. measure the page under the burst without a cache first. "don't cache" is an allowed answer. if it's cached: p95 and database load with and without it, hit rate, stale reads while the household is edited, stampede on expiry, behaviour when redis is down.
- **interview:** ranking design.
- **drill:** an applicant sorted above a dealbreaker clash. find why.
- **i write:** the matcher's first scoring function: dealbreakers, then habits.
- **numbers:** sort latency per applicant. newcomer share per host (a bible measure).
- **size and split (proposed 9 december 2026, extended 14 december):** about 20-25 hours before the fix pass, over §0's one-week line; the pass adds four intake states, the host tab bar and profile, the stayer's two pass states and the undo window. split before work starts: **1.4a** the thinnest slice: the host link going live before the listing, the public link page with no cache, the intake with every dealbreaker, and the matcher's first version (the i write and the drill); it owns the done-when below and turns the m1 demo green. **1.4b** the same page under a click burst: the cache measurement and k6, done when its numbers are recorded and the cache decision is written. **1.4c** (added 14 december, confirmed 16 december) the host's sorting actions: invite, the host's pass with its undo window (the new crossroads), the stayer's pass before and after an invite, the host tab bar and profile, the chat list's frame with only the pinned kasa chat, and 51's shell with the quiet row; done when the tests below for qa-002, qa-004, qa-012, qa-014 and qa-016 pass. sizes are re-estimated at `/story-start`.
- **done when:** the m1 host-half demo: noam and rotem's lanes up to sorting link applicants, as an end-to-end test, with the link live before the listing is finished. plus: every fact on 49's card traces to an intake answer (daniel's allergy and move-in date included), and every dealbreaker the intake asked is applied by the matcher. a stayer's pass before an invite leaves no invite button for anyone in the household. an applicant sees nothing of a host's pass until the undo window closes, and nothing at all if it was undone (tests with the fake clock, the race at the window's end included).

#### 1.5 the listing wizard and media

- **covers:** §9.2, §8.3, §5.3 (one apartment per account: a second listing is refused, the anti-realtor ceiling, placed 6 december 2026). screens 45, 47, and 46's states.
- **from the canvas fix pass (§1b):** 45 step 3 (the dealbreakers) now lands in 1.3, before the link goes live (qa-047); this phase builds steps 1, 2, 4 and 5 around it. step 5's published slots (florentin: mon · 19:00, tue · 19:30, wed · 19:00) are the only times a finder is ever offered (qa-009, used in 3.2). 46's new states land with the room checks in 1.6. 48 gains "nobody yet", said as a fact (qa-037). between link live and the finished walkthrough, the host dashboard shows one quiet row: "your listing isn't in kasa's matching yet. finish the walkthrough to add it." (51 "link live, listing unfinished", no tray). 51's shell and that row are built in 1.4c; this phase's wizard is what the row points to, and 3.4 fills the dashboard in (§1b, question 1).
- **exercises:** in-browser recording, resumable uploads to s3 (the aws emulator locally), a video processing worker, stripping location data (exif) from photos so a photo never reveals where the home is (§13, added 1 december 2026).
- **crossroads:** the upload design (pre-signed urls, resumable). how video is processed and stored.
- **interview:** design large-file uploads.
- **drill:** cut an upload at 80%.
- **i write:** the resumable upload's chunk and resume logic.
- **numbers:** upload throughput. time from upload to processed.
- **size and split (proposed 9 december 2026):** about 20 hours, over §0's one-week line. split before work starts: **1.5a** the five wizard steps and the one-apartment ceiling; **1.5b** media: recording, resumable uploads (the i write and the drill), the video worker, exif stripping.
- **done when:** all five wizard steps work (step 3 from 1.3), "i'll ask the landlord" holds the listing, the dashboard's quiet row shows until the walkthrough is done, a published address gets its distances through 0.9's worker, and a finished listing enters matching (48).

#### 1.6 the room checks

- **covers:** §9.2 tier 2 and screen 46, §8.3 (photos validated at upload). §13's listing-address verification (the concierge visit or a document) and §9.2's "kasa verified · we've been here" badge, earned by a checklist visit; both placed 6 december 2026.
- **from the canvas fix pass (§1b):** a declared room is checked against the video only after the recorder has run, never at "go live" before it (qa-048). 46 gains "refilmed": the host films the missing room, the check passes, and the claim is back on the listing (qa-037). the "kasa verified" badge shows only on a listing that earned it (on the seed's tue 1 dec, florentin only; `RevealCard`'s `verified`), and a `ShortlistCard` hero never shows it for an unverified listing.
- **exercises:** vision models on 0.10's provider layer, frame sampling from video, room-type evals in 0.10's harness.
- **crossroads:** the vision model. how video frames are sampled per room. what the founder spot-checks.
- **interview:** multimodal llms in production.
- **drill:** force llm timeouts. the host sees an honest wait, never a fake pass.
- **i write:** the frame sampler: which frames of a video stand for each room.
- **numbers:** cost per check. p95. eval accuracy per room type.
- **done when:** a photo of the wrong room is named at upload. a balcony missing from the video gives 46's private line, and a refilm that shows it restores the claim. every call is traced with its cost. a listing's address is verified, by a founder visit or a document, before it reveals to anyone, and a checklist visit earns the badge.

**m1 demo:** noam and rotem's lanes, with the vitruv link live from wed 18 nov, before the listing, and the listing live from mon 23 nov with its facts computed (the seed story's dates).

### m2 - the finder side

#### 2.1 finder onboarding

- **covers:** §7, §6.2, §8.7, §13, §15 (neighbourhoods open only past a supply threshold; a closed one says so as a fact, "not open in jaffa yet - i'll tell you the day it is"; placed 6 december 2026). screens 5, 8, 8c.
- **from the canvas fix pass (§1b):**
  - act 4 gains six questions, each with "why do you ask?" and its why-line (qa-020): kosher, step-free access, roommate gender, "living with fellow olim:" on the oleh path, and army and hometown as opt-ins next to "where did you study?". army is never asked of an oleh (bible §6.2; the seed asks it on daniel's path only). the home-spec shows a gender line only after the gender answer, so "women only" never appears unasked. every answer asked here is one 59's consent review can list.
  - "connection lost": answers are saved per tap, and the conversation resumes where it stopped, said by an `InlineNotice` ("back. we were on allergies.") (qa-037). this is the same resume 1.3's drill proves.
  - **the link applicant's version** (qa-008): the answers given through the link are kept and skipped, acts 1 and 2 still run, army, university and hometown are offered, and the end leads to the chat with that household, not the door. the chat itself opens in 3.1; until then the end is the m3 demo's named pending step.
  - 8c gains "dates changed": the start date recomputed from the profile (qa-037).
  - skip is at least 44 × 44 px (qa-021, 0.11's `TextField`).
- **exercises:** the conversation engine for the five acts, 0.10's allergy check wired into its act, free text turned into structured answers, retrieval that picks a fact-base line.
- **crossroads:** how the fact base is stored and versioned. how a "not quite" correction becomes a preference change.
- **interview:** llm classification with untrusted input.
- **drill:** the llm returns malformed output mid-conversation.
- **i write:** turning a "not quite" correction into a preference change.
- **numbers:** completion per act. allergy-check accuracy on whole conversations.
- **big circle (proposed 9 december 2026):** this phase opens the milestone's demo as a red end-to-end test, lena's lane from the invite to tapping interested on vitruv, steps as stubs. it lives in its own `e2e-demo` suite, outside the commit gate and ci's required checks, and runs each phase as a report; unbuilt steps are marked pending by name, never skipped. each later phase of the milestone turns its steps green, and the phase notes name the next red step. this phase's done-when includes: the demo test exists and fails at its first unbuilt step.
- **done when:** lena's lane from the invite to the parking line, in english and hebrew. a finder who picks a closed neighbourhood hears it is closed, and is told the day it opens. dana's act 4 asks all six new questions and never asks her army; daniel's link-applicant run never re-asks an intake answer.

#### 2.2 matching rag, part 1: ingestion and retrieval

- **covers:** §8.1 (the invisible queue), §8.7, §9.4.
- **exercises:** embeddings, pgvector with hnsw, hybrid search with postgres full text, scope and dealbreaker filters, a postgis filter on anchors, re-ingestion through the broker.
- **crossroads:** the embedding model and its size. what text is embedded and what never is (sensitive fields). how the result lists are fused. re-embedding without downtime.
- **interview:** vector and hybrid search.
- **drill:** stale embeddings after a profile edit.
- **i write:** the hybrid search query and its result fusion.
- **numbers:** recall@k. query p95 with and without hnsw.
- **done when:** a profile change re-embeds through the broker, and retrieval returns only candidates that pass every hard filter.

#### 2.3 matching rag, part 2: re-rank, reasons, evals

- **covers:** §8.4 (why it fits, worth knowing), §8.7, §13.
- **exercises:** an llm re-ranker with a token budget, reason codes mapped to curated lines, a golden set, mrr, faithfulness (every reason traced to a source field), an llm judge, a counterfactual fairness eval, a redis cache, latency and cost per query.
- **crossroads:** the re-ranker's design. what happens when the llm is down (the matcher's first version is real, not fake, data, and the switch to it is explicit and logged).
- **interview:** agent and llm design. evaluating ranking.
- **drill:** a listing description carrying a prompt injection.
- **i write:** the faithfulness check: every reason traced to a source field.
- **numbers:** mrr against the first version. cost per ranking. p95.
- **size and split (proposed 9 december 2026):** about 20-25 hours, over §0's one-week line. split before work starts: **2.3a** the golden set and an mrr baseline against the first version first (red), then the re-ranker, reason codes and the faithfulness check (the i write) until it beats the baseline; it owns "beats the first version on the golden set". **2.3b** the llm judge, the fairness eval in ci and cost per query; it owns "the fairness eval holds in ci".
- **done when:** the rag beats the first version on the golden set, and the fairness eval holds in ci.

#### 2.4 the reveal and the first session

- **covers:** §8.1. screens 14, 14b, 17, 19. the fresh-reveal ping and the morning digest, each with 28's words ("something just came in that fits. have a look." · "2 new since last night, one's interesting.", qa-035).
- **from the canvas fix pass (§1b):** the reveal shows "kasa verified" only on a verified listing (1.6). the first session ends with two cards on the shortlist, so the swap prompt can't open there (qa-042's rule, carried by the seed story). the household hears the finder's pass only after 14b's toast is gone, like the host's (qa-016), reusing 1.4's undo mechanism (§1b, question 3).
- **exercises:** a queue that fills when supply arrives, sequencing, the undo.
- **crossroads:** the queue model: a redis sorted set per member, rebuilt from postgres as the source of truth, or computed when read.
- **interview:** designing a feed that is deliberately not a feed.
- **drill:** a redelivered event reveals the same card twice.
- **i write:** the queue fill when a new listing arrives.
- **numbers:** time from a listing publishing to its first reveal.
- **done when:** the first sessions play out exactly as the seed story tells them: dana's on sun 8 nov (three reveals, two interested, the cadence line) and lena's on sun 29 nov (abroad, florentin first).

#### 2.5 the shortlist, the swap, the passed list, the cluster ask

- **covers:** §8.1. screens 15b, 16, 18, 26b.
- **from the canvas fix pass (§1b):**
  - the swap prompt offers only unlocked cards (interested, considering, matched); a viewing-scheduled card is never offered (qa-023). it opens only at four cards (qa-042), and also when a restore from the passed list arrives at a full list (qa-037).
  - the passed list never holds a card that's on the shortlist; a restore goes to the shortlist; a filled listing can't be restored and says "this one's filled." (qa-027).
  - a household pass before a viewing resolves the card, dims it and frees the slot, with the pre-viewing line: "the kerem household went another way on this one. happens to everyone. your slot's open again and i'm still looking." (qa-034). the resolution comes from 1.4's pass, after its undo window.
  - a swap-out is a pass the household hears: "they went another way - nothing wrong with the room." (qa-034).
  - a missed or disputed viewing returns the card to matched, never to a new reveal (qa-024); the transition is built here and fired by 3.3.
- **exercises:** the card lifecycle as a state machine, the cap under concurrency, 7-day restores.
- **crossroads:** how the lifecycle and its locks are stored.
- **interview:** keeping invariants correct under concurrency.
- **drill:** two taps race for the last slot.
- **i write:** the card lifecycle state machine and the cap under concurrency.
- **numbers:** invariant violations under a k6 race run (zero is the target).
- **done when:** every rule in spec §3.2 holds under test, and dana's tue 1 dec and wed 2 dec swaps play out as the seed story has them (kerem in, lev hair and noga offered; abarbanel's restore, lev hair and kerem offered).

#### 2.6 listing detail, the scout report, profile, anchors

- **covers:** §8.2-§8.4. screens 22, 23, 24, 25, 26. street view is dropped.
- **from the canvas fix pass (§1b):**
  - **no house number before booking** (qa-025, a blocker). 23's household section reads "florentin · vitruv st · 2nd floor · 3br" until a viewing is booked. the house number is a slice field that the "address appears only at booking" boundary (§6) withholds.
  - "play the walkthrough" opens `WalkthroughPlayer` on the listing's video from 1.5 (qa-026).
  - the quiet report entry under 23's household, on the listing and at the end of 25 (qa-001). it ships behind a feature flag (0.2) until 4.1 builds the sheet, so no member sees an entry that does nothing.
  - 25 gains "no background in common": no callback line and no filler (qa-037). 25's "the full picture" expander is drawn on the canvas first (its open state: the profile facts not already shown, §8.4) and re-exported before 2.6 starts; the code never invents it (§1b, question 5).
  - 26 gains "not quite" under the read, with "then fix me. one line." (qa-028), member-since from the seed (qa-018), and the finder-who-also-hosts version with the four-tab bar; "start hosting" keeps the finder's tabs and adds hosting once the link is live (qa-003). the seed story has nobody who does both, so that version is a named fixture scenario, not a timeline state.
  - no household profile or card shows the leaver as a roommate: households show only who stays. in the shared chat the leaver appears as themselves (the §6 boundary, bible §9.1, §1b question 13).
- **exercises:** per-viewer slices, derived distances on screen, recomputing when an anchor changes.
- **crossroads:** how a slice is computed per viewer.
- **interview:** privacy by design at the api layer.
- **drill:** a slice leaks a stayer who hasn't joined yet.
- **i write:** the per-viewer slice function.
- **numbers:** listing detail p95.
- **done when:** the m2 demo: lena's lane up to interested on vitruv, as an end-to-end test. slice tests prove no finder sees vitruv's house number before a booking, and no finder sees noam at all.

### m3 - courtship to handoff

#### 3.1 mutual match and real-time chat

- **covers:** §11.1. panels p1 and p2. screens 31, 32, 34.
- **from the canvas fix pass (§1b):**
  - 34 says **"it's mutual."** on both sides (hebrew "זה הדדי."), never "you're both in." (seed decision, bible v3.2 §5 rule 4). a copy test checks "you're in" appears only on 10, 6c's stayer acceptance and 37's "you're in their tray now" (qa-032).
  - the hosting account's chat list: each finder's thread grouped under the listing ("florentin · vitruv st"), with the friend pinned, on the host tab bar (qa-004). every household member sees the household's threads and can reach the in-chat call (§10.1).
  - the report entry in every thread header (qa-001), behind 2.6's flag until 4.1.
  - **the link applicant's chat opens the moment he finishes onboarding** (qa-008, 32 "link applicant opens"), closing 2.1's pending step. 49's "invited. daniel's finishing their profile. the chat opens the second they're done." becomes true here.
  - a thread whose card resolves on a pass becomes read-only with `ClosedThreadBar` and the honest line, and stays for reference (31 closed, 32 after a pass, qa-034). the noga thread closes this way after dana's swap.
  - the florentin row shows tomer's face, a stayer's, never noam's (qa-056).
- **exercises:** websockets, fan-out to the whole household, redis pub/sub across nodes, a redis registry of who is connected to which node.
- **crossroads:** the real-time transport and the fan-out design.
- **interview:** design a chat system.
- **drill:** kill a websocket node mid-conversation.
- **i write:** the household fan-out over redis pub/sub.
- **numbers:** message delivery p95. concurrent connections under k6.
- **big circle (proposed 9 december 2026):** this phase opens the milestone's demo as a red end-to-end test, all three lanes, a to z, steps as stubs. it lives in its own `e2e-demo` suite, outside the commit gate and ci's required checks, and runs each phase as a report; unbuilt steps are marked pending by name, never skipped. each later phase of the milestone turns its steps green, and the phase notes name the next red step. this phase's done-when includes: the demo test exists and fails at its first unbuilt step.
- **done when:** chat opens at mutual match for everyone in the household, and a typed phone number sends like any other text. daniel's chat opens when his onboarding ends. a resolved card's thread takes no new message, from either side, and a test proves it at the api, not only in the ui.

#### 3.2 booking viewings

- **covers:** §11.1. panel p3. screens 33, 33b.
- **from the canvas fix pass (§1b):**
  - **the calendar's three ways in** (qa-005, decision 4): a "your viewings" `ViewingsLine` at the top of the shortlist (18), shown only while a viewing is booked; the booked line in the chat thread (32); and the host dashboard's viewings line (51), which arrives with 51 in 3.4. a test checks 18's line disappears when nothing is booked.
  - **the slots offered are the ones the host published** (qa-009): the next four of 45 step 5's weekly times from the moment the finder looks, today excluded, minus any already booked (seed §2.5).
  - **"slot gone"** (qa-030): the loser of a slot race sees the slot struck and "someone just took that one. the others are still free." this is the user-facing side of the drill's 50 taps.
  - **"no slots published"** (qa-037): the friend says so, and the chat is the way to agree a time (old north). the host saves the agreed time as a booking, through the same exclusion constraint as a slot booking (§1b, question 2). both exclusion constraints (the slot's and the finder's own, question 4) count active bookings only, never cancelled or struck ones. the host's save can be refused because the finder has another viewing then; that refusal needs its own canvas state, drawn and re-exported before 3.2 (question 10), and the race test covers the host's path too.
  - 33b's host side gains "scout visit" ("a kasa scout is coming thu 10, 18:00 for lena, who's still abroad...") and "in person" ("dana's coming wed 2, 19:00. everyone in the flat can see it.") beside live video (qa-029, qa-037). the household always sees which type it agreed to.
  - a stayer's pass ends an invite only before a booking (1.4's rule, qa-014); a test runs it against a real booking.
- **exercises:** postgres isolation levels and exclusion constraints on time ranges, the address reveal, scout visits booked by the team.
- **crossroads:** concurrency control for slots.
- **interview:** design a booking system.
- **drill:** 50 concurrent taps on one slot.
- **i write:** the slot booking: the exclusion constraint and its transaction.
- **numbers:** conflicts resolved. booking p95.
- **done when:** no double booking under the race test (n concurrent taps on one slot, exactly one wins), a double tap or a retried request books once (added 1 december 2026), and the address and the call unlock at booking. the race's loser sees "slot gone" with the other slots still offered. lena's two viewings (florentin live video mon 7 dec, old north scout visit thu 10 dec) sit in her calendar without overlap (qa-031), and the database refuses a finder's own overlap with a second exclusion constraint, proven by its own race test (§1b, question 4).

#### 3.3 the viewing lifecycle and strikes

- **covers:** §11.2, §11.4, §12.3. panel p4. screens 35, 36.
- **from the canvas fix pass (§1b):** 33 gains "cancelled" (qa-037). a late cancel by the finder is a strike, as a no-show is; a dispute is not (seed §3.7, qa-036). a missed or disputed viewing returns the card to matched (2.5's transition, qa-024). the viewing reminder is 28's ping: "florentin, today 19:00. address is in the app." on the seed's wed 2 dec (qa-035). 30b's notice names only past dates and real strikes (qa-036); its states are built in 4.1.
- **exercises:** timers on the broker (reminders, the confirmation prompt), two-sided state, strike attribution.
- **crossroads:** the timer mechanism (the broker's delayed delivery or a database scheduler). this sets up p1's comparison with temporal. since the fix pass, 1.4's undo-window adr is kasa's first delayed effect; this adr starts from it and either reuses it or says why timers need something else.
- **interview:** workflows and timers.
- **drill:** a timer fires twice.
- **i write:** the timer handler that is safe when it fires twice.
- **numbers:** timer precision. missed timers (zero is the target).
- **done when:** happened, didn't, dispute and silence all behave as spec p4 says. dana's two strikes (lev hair's no-show thu 26 nov, old north's late cancel sun 29 nov) and noga's dispute land as the seed story has them.

#### 3.4 reviews, verdicts and nudges

- **covers:** §11.3, §12.1, §12.3, §9.1. panel p5. screens 37, 39, 40, 51, 52, 53.
- **from the canvas fix pass (§1b):**
  - **the host review ends without a verdict** (qa-010, a blocker). 53's sheet ends on the rows, "anything else? (optional)", "stays between us - they never see this" and "done". the household's verdict lives only in the tray. the api for the host review has no verdict field at all, so none can be sent.
  - **the leaver's tray is read-only** (qa-011, a blocker). on 51 and 52 noam sees each candidate's own answer under "this one's tomer and rotem's call. they'll be living with them.", with no "invite them in" and no "went another way". the stayers decide. the refusal is enforced below the ui, by the §6 boundary added 14 december, and proven by a test that sends the command as the leaver.
  - the tray's days and times come from the seed: dana viewed wednesday, daniel tuesday (qa-013).
  - a finder's "keep looking" reaches the tray as "lena went another way - nothing wrong with the room." (qa-034).
  - 37 keeps "sent. you're in their tray now.", the one allowed "you're in" besides acceptance (qa-032, decision 1, bible v3.2).
  - **the household's yes reaches the finder** (qa-033): the verdict-answered ping ("florentin answered. open it."), and the waiting card turns to "they said yes", leading to the name ask (41, 3.5). "keep it warm" keeps waiting and never jumps ahead.
  - 51 is built here, with its viewings line opening the calendar (3.2, qa-005) and its "link live, listing unfinished" state on the shell 1.4c built (§1b, question 1).
- **exercises:** sealed reviews feeding the habit profile (which triggers re-embedding), the tray, grace windows.
- **crossroads:** how a sealed review changes a profile.
- **interview:** consistency across services.
- **drill:** a review applied twice to a habit profile.
- **i write:** applying a sealed review to a habit profile, exactly once.
- **numbers:** time from review to re-embedding.
- **done when:** the tray shows every true answer, and the nudges fire on their windows. the leaver can't decide the tray, by any route. the host review stores no verdict. the household's yes reaches the finder as a ping and a card state.

#### 3.5 the handoff, the close and the check-ins

- **covers:** §11.5, §12.4, §12.6. panel p6. screens 41, 42, 54, 55.
- **from the canvas fix pass (§1b):**
  - the finder not chosen hears the after-viewing line when the household confirms someone else: "they went with someone else for the room - happens to everyone. your slot's open, i've got more." (18 after-viewing pass, qa-034). their thread closes read-only (3.1).
  - 32 "after match-confirmed": contacts exchanged, the thread stays (qa-037).
  - 48b turns "paused" when the room fills: no copy button, no count (qa-037). 54's "one down. the other room's still live." keeps a two-room listing live.
  - 42 says "you're home. the room's yours from 1 february." in place of "go unpack" (seed decision).
  - 4's share text switches to "it's how i found my place" at match-confirmed (1.1).
  - the 30 and 90 day check-ins count from the move-in date, not match-confirmed, so "settled in?" never comes before the move (shalev, 16 december 2026, §1b question 7; bible §12.6 changes in the project copy). dana: move-in mon 1 feb, check-ins wed 3 mar and sun 2 may. a check-in is scheduled from the current move-in date and rescheduled if that date changes before it fires; its dedupe key includes the date, so a repeated match-confirmed never sends it twice.
- **exercises:** full names encrypted for crypto-shredding, per-slot capacity, the tripwire, the 30 and 90 day check-ins with inbound replies recorded as outcomes.
- **crossroads:** none new expected. if one appears, it gets its adr.
- **interview:** exactly-once effects.
- **drill:** match-confirmed fires twice.
- **i write:** crypto-shredding of full names.
- **numbers:** days to fill against the last fill, simulated on the cast.
- **done when:** the m3 demo: all three lanes, a to z, as one end-to-end test.

### m4 - trust, the founder, the call

#### 4.1 report, block, settings, consent and deletion

- **covers:** §5.2, §13, §14, §15. screens 29, 30b, 59.
- **from the canvas fix pass (§1b):**
  - **report and block on every profile, household, listing and chat** (qa-001, a blocker; bible §13 calls its absence indefensible). this phase builds the sheet (29) and turns on the flag that hid the entries placed in 2.6 and 3.1. a test walks every surface that shows another member, a household or a listing, and fails if one has no entry. 29 is drawn on tomer's profile, so other members' profiles carry it too.
  - 29 gains "a block mid-courtship": the card resolves with the honest pass line (qa-037), through 2.5's lifecycle.
  - 30b gains "reply sent", "warning", "under review", "suspension" and "revocation", with the canvas's words (qa-037; these lines were written without a seed source, so claude checks them at `/story-start`, §1b question 8). a reply goes to a person through 1.2b's inbound routing. the notice names past dates and real strikes only (qa-036).
  - 59's consent review lists only what was asked (kosher, allergies, guarantor, background on dana's path, qa-020).
- **exercises:** deletion carried out across the event store, embeddings, caches and media. consent withdrawal.
- **crossroads:** what deletion keeps (the vouch graph's shape, strikes) and what it destroys.
- **interview:** privacy engineering.
- **drill:** delete a member, then prove nothing about them can be read anywhere.
- **i write:** the deletion proof: the sweep that shows nothing about a deleted member can be read.
- **numbers:** time to complete a deletion.
- **done when:** settings and report and block work, every surface carries the report entry, a block mid-courtship resolves the card, the deletion proof passes, and the report-entry flag from 2.6 is deleted (§1b, question 11).

#### 4.2 the founder's tool and the measures

- **covers:** the founder's jobs in §5.1, §5.3, §11.2, §12.3, §13, §16.4. the bible's measures: days to fill against the last fill (§1), confirmed matches per week, completion per act (§7), newcomer share per host (§2).
- **from the canvas fix pass (§1b):** the founder's actions behind 30b's states: reading a reply, issuing a warning, putting an account under review, suspending, revoking (qa-037). each is the founder's call, never software's (§3). the vouch path's confirmation (1.1) is the voucher's, not the founder's.
- **exercises:** an admin area behind the founder's role, a strong founder sign-in, every action audited, measures computed from the event store.
- **crossroads:** the founder's tool as part of the same app or separate. the founder's sign-in.
- **interview:** internal tools and admin security.
- **drill:** a non-founder session reaches an admin route.
- **i write:** one measure from the event store: days to fill against the last fill.
- **numbers:** each measure on the cast.
- **done when:** every founder job in the bible is doable from the tool, and the measures show.

#### 4.3 the case desk: rag and an agent with approval

- **covers:** §12.3, §13 (reviews of reports and strikes), §5.1 (applications). direction: the founder makes every call.
- **exercises:** a second rag (the guidelines and past cases, with citations), an agent with tools, approval before any action that changes data, an mcp server so the founder can use it from claude, scope isolation inside retrieval.
- **crossroads:** what the agent may read and do. how approval works. how the mcp server is secured.
- **interview:** agent design with a human in the loop.
- **drill:** a report's text tries to instruct the agent.
- **i write:** the approval gate around the agent's tools.
- **numbers:** suggestion agreement with the founder's decisions. cost per case.
- **done when:** a case opens with the guidelines and similar past cases cited, and nothing changes until the founder approves.

#### 4.4 the in-chat call and live video

- **covers:** §11.1. screen 32b. live video viewings. since the fix pass, 32b's states are ringing, in call, missed ("tomer tried you. call back?") and dropped (qa-037).
- **exercises:** webrtc, signalling over the existing websockets, a relay server in docker compose.
- **crossroads:** peer to peer or a media server.
- **interview:** real-time media.
- **drill:** block the direct route so the call must use the relay.
- **i write:** the webrtc signalling handshake.
- **numbers:** call setup time. relay usage.
- **done when:** a call unlocks at booking, and a live video viewing runs through it.

### m5 - hardening

#### 5.1 load, the slo and capacity

- **covers:** goals §5.5, §2 (scale numbers come from load tests).
- **exercises:** k6 scenarios built from the journey map, one slo with its error budget, dashboards.
- **crossroads:** which slo, and on what.
- **interview:** capacity planning.
- **drill:** find the first bottleneck from the dashboards alone.
- **i write:** the k6 scenario for lena's first session.
- **numbers:** requests per second at the slo, p95 per key route, cache hit rate, cost per ai request.
- **done when:** a capacity table exists, and the first bottleneck is named.
- **to discuss, maybe drop (added 1 december 2026):** push load past the §7b scenario until something breaks, and record what broke and at what number. it backs the "what breaks at 100x" answer (guide questions 18 and 25) with a measurement instead of a guess. it stays outside the tdd flow. shalev decides at the start of this phase whether it stays.

#### 5.2 failure drills, security and the zero-downtime migration

- **covers:** goals §5.5, security basics.
- **exercises:** the drill set (kill a consumer, force llm timeouts, fill the dead-letter queue, fail the whatsapp webhooks), an owasp top 10 pass, the prompt-injection suite, one expand-and-contract migration under load.
- **crossroads:** which column gets the zero-downtime migration.
- **interview:** incident stories. zero-downtime change.
- **drill:** shalev runs the whole drill set.
- **i write:** the expand-and-contract migration.
- **numbers:** time to detect and time to recover, per drill.
- **done when:** every drill is written up as an incident story.

---

## 9. part 2 - post-mvp

- **p1 - temporal for the viewing lifecycle.** rebuild 3.3 as one workflow, behind a flag, beside the broker version. it's the "orchestration vs choreography" story, measured. crossroads: whether temporal stays. i write: the viewing workflow.
- **p2 - aws and terraform.** a new account on the aws free plan, everything in terraform, rebuilt from zero. crossroads: the deploy shape and the cost guard. i write: the cost guard.
- **p3 - the real-launch gate.** nothing real ships until shalev decides, with all of these done: the city fact base written and reviewed, the whatsapp legal wording and templates, the matcher's launch weights, the guarantee partner conversation, an llm provider that is safe for real member data (contradiction 5), and phone verification costs within the cap.
- **p4 - [traffic] pull-forwards, as proposals.** each one waits on an adr shalev signs (goals §0.4). none is approved by this plan.
  - **the map view (§23.8):** maplibre with free tiles, more gis practice.
  - **the flexibility coach (§23.7):** elimination analysis is a strong query and counting problem.
  - **live-guided filming (§23.20):** real-time vision, the hardest llm problem in kasa.
  - **the relist detector (§23.19):** anomaly detection in python.
  - **the elo (§23.1):** a reputation model with decay and appeals.
- **p5 - the articles.** one or two "keep it ___" pieces from real adrs (goals §7).

---

## 10. the engineering practices

the rules themselves live in shalev's global `CLAUDE.md` and its docs. this section doesn't copy them, so each rule keeps one home. it says where each one lands in kasa, and where one meets a decision kasa still has to make.

| practice | where it lands in kasa |
| --- | --- |
| tdd, outside-in, the driver first, fakes over mocks, builders for test data | every phase. every outside dependency gets a port and a `Fake*`: the llm provider, the whatsapp sender, the phone sender, the routing engine, the geocoder, storage, the clock |
| vitest for unit and integration tests. cypress only when the real stack is needed | cypress runs the milestone demos, which need real http, the database and the broker. everything else is vitest or pytest |
| functional core, imperative shell. hexagonal ports. one composition root | pure functions: matcher scoring, per-viewer slices, the card lifecycle, the grace windows, the cluster ask's detection. handlers and consumers stay thin. each service (the api and each python service) has one composition root |
| outbox, idempotent consumers, stale-update guards | 0.5 and 0.6, then every consumer after. a redelivered event or an old event never changes state twice |
| a dead-letter queue on every queue: at most 10 redeliveries, a `{queue}.dead` key, the redelivery count logged, a `dlq_event` table, replay only by hand | 0.6, enforced by the broker wrapper's types |
| optimistic locking with `updatedAt` tokens, `409` on a conflict, rollback on the client | 0.4, then every edit: profile, anchors, household, listing, availability |
| one write per entity per flow. transform, then write | every handler. for example, the handoff computes the closed slot, the leaver leaving and the capacity before one write |
| choreography over orchestration, with versioned event schemas | 0.5. p1's temporal workflow is the deliberate, measured exception (meeting point 4) |
| structured logs with correlation ids, a log at every branch, the function name as prefix. prefixed sortable ids | 0.2 and 0.3, then everywhere |
| true status codes, `{ error }`, validation in middleware, commands return only what the client can't know, no envelopes | 0.3, then every endpoint |
| the list contract (pagination, server-side sort and filter) ships with the first list endpoint | the founder's application queue (1.1) is likely the first. no sorting or filtering in the browser, ever |
| business logic in the backend | the backend chooses the friend's lines from reason codes and computes every count. the frontend displays |
| discriminated unions with `is*` selectors, no casts, `undefined` not `null` (normalised at the boundary), command-query separation | kasa is full of real unions: the card lifecycle, viewing type, approval path, household role, protected space, the landlord's ask |
| per-entity model folders, axios with hand-written hooks, the layout primitives, `.module.scss`, mobile-first css only, no prop drilling, optimistic updates with rollback, the `.tsx` / `.utils.ts` boundary | 0.11, then every ui phase |
| responsive, checked in a real browser, measured, by the independent visual reviewer | every ui phase, at 390, 768 and 1280 (hard rule 5) |
| wrap borrowed code once. the standard library first | the llm sdk, the whatsapp client, the routing client, the geocoder, the s3 client and the webrtc library each get one wrapper |
| error messages as on-call docs. yagni. delete aggressively | everywhere |
| the alignment gate, `/story-start` and `/story-done` per phase, trunk-based on main, a commit after every green, the commit format with its `Story:` trailer | every session (§0) |
| lint is law. an untooled repo gets `/project-init` | 0.1 |

### where a global practice meets a kasa decision

raised here, decided in the phase named.

1. **the backend framework.** goals §4 says nestjs; the global default is express with drizzle. → 0.3.
2. **where adrs live.** the global rule and `/deliberate` write to `docs/adr/`; this project uses `docs/decisions/`. the project's folder should win, with `/deliberate`'s output saved there. → 0.1.
3. **the dead-letter enforcement is written for amqplib, which means rabbitmq.** if the broker adr picks kafka, the same rule needs its own wrapper that enforces it by type. → 0.6.
4. **choreography is the doctrine, and temporal is orchestration.** p1 exists to compare the two, so its adr decides whether temporal stays. → p1.
5. **the global rules are written for typescript.** python needs its own house rules on the same principles: schema-first pydantic, strict pyright, `Protocol` ports with `Fake*`, builders, a functional core, no `Any`, no casts, and an explicit answer on `None` (python's idiom) against "never null". → 0.1.

---

## 11. what this project does for you before interviews

measured against the gaps in goals §1 and the market count in goals §3.

| skill (postings out of 16) | what you'll have built, and can defend line by line | phases |
| --- | --- | --- |
| postgres depth (9) | schema design, rls on real boundaries, isolation levels and exclusion constraints, the outbox, explain analyze before and after indexes, one zero-downtime migration | 0.4, 0.5, 3.2, 5.2 |
| llm features (9, required in 6) | seven llm uses, two rags, an agent with human approval, an mcp server, evals in ci, cost per call, prompt-injection tests, a fairness eval | 0.10, 1.6, 2.1-2.3, 4.3 |
| aws (7) | terraform, the free plan, s3, a rebuild from zero | p2 |
| queues and events (6) | ordering, consumer groups or competing consumers, retries, the dead-letter queue, replays, idempotency, a consumer killed mid-batch | 0.6 onward |
| ai coding tools (6) | the decision hook, adrs, claude.md, skills, the eval harness, visible in the repo | 0.1 onward |
| docker (6) | a compose stack of about ten services | 0.2 |
| redis (5) | a token-bucket rate limiter, an outbound quota limiter, cache-aside with stampede protection, keys with expiry, idempotency keys, a sorted-set queue, pub/sub fan-out | 0.9, 0.10, 1.1, 1.2a, 1.2b, 1.4, 2.4, 3.1 |
| python backend (5, plus 3) | fastapi services, the geo pipeline, the matcher, the llm layer, all tdd'd and strictly typed | 0.6-0.10, 1.4, 2.2, 2.3 |
| temporal (2) | one workflow against choreography, measured | p1 |
| owning an architecture end to end (goals §1) | every adr written by you and quizzed at the phase end, a 2-minute walkthrough per pack phase, and a full mock deep-dive at each milestone | every phase |

**the design-round questions, each with a phase behind it:** caching (0.9), the rate limiter (1.1), message bus semantics (0.6), workflows and timers (3.3, p1), agent design (4.3), proximity search (0.8), data modelling (0.4), authorization and isolation (0.4), plus five classics kasa forces: a notification system with rate control (1.2a, 1.2b), a chat system (3.1), a booking system (3.2), large-file uploads (1.5) and a feed (2.4).

**what makes it hold up in a drill-down:** the "i write" pieces are code you wrote yourself, so you can whiteboard them. the drills are real incident stories you debugged without ai. the numbers come from your own load tests. cost and operations, which 2026 design rounds grade explicitly (goals §3), are measured: cost per llm call, the $0 send cap, one slo.

---

## 12. what kasa doesn't honestly force: the compromises

goals §0.3: no shoehorning. these are the places where something you wanted is thin, late or absent, and why.

| area | what you get | what you don't, and why |
| --- | --- | --- |
| redis under real load | nine honest jobs, from the limiters to the reveal queue | no real users, so every hit rate and limit comes from k6 |
| the broker | one of kafka or rabbitmq, hands-on | the one the adr doesn't pick. kasa needs one broker, not two |
| broker ops at scale | ordering, the dead-letter queue, replays | rebalancing and partition pressure appear only under synthetic load |
| agents | one internal agent, for the founder, with approval | no agent that faces members. the friend never improvises (§4.1), so there is no member-facing agent to build |
| generative llm features | classification, ranking, vision, retrieval | the llm never writes product copy (§4.1, §21). chat assistants and generated text, common in ai postings, stay out of the product |
| rag over a large corpus | rag over member and listing profiles, and over founder cases | the fact base (60 lines) is too small to be rag. the corpora grow only with synthetic data |
| product analytics | the bible's measures, computed from every stored event | no click, session or retention analytics (§21) |
| aws | a real deploy at the end | no real traffic, and the local emulator doesn't simulate throttling or outages. it stays last on purpose: the aws free plan ends about six months after the account opens (medium confidence), so an early account would expire before the deploy matters |
| temporal | one workflow, as a comparison | a second implementation of work the broker already does, after the mvp |
| map ui (maplibre) | none in the mvp | the bible's mvp has no map. it's a p4 proposal (§23.8) |
| street view | none | dropped for cost |
| real users and real incidents | a synthetic cast and failure drills | no production incidents until p3, if shalev opens the launch gate |
| payments and billing (your domain background) | none | the mvp has no payment surface (§16.1). the rails vertical is frozen (§23.3) |
| security as a domain | security basics, owasp, llm security | kasa isn't a security product, and the domain can't be faked |
| native mobile | none | web first (§17) |
| the coding round | none | live coding and leetcode-style rounds are practised outside kasa (the leetcode mentor), so no phase carries them |
| kubernetes, microservices, graphql, mongodb, fine-tuning, heavy llm frameworks | none | on the skip list in goals §5 |
