# the canvas fix pass - every step, in order

written 13 december 2026, after `claude/prototype_qa`. goal: fix the "kasa mvp" canvas before any code, so the canvas and the build never drift. one step per chat, as in stage 6b. don't skip ahead: later steps depend on earlier ones.

canvas: https://claude.ai/artifact/8PpiuMniumzcmXYB1SyDuY
prototype: https://claude.ai/artifact/BFfcLpefoyTqiTu8gRKx2v

| step | where | what | about |
|---|---|---|---|
| 1 | your machine | put the qa report in the repo | 5 min |
| 2 | a new chat inside the kasa project | write the seed story, record the decisions in the bible, working state and journey map | 1 chat |
| 3 | a new chat outside the project | components | 1 chat |
| 4-12 | one new chat per page, outside the project | fix 9 canvas pages | 9 chats |
| 13 | your machine | re-export the canvas to the repo | 10 min |
| 14 | a new chat inside the kasa project | close the pass, rebuild the prototype | 1 chat |
| 15 | a new chat inside the kasa project | re-run the qa | 1 chat |
| 16 | claude code | the first session: the workplan | - |

the page "after the viewing" needs no fix: everything it shows is right. its gaps are drawn on other pages.

---

## step 1 - the repo

1. put `prototype_qa.md` at `docs/qa/prototype_qa.md`.
2. keep `qa_evidence.zip` out of git (10 mb of screenshots). keep it on your machine next to the repo.
3. commit: `docs: qa of the tap-through prototype`.

---

## step 2 - the seed story and the decisions (inside the kasa project)

why first: about a third of the findings are sample data that contradicts itself (dates, walking times, card states). the design chats can't fix that one page at a time without a single story to follow. the build needs the same story as its fixture data anyway.

this assumes you agree that the canvas is always the source of truth: a design change goes to the canvas first, is re-exported into the repo, and only then goes into code. **(replaced 16 december 2026, here and in the prompt below. the 13 december version said the canvas was the source of truth until v0 ships, then the code, with the canvas frozen as a record.)** that's my recommendation. if you don't agree, delete that line from the prompt.

paste this:

```
read `bible`, `working state` (§2f, §3, §4), `claude/mvp_journey_map` and `claude/prototype_qa` in full first.

three jobs, in this order.

1. write `claude/seed_story`: one coherent sample story for the canvas fixes and later for the build's fixture data. today is tue 1 dec 2026. use the canvas cast (dana, noam, tomer, rotem, daniel, lena, shira, yuval at old north). add a name only where a state needs one and no existing person fits, and say why.
it must hold, as tables:
- every listing with every fact a screen shows: area and street, the house number (shown only after booking), rent breakdown and all-in, rooms open, walking times to dana's anchors and to transit, supermarket and shelter, protected space, kitchen allergens, what the landlord asks, the household. the four existing listings keep their numbers where the canvas already agrees with itself (florentin ₪3,400 and 14 min to the beach, old north ₪3,900, lev hair ₪4,200, noga ₪3,100). the swap prompt needs a listing that isn't already on a full shortlist, so add what's needed.
- dana's shortlist at today: each card's lifecycle state and why, with the history that put it there.
- dana's passed list: entries that are not on the shortlist, one restorable, one filled.
- dana's calendar: upcoming (florentin wed 2 dec 19:00, old north thu 3 dec 18:30) and past rows that show "didn't happen" and "disputed" without contradicting any card's state.
- the household side: who applied, who was invited, who viewed when, what each answered in the tray, who a stayer passed on before an invite and who after.
- lena: landing date, move-in date, search start, her viewings and their types (live video, scout visit), with no two at the same time.
- dana's member-since date, who vouched for her, and the dates on the review notice (30b), which must be past dates and real strikes.
- the florentin slots the host publishes in the wizard, which are the same slots the finder is offered.
every finding in `claude/prototype_qa` typed "continuity" must be resolved by this story. list them at the end, each with how it's resolved.

2. record the five decisions of `claude/prototype_qa` §4 as bible v3.2. read the bible, make only these changes, write it back in full:
- §4.2, §5 rule 4 and §21: "you're in their tray now" (37, after the finder's let's do it) is the one allowed use of "you're in" besides acceptance.
- §9.1: a stayer's pass before any invite resolves the card for the whole household, with the honest pass copy.
- §8.1 or §9.1: the host's pass has the same undo toast as the finder's; the applicant hears the pass only once the toast is gone.
- §19 screen 33: the calendar opens from a "your viewings" line on the shortlist (only when a viewing is booked), the host dashboard's viewings line, and the booked line in the chat thread.
- add a "what changed in v3.2" block at the top.

3. update `working state`: a new stage 6c "the canvas fix pass" in the work plan table, pointing to `claude/canvas_fix_plan`; and this rule under the [traffic] rule: "the canvas is always the source of truth for what screens show and say. a design change goes to the canvas first, is re-exported into the repo, and only then goes into code."
then add a short block at the top of `claude/mvp_journey_map` mapping its names and dates to the canvas cast and `claude/seed_story`.

house style: all lowercase, no em dashes. list any contradiction you find and ask me before resolving it.
```

when it's done: copy the whole `claude/seed_story` text. every design chat below needs it pasted.

---

## the design chats (steps 3-12)

every design chat runs **outside** the kasa project, as in stage 6b, and gets three things: the header below, the seed story, and its page's fix list. never two pages in one chat.

**the header, for every design chat:**

```
you're fixing one page of the "kasa mvp" design canvas: https://claude.ai/artifact/8PpiuMniumzcmXYB1SyDuY
page: <the page name>

rules:
- follow the kasa design system and its readme.
- fix only what's listed below. don't touch any other state or page.
- reuse the canvas components. if one is missing or can't do what's needed, stop and tell me; don't draw it inside the page.
- every screen takes the theme prop: check the dark artboard of every state you change.
- if a state you change is on this page's hebrew artboard, change the hebrew too.
- all sample values (names, dates, prices, walking times, states) come from the seed story below. never invent one.
- copy: all lowercase, no em dashes, no check-mark glyph, no bracket placeholders, never "exclusive", "elite", "vip", "lucky" or "chosen". where a line is given below, use it as written.
- when you're done, run the text check on every file you changed, prop values and script strings included, and give me a list: state → what changed.

the seed story:
<paste claude/seed_story here>

the fixes:
<paste the page's list here>
```

### step 3 - components

```
page: components

1. tab bar: add the four-tab variant for a finder who also hosts: home · chats · profile · hosting. the host-only variant (hosting · chats · profile) stays as it is.
2. a quiet report entry that profiles, households, listings and chat headers can carry: "something wrong here?". never prominent, never absent. it opens the existing report sheet.
3. a video player state for the listing's walkthrough (playing, paused, the room list it walks), to be used by listing detail.
4. any component the page lists below need and you find missing: list them, then build them here first.
```
(for 4: read the nine page lists below before starting this chat, and add anything a page needs that no component can do.)

### step 4 - host setup (6, 6b, 6c, 43, 48b, 48c)

```
1. 48b "not live yet": no tab bar. the hosting tab appears only when the link is live.
2. 6c, after the habit taps: add the language chain (the non-oleh gate question "a roommate whose hebrew is still ulpan-level:", then languages spoken well) and the opt-in background fields (army, university, hometown, each skippable, with the why-line "if you share something with someone, i'll tell you. it never hides anyone from you.").
3. 6c household read: add the "not quite" state, a one-line correction: "then fix me. one line."
4. 48c intake, between the taps and phone verification: add severe allergies (the taps, and "something else" opening one line), the language chain, the move-in date, and the guarantee answer ("an israeli guarantor for the lease:" - i have one / i don't).
5. 48c: add "passed" (the honest pass line, from the seed's household) and "offered once to finish onboarding for other flats".
6. 6b: add "no stayers left": a roommate listing needs someone staying, said plainly.
7. 48b: add "sorting on habits too" (a stayer finished) and "paused" (the room filled).
```

### step 5 - listing wizard (45, 46, 47, 48)

```
1. 45 step 5: the viewing slots are the seed's florentin slots.
2. 46: add "refilmed": the claim is back on the listing.
3. 48: add "nobody yet": the listing is in kasa's matching and nobody fits yet, said as a fact.
```

### step 6 - host sorting (49, 49b, 50, 51, 52, 53, 54, 55)

```
1. 53 host review sheet: remove the verdict beat ("and the big question - you want it?" and its three answers). the sheet ends on the optional line and "done". "stays between us - they never see this" stays.
2. 51 "noam view" (the leaver): no "invite them in" and no "went another way" on any card. he sees each candidate's own answer and the line "this one's tomer and rotem's call. they'll be living with them."
3. 49 lena: remove "rotem passed on this one". she is invited normally.
4. 49: add "a stayer passed first": the seed's applicant card, resolved, with no invite or pass buttons: "rotem passed on <name>, so i've let them know."
5. 49 "stayer pass ends invite": use the seed's person (not daniel, who was invited and viewed).
6. 51 and 52, the tray: dana's viewing day and time from the seed (wed 2 dec).
7. 49 dana, the footnote: "a pass is quiet - she hears \"the florentin household went another way on this one. happens to everyone.\""
8. 51: the "<n> viewings this week" line opens the calendar, so it looks tappable.
9. 51 tray: add the state after a candidate passes: "<name> went another way - nothing wrong with the room."
```

### step 7 - entry (1, 2, 2b, 4, 10)

```
1. 1: the vouch path after "someone can vouch for me": name a member → waiting for them to confirm → approved, straight to acceptance (10).
2. 1: phone verification failed.
3. 10 and 4 "vouch history": member-since and the voucher from the seed.
4. 4: add "all used", "more given" and "an invitee joined" (their vouch shows as yours).
```

### step 8 - finder onboarding (5, 8, 8c)

```
1. act 4: add the missing questions, each with "why do you ask?" and its why-line: kosher, step-free access, roommate gender preference, "living with fellow olim:" (prefer it, honestly / nice but not important / no preference) on the oleh path, and army and hometown as opt-ins next to "where did you study?". the home-spec shows "women only" only after the gender answer.
2. "skip": at least 44 × 44 px.
3. add the link-applicant version: the answers given through the link are kept and skipped, acts 1 and 2 still run, and the end leads to the chat with that household, not the door.
4. add "connection lost": answers saved per tap, resumes where it stopped.
5. 8c: add "dates changed in profile": the start date recomputed.
```

### step 9 - finding (14, 14b, 15b, 16, 17, 18, 19)

```
1. 18 "waiting": the florentin card uses florentin's own facts from the seed (its viewing day, 14 min to the beach).
2. 16 swap prompt: the incoming card and the cards offered from the seed. only unlocked cards are offered (interested, considering, matched). a viewing-scheduled card is never offered.
3. 14, 16 and 18: every card's state and history from the seed.
4. 18: a "your viewings" line at the top, shown only when a viewing is booked. it opens the calendar.
5. 18: add "they said yes": the household's answer arriving on the waiting card, leading to the name ask (41).
6. 18: add a card resolving after a household pass, before a viewing ("the florentin household went another way on this one. happens to everyone. your slot's open again and i'm still looking.") and after one ("they went with someone else for the room - happens to everyone. your slot's open, i've got more.").
7. 16: add "a restore arriving at a full list" (the same prompt, opened from the passed list).
```

### step 10 - listing and profiles (22, 23, 24, 25, 26, 26b)

```
1. 23 household section: no house number before booking. "florentin · vitruv st · 2nd floor · 3br".
2. 23 and 25: the quiet report entry (from components).
3. 23: "play the walkthrough" opens the video player state (from components).
4. 26b passed list: entries from the seed, none of them on the shortlist.
5. 26: member-since from the seed.
6. 26: add the "not quite" correction for the read ("then fix me. one line.").
7. 26: a version for a finder who also hosts, with the four-tab bar.
8. a new host profile: what a hosting account sees under profile (their household, the host link, invites, settings; no finder sections), on the host tab bar.
9. 25: add "no background in common": no callback line and no filler.
```

### step 11 - chat and booking (31, 32, 32b, 33, 33b, 34)

```
1. 31: add the hosting account's chat list: each finder's thread grouped under the listing, on the host tab bar.
2. 31: add a finder's thread closed after a pass, with the honest line, kept for reference.
3. 32: the quiet report entry in the thread header (from components).
4. 32: the "booked" line opens the calendar, so it looks tappable.
5. 32: add the link applicant's chat opening: daniel and the florentin household, the moment he finishes onboarding.
6. 32: add "after a pass" (read-only, the honest line) and "after match-confirmed" (contacts exchanged, the thread stays).
7. 32b: add "ringing".
8. 33: dana's and lena's rows, upcoming and past, from the seed. add "cancelled".
9. 33b host side: add "scout visit" ("a kasa scout is coming <day, time> for lena, who's still abroad. they'll film and check the listing.") and "in person" ("<name>'s coming <day, time>. everyone in the flat can see it.").
10. 34: add "slot gone" ("someone just took that one. the others are still free.") and "no slots published" (the friend says so, and the chat is the way to agree a time).
```

### step 12 - whatsapp and safety (28, 29, 30b, 59)

```
1. 28: add the pings, each as a whatsapp message: fresh reveal ("something just came in that fits. have a look."), morning digest ("2 new since last night, one's interesting."), viewing reminder ("<name>'s flat, today <time>. address is in the app."), verdict answered ("<listing> answered. open it."), strong applicant for a host ("a strong one just applied for your room."), application approved.
2. 30b: the dates from the seed. add "under review", "warning", "suspension", "revocation" and "reply sent".
3. 29: add "a block mid-courtship": the card resolves with the honest pass line.
```

---

## step 13 - re-export (your machine)

1. export the canvas into `docs/design/` exactly as you did on 24 november.
2. regenerate `docs/design/SHA256SUMS` and check every file passes.
3. commit: `design: canvas fix pass (stage 6c)`.

---

## step 14 - close the pass and rebuild the prototype (inside the kasa project)

```
read `claude/prototype`, `claude/prototype_qa` and `claude/canvas_fix_plan`.

1. update the page log in `working state` §3: one row per page fixed in stage 6c, with what changed.
2. rebuild the tap-through prototype from the fixed canvas, the way `claude/prototype` describes, and re-run the photo mapping.
3. while wiring, fix the 18 prototype-only findings in `claude/prototype_qa` §5 (qa-039 to qa-056), and wire every new state so a member can reach it by tapping, including the six paired handshakes from both sides.
4. update `claude/prototype` with what changed.
```

---

## step 15 - re-run the qa (inside the kasa project)

paste the same qa brief you used on 13 december, with one line added at the top:

```
this is the second run. check first that every finding in `claude/prototype_qa` is fixed, and log each as fixed or still open. then do the full method again for anything new.
```

goal: zero blockers, zero canvas findings. what's left should be build rules only.

---

## step 16 - claude code

the first claude code session writes the workplan, as planned in `working state` §2g. give it the fixed `docs/design/`, the new `docs/qa/prototype_qa.md` (second run) and `claude/seed_story` as the fixture data. the one build rule from qa-016 (the host's pass is heard only after the undo toast) goes into the workplan.

---

## status, 13 december 2026: steps 3 to 15 done

shalev asked for the rest to run without manual work, so it ran as three helper agents in place of the design chats, one after another, each editing the canvas files directly.

- **steps 3-6** (components, host setup, listing wizard, host sorting): 22 of 22 fixes.
- **steps 7-10** (entry, finder onboarding, finding, listing and profiles): 25 of 25.
- **steps 11-12**, the seed's lines for "after the viewing", the earlier helpers' leftovers and the six paired panels: all done.
- **step 14, the prototype rebuild: dropped.** claude code builds from the canvas. the 18 prototype-only findings stay deferred until a clickable demo is needed.
- **step 15, the qa re-run:** replaced by a check of every finding against the fixed canvas, written as §7 "run 2" of `claude/prototype_qa`. no canvas finding and no blocker is open. the copy rules pass on all 194 `.dc.html` files.
- **step 13, the export:** 197 files with `SHA256SUMS`, sent to shalev as `kasa_design_export.zip` for `docs/design/`.
- **final canvas version:** 1797183565-883d.

**left for shalev:**
1. check the lines the helpers wrote without a seed source (`claude/prototype_qa` §7.4).
2. 41's phone numbers look real; the seed wants the 050-000-00xx pattern.
3. 25's "the full picture" expander has no content, so a tap shows its bracketed default. the seed gives no text for it.
4. the hebrew artboards for 48b and 51 show an english tab bar and english card text.
5. `working state`: the 6c row still says "in progress", and the page log has no stage 6c rows. this file is the record until the next kasa chat updates it.
