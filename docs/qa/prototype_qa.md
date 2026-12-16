# prototype qa - the kasa mvp canvas, checked through the tap-through prototype

**run:** 13 december 2026, against the prototype (https://claude.ai/artifact/BFfcLpefoyTqiTu8gRKx2v) built 11 december from the "kasa mvp" canvas (https://claude.ai/artifact/8PpiuMniumzcmXYB1SyDuY).
**checked against, in order of authority:** `bible` v3.1 · `claude/mvp_screens_spec` · `claude/mvp_journey_map` · `working state` §3 and §4 · `claude/prototype`.
**read-only.** nothing in the prototype, the canvas, the bible, any spec or the working state was changed.

**what changed in the plan during this run.** the brief asked for findings grouped by workplan phase. on 13 december shalev decided to fix the canvas before any code, so the canvas and the build never drift. so this report is the **canvas fix list**: findings are grouped by canvas page, and the workplan phase is set after the canvas pass. `workplan.md` was not used.

**owners in this report.**
- **canvas** - the canvas is wrong or missing something. fix it there first, then the build copies it.
- **build** - nothing to draw. a rule claude code has to follow.
- **decision** - needed a call from shalev. all five were answered on 13 december (§4).
- **prototype only** - a wiring bug. the design is fine. kept apart in §5 so it never enters the workplan.

**how a design gap was told from a wiring bug.** the prototype holds every light screen state of the canvas (154), copied as drawn. so a state missing from the prototype is missing from the canvas, and a state that exists but can't be reached is a wiring bug. the one exception is the six paired panels: they are on the canvas, not in the prototype (§2.2).

**evidence.** `qa_evidence.zip`, sent with this file: `shots/screens/<screen>-<state>.png` (one screenshot per state, 154) and `raw/graph.json` (the full tap graph). the evidence column below names the screenshot.

---

## 1. summary

**56 findings.**

| severity | count |
|---|---|
| blocker | 5 |
| major | 27 |
| minor | 24 |

| owner | count |
|---|---|
| canvas | 35 |
| build | 1 |
| decision | 2 (both answered) |
| prototype only | 18 |

**the six known gaps from `claude/prototype` all still hold.** they are logged as qa-001 (report and block), qa-004 (host chats and profile), qa-005 (calendar), qa-017 (vouch), qa-026 (the walkthrough) and qa-040 (acceptance to the host fork). the "about 40" list-only states are 42 (qa-051).

**the copy rules pass.** no uppercase, no em dashes, no check-mark glyph, no bracket placeholders, no "exclusive / elite / vip / lucky / chosen", no "two weeks" claim, no outcome promise, no roomly, no [traffic] item on any screen. every "i'll set it up" and "i'll sort it" carries the "ships once the guarantee partner signs" tag. "you're in" appears on 10, on 10's stayer version inside 6c, and on 37 (qa-032, answered).

**the three that matter most.**
1. **qa-007 · the link intake doesn't collect the dealbreakers it sorts on.** the host link is v0's first slice (working state §2c). the intake asks smoking and one habit tap. no allergies, languages, move-in date or guarantee answer, yet daniel's host card shows a latex allergy and a move-in date nobody asked for.
2. **qa-001 · report and block can't be reached.** no profile, household, listing or chat has a way in. bible §13 calls its absence indefensible in a housing product.
3. **qa-011 · the leaver can decide the tray.** noam's tray says "this one's tomer and rotem's call" and then gives him working "invite them in" buttons that fire match-confirmed.

---

## 2. coverage

### 2.1 every [mvp] screen in bible §19 against `claude/mvp_screens_spec`

all 56 [mvp] screens exist in the prototype. the verdict says whether every state the spec lists is drawn, and whether a member can reach it by tapping from one of the four entry flows (dana searching, noam the leaver, rotem's stayer link, daniel the link applicant). "list only" means reachable only from the screens list.

| screen | states drawn | list only | spec states not drawn | verdict |
|---|---|---|---|---|
| 1 welcome | welcome, bad code, phone, closed area | bad code, closed area | vouch path, phone failure | missing states (qa-017, qa-037) |
| 2 pending | pending, past a day | past a day | approval ping | present, part unreachable |
| 2b decline | decline, after replying | both | none | present but unreachable |
| 4 invites | invites, vouch history, not yet | vouch history | all used, given, invitee joined | missing states (qa-037) |
| 5 finder onboarding | 16 states | pair tap, thin count | kosher, step-free, gender, fellow olim, army, hometown, connection lost, link-applicant variant | missing states (qa-020, qa-008, qa-037) |
| 6 poster onboarding | fork, acts 1-3, last fill, pending | none | none | present |
| 6b leaver's path | who's staying, when out, the send | none | no stayers left | missing state (qa-037) |
| 6c stayer's link | opener, acceptance, opt-in, habits, read, expired | expired | language chain, background, the read's correction | missing states (qa-006) |
| 8 the door | door, door abroad | none | none | present |
| 8c parking line | parking, one still fits, ping | one still fits | dates changed | missing state (qa-037) |
| 10 acceptance | acceptance (and the stayer version in 6c) | none | none | present |
| 14 reveal | default, all locked, photo loading | all locked, photo loading | none | present, part unreachable |
| 14b pass toast | toast | none | none | present |
| 15b cluster ask | ask, after yes | none | none | present |
| 16 swap prompt | swap | none | restore arriving full | present, wrong cards (qa-023, qa-037) |
| 17 first session | mid-sequence, cadence | none | none | present |
| 18 shortlist | full, two, waiting, empty | full, empty | a resolved card, a household pass resolving a card | missing states (qa-034) |
| 19 empty state | empty | empty | none | present but unreachable |
| 22 anchors | list, add, error | none | none | present |
| 23 listing detail | detail | none | video playback, report entry | missing states (qa-026, qa-001), address leak (qa-025) |
| 24 intro composer | composer | none | none | present, reached only from 23 (qa-041) |
| 25 scout report | report | none | no background in common, report entry | missing states (qa-037, qa-001) |
| 26 own profile | profile | none | the read's correction | missing state (qa-028) |
| 26b passed list | list, empty | empty | none | present, contradicts 18 (qa-027) |
| 28 whatsapp pings | pings off | none | fresh reveal, digest, reminder, verdict answered, strong applicant | missing states (qa-035) |
| 29 report and block | entry, sheet, sent, blocked | all | a block mid-courtship | present but unreachable (qa-001) |
| 30b review notice | one notice | all | under review, warning, suspension, revocation, reply sent | missing states (qa-037) |
| 31 chat list | finder list | none | hosting account's list, closed thread after a pass | missing states (qa-004, qa-037) |
| 32 chat thread | opened, booked, rebooked, typed number | typed number | after a pass, after match-confirmed, report entry | missing states (qa-037, qa-001) |
| 32b in-chat call | in call, missed, dropped | missed, dropped | ringing | missing state (qa-037) |
| 33 calendar | dana, lena | both | cancelled | present but unreachable (qa-005) |
| 33b viewing type | dana, lena, host live video | lena | host scout visit, host in person | missing states (qa-029, qa-037) |
| 34 mutual match | finder, host | none | no slots published, slot gone | missing states (qa-030, qa-037) |
| 35 did it happen | finder, didn't, another go, host | none | none | present |
| 36 dispute | dispute | dispute | none | present but unreachable |
| 37 review and verdict | sheet, sent, scout verdict | scout verdict | none | present, part unreachable |
| 39 need a day | nudge | none | none | present |
| 40 hanging verdict | finder, household, other side | all | none | present but unreachable |
| 41 handoff | name ask, finder, household | none | none | present |
| 42 closing moment | goodbye, invites, check in, home after | none | none | present |
| 43 household setup | setup | setup | none | present but unreachable |
| 45 listing wizard | five steps | none | none | present |
| 46 verification failure | not seen, live without it | none | refilmed and restored | missing state (qa-037) |
| 47 recorder | kitchen next, mamad, upload failed | none | none | present |
| 48 kasa matching | in matching, with matches | in matching | nobody yet | missing state (qa-037) |
| 48b host link | not live, live thin, live with applicants | none | sorting on habits, paused | missing states (qa-037) |
| 48c link intake | opener, taps, phone, code error, opt-in, submitted, invited | code error | allergies, language chain, move-in, guarantee, passed, offer to finish for other flats | missing states (qa-007, qa-037) |
| 49 host match | dana, daniel, lena, invited, stayer pass | stayer pass | none | present, part unreachable |
| 49b preference prompt | prompt | prompt | none | present but unreachable |
| 50 host pass | confirmation | none | none | present, plus an undo (qa-016) |
| 51 host dashboard | default, noam view, thin, unfinished | thin, unfinished | none | present, part unreachable |
| 52 review gate | gate | gate | none | present but unreachable |
| 53 host review | whatsapp message, sheet | none | none | present, ends on a verdict (qa-010) |
| 54 slot close | who's moving in, one down | both | none | present but unreachable |
| 55 post-close | stayer, leaver | none | none | present |
| 59 settings | settings, consent | none | none | present |

### 2.2 the six paired panels

all six are on the canvas page "the paired panels" (`11-p1` to `11-p6`), assembled from screen states. **none of them is in the prototype**, and the finder and host flows never meet, so no handshake can be played from both sides (qa-044).

| panel | on the canvas | both halves in the prototype | gap |
|---|---|---|---|
| p1 interest | yes: 24, 49, 50, the finder's pass line | 24, 49, 50 yes. the finder's pass line exists only on the panel | post-viewing pass states (qa-034) |
| p2 mutual match | yes: 34, 32 opening | yes | slot gone (qa-030) |
| p3 booking | yes: 33b both sides, 33, 32 with the call | yes, 33 list only | host scout visit (qa-029) |
| p4 post-viewing | yes: 35 both sides, 36 | yes, 36 list only | none |
| p5 the verdict | yes: 37, the tray | yes | the household's yes reaching the finder (qa-033) |
| p6 handoff | yes: 41 both sides, 42, 55 | yes | none |

### 2.3 the rules the whole canvas has to pass

| rule | result |
|---|---|
| no uppercase | pass. no uppercase in any screen text, label or attribute, and no `text-transform`. two stand-in photos carry uppercase text inside the image (qa-055) |
| no em dashes | pass |
| no check-mark glyph | pass |
| no bracket placeholders | pass |
| "you're in" only on 10 | 10 and its stayer version (6c) are correct. 37 "sent. you're in their tray now." kept by decision (qa-032) |
| no exclusive, elite, vip, lucky, chosen | pass |
| no "two weeks", no outcome promise, no roomly | pass. "under 2 weeks" appears only as an answer chip (5, 6) |
| "i'll set it up" only as pending a partner | pass on 5, 23, 25 and 41 |
| no [traffic] item | pass. no elo badge, map, share card, package item, paid door or coach line. "kasa verified" is [mvp] |
| working state §4.3 items 9-12 | pass, except item 11's hosting tab rule (qa-002) |
| hebrew screens | the prototype has none. the canvas has 10 hebrew artboards, not checked here (§6) |

---

## 3. findings, grouped by canvas page

blockers first on each page. the workplan phase is **set after the canvas pass** for every finding.

### across pages

**qa-001 · report and block has no way in**
- missing state · **blocker** · canvas · known gap 5
- where: 23 listing detail, 25 scout report, 32 chat thread, every profile and household. 29 report and block is list only
- what happened: no screen carries a report entry ("something wrong here?"). 29 is drawn on tomer's profile, which isn't drawn
- the rule: bible §5.2, §13 (every profile, household, listing and chat carries a report path), §19 screen 29. working state §4.5
- evidence: `29-report-block-0.png`, `23-listing-detail-0.png`, `32-chat-thread-0.png`

**qa-002 · the hosting tab shows before the link is live**
- spec mismatch · major · canvas
- where: 48b "not live yet", 46 "live without it", noam's flow
- what happened: 48b reads "your link isn't live yet. still missing: approval · the dealbreakers" with the hosting · chats · profile tab bar already showing
- the rule: bible §8.2, §9.4 (the hosting tab appears the moment the link goes live). spec §1.2. working state §4.3 item 11
- evidence: `48b-host-link-0.png`, `46-verification-failure-1.png`

**qa-003 · no tab bar for a finder who also hosts**
- missing state · major · canvas
- where: 26 own profile → start hosting, dana
- what happened: no screen draws home · chats · profile · hosting. after "start hosting" dana gets the host-only bar (hosting · chats · profile) and loses her finder home
- the rule: bible §8.2, §19 (hosting appears as a fourth tab)
- evidence: `26-own-profile-0.png`, `48b-host-link-1.png`

**qa-004 · no host chat list and no host profile**
- missing screen · major · canvas · known gap 3
- where: every host screen with a tab bar (15 states), noam and rotem
- what happened: chats and profile do nothing on hosting · chats · profile. no hosting account chat list and no host profile exist. the stayer can't reach the household thread or the in-chat call
- the rule: bible §8.2, §10.1 (every household member sees the chats). spec 31 ("a hosting account sees each finder's thread under its listing"). journey map lane 2 e-g
- evidence: `51-host-dashboard-0.png`, `48b-host-link-2.png`

**qa-005 · the calendar has no way in**
- missing state · major · canvas · known gap 4 · decided 13 dec
- where: 33 calendar (list only)
- what happened: nothing on any screen opens the calendar
- decided: it opens from three places. a "your viewings" line at the top of the shortlist (18), shown only when a viewing is booked. the viewings line on the host dashboard (51). the "booked" line in the chat thread (32)
- the rule: bible §19 screen 33, §11.1
- evidence: `33-calendar-0.png`

### page: host setup

**qa-006 · the stayer's link is missing questions and the correction**
- missing state · major · canvas
- where: 6c, rotem's flow
- what happened: 6c asks two habit taps. no language chain and no background opt-ins. "not quite" on the household read is drawn but leads nowhere, and no correction state exists
- the rule: spec 6c (the habit taps and language chain, the read with that's me / not quite). bible §9.1, §7.3. journey map lane 2 b, and "where maya's lane can turn"
- evidence: `6c-stayer-link-3.png`, `6c-stayer-link-4.png`

**qa-007 · the link intake doesn't collect the dealbreakers**
- missing state · major · canvas
- where: 48c, daniel's flow
- what happened: the intake asks smoking and one habit tap, then the phone. no severe allergies, no language chain, no move-in date, no guarantee answer. yet daniel's card on 49 shows "severe latex allergy · ok at yours?" and "he can move in a week after the room's free"
- the rule: bible §9.4 (the applicant runs the dealbreakers including severe allergies, the habit taps, the language chain, the move-in date and the guarantee answer). spec 48c
- evidence: `48c-link-intake-1.png`, `49-host-match-1.png`

**qa-008 · the invited link applicant never reaches the chat**
- missing state · major · canvas
- where: 48c invited → 5, daniel's flow
- what happened: after "the florentin flat wants to meet you", daniel lands on act 3 and is asked again what the intake already asked. no state shows his onboarding with the kept answers skipped, and no state shows the chat with the florentin household opening when he finishes. in the prototype he then goes through the door and the first session as dana
- the rule: bible §9.4, §11.1 (chat and the calendar open the moment they finish). spec §1.3, 5 ("a link applicant's earlier answers are kept and skipped"), p2
- evidence: `48c-link-intake-6.png`, `5-onboarding-conversation-4.png`

### page: listing wizard

**qa-009 · the slots in the chat aren't the ones the host published**
- continuity · minor · canvas
- where: 45 step 5, 32, 33b, 34, 35
- what happened: the wizard publishes mon 19:00, tue 19:30, wed 19:00, thu 18:30. the finder is offered wed 2 · 19:00, thu 3 · 17:30, fri 4 · 11:00, sun 6 · 18:00
- the rule: spec p2 (slots inline, from the household's published availability)
- evidence: `45-listing-wizard-4.png`, `34-mutual-match-0.png`

### page: host sorting

**qa-010 · the host review sheet ends on the finder's verdict**
- spec mismatch · **blocker** · canvas
- where: 53 host review sheet, noam's flow
- what happened: after the three rows the sheet asks "and the big question - you want it?" with let's do it / keep looking / need a day
- the rule: bible §12.1 (the host's sheet does not end on a verdict), §9.1. spec 53 ("never end on a verdict; the household's verdict lives in the tray")
- evidence: `53-host-review-1.png`

**qa-011 · the leaver can decide the tray**
- spec mismatch · **blocker** · canvas
- where: 51 "noam view"
- what happened: the tray says "this one's tomer and rotem's call. they'll be living with them." and then shows working "invite them in" buttons under dana and daniel. tapping one as noam fires the household handoff (41) and the post-close
- the rule: bible §9.1 (the leaver sees the tray and can't decide it), §3.3 of the spec
- evidence: `51-host-dashboard-1.png`, `41-the-handoff-2.png`

**qa-012 · a stayer's pass doesn't stop the poster's invite**
- spec mismatch · major · canvas · decided 13 dec
- where: 49 "default lena"
- what happened: lena's card reads "rotem passed on this one" and still offers "invite to view", which books her live video viewing
- decided: a stayer's pass before any invite resolves the card for the whole household. no invite button shows, and lena hears the honest pass line. 49's "stayer pass ends invite" state should also name the right person (qa-014)
- the rule: bible §9.1 (a stayer's no ends an invite before booking), §8.1
- evidence: `49-host-match-2.png`

**qa-013 · the tray says dana viewed on thursday**
- continuity · minor · canvas
- where: 51 (all tray states), 52
- what happened: the tray reads "dana · viewed thursday". her viewing was wed 2 dec 19:00 (32, 35, 53), and 52's own review list says "viewed wednesday" above the tray that says thursday
- the rule: working state §4.3 item 1 (seed dates)
- evidence: `51-host-dashboard-0.png`, `52-review-gate-0.png`

**qa-014 · the stayer-pass state names daniel**
- continuity · minor · canvas
- where: 49 "stayer pass ends invite"
- what happened: it reads "rotem passed on daniel, so i've let him know". in the flow rotem passed on lena, and daniel was invited
- the rule: seed cast continuity
- evidence: `49-host-match-4.png`

**qa-015 · the host is told dana would hear the after-viewing line**
- copy rule · minor · canvas
- where: 49 "default dana"
- what happened: the footnote says a pass makes her hear "they went with someone else for the room - happens to everyone." at the consent gate nobody else was chosen, so that line would be untrue
- the rule: bible §3 (the friend never lies), spec p1 (the pre-viewing line: "the florentin household went another way on this one...")
- evidence: `49-host-match-0.png`

**qa-016 · the host's pass has an undo**
- spec mismatch · minor · build · decided 13 dec
- where: 50 host pass confirmation
- what happened: the confirmation adds "passed · wait, bring it back.", which no doc lists for the host
- decided: it stays. the build rule: the applicant hears the pass only once the toast is gone
- the rule: bible §8.1 (the undo, finder side), spec 50
- evidence: `50-host-pass-0.png`

### page: entry

**qa-017 · "someone can vouch for me" leads nowhere**
- missing state · major · canvas · known gap 1
- where: 1 welcome
- what happened: the button is drawn, and no vouch path exists after it (naming a member, the voucher confirming, instant approval)
- the rule: bible §5.1 (three entry paths), spec 1
- evidence: `1-welcome-0.png`

**qa-018 · dana's member-since date has three values**
- continuity · minor · canvas
- where: 10, 26, 4 "vouch history"
- what happened: "member since november 2026" (10), "26 · member since july 2026" (26), "that's how you got in · march 2026" (4)
- the rule: seed continuity
- evidence: `10-acceptance-0.png`, `26-own-profile-0.png`, `4-invites-1.png`

**qa-019 · two people vouched for dana**
- continuity · minor · canvas
- where: 4 "vouch history", 25
- what happened: 4 says "shalev vouched for you". 25 says "noa vouched for both of you". shalev is outside the seed cast
- the rule: bible §5.1 (the vouch is named), seed cast
- evidence: `4-invites-1.png`, `25-scout-report-0.png`

### page: finder onboarding

**qa-020 · act 4 is missing six questions**
- missing state · major · canvas
- where: 5, dana's flow
- what happened: no kosher, no step-free access, no gender preference, no "living with fellow olim", no army and no hometown opt-in (only "where did you study?"). "women only" appears in the home-spec without being asked. settings' consent review lists kosher, which was never asked
- the rule: bible §7.1 act 4, §7.3. spec 5 act 4. every one of these carries "why do you ask?"
- evidence: `5-onboarding-conversation-6.png` to `-11.png`, `59-settings-1.png`

**qa-021 · "skip" is under the touch-target minimum**
- spec mismatch · minor · canvas
- where: 5 "something else", 5 "background opt-in"
- what happened: "skip" measures 34 × 28 px
- the rule: bible §4.3 (minimum 44px on every interactive element)
- evidence: `5-onboarding-conversation-9.png`, `5-onboarding-conversation-11.png`

### page: finding

**qa-022 · the florentin card shows old north's facts**
- continuity · major · canvas
- where: 18 "shortlist waiting"
- what happened: florentin reads "thursday 18:30 · 12 min to the beach". florentin is wed 2 dec 19:00 and 14 min to the beach on its own listing (23). thursday 18:30 is old north's viewing, and 12 min is old north's walk (25)
- the rule: bible §3 and §9.2 (derived numbers must be exact), working state §4.3 item 1
- evidence: `18-shortlist-2.png`, `23-listing-detail-0.png`

**qa-023 · the swap prompt offers the wrong cards**
- spec mismatch · major · canvas
- where: 16 swap prompt against 18 "shortlist full"
- what happened: 16 offers old north as "considering" and noga as "interested". on 18 the same list shows old north "viewing scheduled" (locked, so never offered) and noga "considering". florentin is "matched", which is unlocked, and isn't offered. lev hair, the card being swapped in, already sits on 18 as "interested"
- the rule: bible §8.1 (interested, considering and matched are unlocked; locked cards are never offered), spec §3.2
- evidence: `16-swap-prompt-0.png`, `18-shortlist-0.png`

**qa-024 · lev hair and noga have impossible histories**
- continuity · minor · canvas
- where: 33 "calendar dana", 14, 16, 18
- what happened: the calendar has lev hair's viewing on thu 26 nov ("didn't happen") and noga's on sun 22 nov ("you two remember it differently"). both should leave the card matched. instead lev hair reveals on tue 1 dec as a new candidate, and noga shows as "considering"
- the rule: bible §8.1, §11.2 (a missed or disputed viewing returns the card to matched)
- evidence: `33-calendar-0.png`, `14-reveal-0.png`, `18-shortlist-0.png`

### page: listing and profiles

**qa-025 · the florentin address shows before a viewing is booked**
- spec mismatch · **blocker** · canvas
- where: 23 listing detail, the household section
- what happened: the household card reads "vitruv 12, 2nd floor · 3br" to a finder who has booked nothing. 34 says "the address unlocks once it's booked"
- the rule: bible §11.1 (the formal address is revealed when a viewing is scheduled), spec p3
- evidence: `23-listing-detail-0.png`

**qa-026 · the walkthrough can't be played**
- missing state · major · canvas · known gap 6
- where: 23 "play the walkthrough"
- what happened: no video playback state exists
- the rule: bible §8.3 (the mandatory video walkthrough on every listing)
- evidence: `23-listing-detail-0.png`

**qa-027 · the passed list contradicts the shortlist**
- continuity · major · canvas
- where: 26b passed list, 18
- what happened: old north is "passed on tuesday" and lev hair "passed on sunday" while both sit on the shortlist. noga reads "this one's filled" while 18 shows noga with "1 room open"
- the rule: bible §8.1 (a restored pass goes to the shortlist; a filled listing can't be restored)
- evidence: `26b-passed-list-0.png`, `18-shortlist-0.png`

**qa-028 · "not quite" on own profile has no correction**
- missing state · minor · canvas
- where: 26 own profile
- what happened: "not quite" under the read leads nowhere, and no profile-side correction state exists (onboarding has one, 5 "the read not quite")
- the rule: spec 26 (the read, editable through "not quite")
- evidence: `26-own-profile-0.png`

### page: chat and booking

**qa-029 · no host-side state for a scout visit**
- missing state · major · canvas
- where: 33b on the host side
- what happened: 33b draws the host's live video booking only. the scout visit booked by the team, which the household must see as a scout visit, has no host state
- the rule: bible §11.1 (the household always sees which type it is agreeing to), §16.4. spec p3 ("a kasa scout is coming thu 18:00 for lena"). journey map lane 1 n
- evidence: `33b-viewing-type-2.png`

**qa-030 · no state for a slot taken while choosing**
- missing state · minor · canvas
- where: 34 mutual match
- what happened: the "someone just took that one" error isn't drawn
- the rule: spec p2 (error state)
- evidence: `34-mutual-match-0.png`

**qa-031 · lena is booked twice on thu 10 at 18:00**
- continuity · minor · canvas
- where: 33b "host live video", 33 "calendar lena"
- what happened: the host sees "lena's joining by video thu 10, 18:00" at florentin. lena's calendar has "thu 10 · 18:00 · a kasa scout's seeing old north for lena"
- the rule: seed continuity
- evidence: `33b-viewing-type-2.png`, `33-calendar-1.png`

### page: after the viewing

**qa-032 · "you're in their tray now" breaks the "you're in" rule**
- copy rule · **blocker** until the bible line exists · decision · decided 13 dec
- where: 37 "sent"
- what happened: the line comes from spec p5. the bible says "you're in" belongs to acceptance and nowhere else
- decided: the line stays. bible §4.2, §5 rule 4 and §21 need a one-line exception for "you're in their tray". until that line is written, the canvas and the bible disagree
- the rule: bible §4.2, §5 rule 4, §21
- evidence: `37-review-verdict-1.png`

**qa-033 · the household's yes never reaches the finder**
- missing state · major · canvas
- where: 18 "shortlist waiting" → 41
- what happened: no state shows the household's yes arriving (in-app or as the "verdict answered" ping). in the prototype, "keep it warm", the button meant to keep waiting, jumps straight to the name ask
- the rule: bible §11.5 (the finder's exit door: the household's yes is the moment they've been refreshing for), spec 28
- evidence: `18-shortlist-2.png`, `41-the-handoff-0.png`

**qa-034 · no pass states, in either direction**
- missing state · major · canvas
- where: 18, 31, 32, 51
- what happened: nothing shows the finder hearing a household pass, before or after a viewing, or the card resolving and the slot opening. the pre-viewing line exists only on the p1 panel. nothing shows the household hearing a finder's pass ("they went another way - nothing wrong with the room."). "went another way" in the tray leads nowhere
- the rule: bible §11.3 (honest pass copy, both directions, always), §8.1. spec p1, p5, 18
- evidence: `51-host-dashboard-0.png`, `18-shortlist-1.png`

### page: whatsapp and safety

**qa-035 · most whatsapp pings aren't drawn**
- missing state · major · canvas
- where: 28 (one state, "pings off")
- what happened: no fresh reveal, morning digest, viewing reminder, verdict answered or strong applicant ping. drawn elsewhere: the 8c activation ping and the 53 host review message
- the rule: spec 28, bible §17 (whatsapp carries the pings in mvp), §9.4
- evidence: `28-whatsapp-pings-0.png`

**qa-036 · the review notice names a future date**
- continuity · minor · canvas
- where: 30b
- what happened: "two viewings this month didn't happen on your side: tue 1 and sun 6." today is tue 1 dec, sun 6 is in the future, and the calendar holds neither. its past rows are a no-show (lev hair) and a dispute (noga), and a dispute is not a strike
- the rule: bible §12.3, seed dates
- evidence: `30b-review-notice-0.png`, `33-calendar-0.png`

### several pages

**qa-037 · smaller states the spec lists but nobody drew**
- missing state · minor · canvas
- what is missing, by screen: 1 phone verification failure · 4 all used, more given, an invitee joined · 5 connection lost and resumed · 6b no stayers left · 8c dates changed · 16 a restore arriving at a full list · 25 no background in common · 29 a block mid-courtship resolving the card · 30b under review, warning, suspension, revocation, reply sent · 31 a closed thread after a pass · 32 after a pass, after match-confirmed · 32b ringing · 33 cancelled · 33b host, in person · 34 no slots published · 46 refilmed and restored · 48 nobody matched yet · 48b sorting on habits, paused · 48c passed, offered to finish for other flats
- the rule: `claude/mvp_screens_spec`, each screen's states list
- evidence: the screenshots of each screen

### docs

**qa-038 · the journey map uses a different cast**
- continuity · minor · decision · decided 13 dec
- where: `claude/mvp_journey_map` against the canvas
- what happened: the journey map has yuval (leaver), maya and omer (stayers), lena landing 25 march, noa. the canvas has noam, tomer, rotem, dana, daniel, lena landing 20 january, shira, a different yuval at old north, and today as tue 1 dec
- decided: the canvas cast is canonical for the canvas fixes and the build seed. the journey map gets a short name and date mapping
- the rule: working state §2f (the seed cast)
- evidence: `31-chat-list-0.png`

---

## 4. decisions for shalev

### answered on 13 december 2026

1. **"sent. you're in their tray now." (37)** keeps. bible §4.2, §5 rule 4 and §21 need the one-line exception (qa-032).
2. **a stayer's pass before any invite** resolves the card for the whole household (qa-012).
3. **the host's undo toast (50)** stays, and the applicant hears the pass only after it's gone (qa-016).
4. **the calendar** opens from the shortlist (only when a viewing is booked), the host dashboard's viewings line and the chat's booked line (qa-005).
5. **the canvas cast** is canonical. the journey map gets a mapping (qa-038).

### still open

1. who writes the bible's "you're in their tray" exception, and when?
2. is the canvas the source of truth until v0 ships, and the code after that, with the canvas frozen as a record? **answered 16 december 2026: no, the canvas is always the source of truth.** a design change goes to the canvas first, is re-exported into the repo, and only then goes into code (`working state` §1).

---

## 5. prototype-only fixes

wiring bugs. the design is fine. none of these enters the workplan. fix them in the next prototype rebuild, after the canvas pass.

**qa-039 · "start hosting" breaks the finder's tabs**
- broken tap · major
- what happened: dana taps start hosting (26 → 6, which sets the persona to leaver), then back. home, chats and profile now do nothing on 22, 26, 26b and 28, and 28 becomes a dead end. the persona never switches back
- evidence: `raw/graph.json`, nodes with persona "leaver" reached from dana's flow

**qa-040 · the poster never sees the front door**
- dead end · major · known gap 2
- what happened: noam's flow starts at the fork (6). he never sees welcome, his application or acceptance and the guidelines (10), and 10 has no route back into host onboarding
- the rule: bible §5.1 (the poster applies like anyone), spec 10
- evidence: `6-poster-onboarding-0.png`, `10-acceptance-0.png`

**qa-041 · interested at the reveal skips the intro composer**
- broken tap · major
- what happened: on 17 and 14, "interested" goes to the next reveal or the swap prompt. 24 is reached only from the listing's "i'm interested"
- the rule: bible §8.1 (interested opens the intro composer)

**qa-042 · the swap prompt fires on a one-card list**
- continuity · major
- what happened: the second "interested" of the first session opens 16, "you're holding four", when the shortlist holds one card
- evidence: `16-swap-prompt-0.png`

**qa-043 · the shortlist after the first session shows the wrong cards**
- continuity · major
- what happened: after the cadence line, 18 shows old north "viewing scheduled" with no match or booking, florentin "interested" though it was never revealed, and no lev hair though it was chosen
- evidence: `18-shortlist-1.png`

**qa-044 · the two sides never meet**
- missing screen · major
- what happened: the finder and host flows don't connect. "send with my interest" becomes "you're both in" instantly with no household decision. the six paired panels are on the canvas but not in the prototype
- the rule: bible §19 (paired rendering)

**qa-045 · the stayer flow skips the queue**
- dead end · major
- what happened: rotem goes from the household read straight to the verdict tray. she never reaches 49, where a stayer can pass. 49 is reachable only through noam
- the rule: bible §9.1, journey map lane 2 d

**qa-046 · the newcomer-abroad journey can't be walked**
- dead end · major
- what happened: after the abroad door and the parking line, the abroad finder becomes dana. lena's scout booking (33 "calendar lena"), the scout verdict (37 "scout visit lena") and her viewing type (33b "lena") are list only
- the rule: journey map lane 3 l-o

**qa-047 · the host link goes live only after the whole wizard**
- continuity · major
- what happened: noam's path runs fork → acts → pending → "not live yet" → all five wizard steps → verification failure → recorder → only then "your link's live". the link should go live after acts 1-3, the dealbreaker set (45 step 3) and approval, while the listing is still unfinished. the wizard and the video come later and lead to 48. this is the order v0 builds first
- the rule: bible §9.4 (the link works before the listing is finished), spec 48b, working state §2c
- evidence: `48b-host-link-0.png`, `48b-host-link-1.png`

**qa-048 · the verification failure fires before the walkthrough**
- continuity · minor
- what happened: "go live" (45) opens 46 "i didn't see the balcony in the walkthrough" before the recorder (47) has run
- the rule: bible §9.2 (the claim is checked against the video)

**qa-049 · the leaver skips act 1**
- continuity · minor
- what happened: 6b "when are you out" goes to act 2. act 1 is never shown to noam
- the rule: bible §9.1 (acts 1-3 by the poster), journey map lane 1 d

**qa-050 · 42 states can only be opened from the screens list**
- orphan · minor · known
- the list: 1 bad code, closed area · 2 past a day · 2b both · 4 vouch history · 5 pair tap, thin count · 6c link expired · 8c one still fits · 14 all locked, photo loading · 18 full, empty · 19 · 26b empty · 29 all four · 30b · 32 typed number · 32b missed, dropped · 33 both · 33b lena · 36 · 37 scout visit · 40 all three · 43 · 48 in matching · 48c code error · 49 stayer pass · 49b · 51 thin, unfinished · 52 · 54 both
- note: the pair tap belongs on the main path (bible §7.3 asks it of every finder). the rest are alternate states

**qa-051 · secondary taps that do nothing**
- broken tap · minor
- what happened: tray "went another way" · 35 host "it didn't" · 54 "filled elsewhere" · 26b "bring it back" · 22 "remove" · 4 "send on whatsapp" · 48b "copy" · 59 language, city, community guidelines · 59 "take it back" · 24 chips · 32 old north call buttons · 42 home-after card · 18 lev hair and noga cards
- evidence: `raw/graph.json`

**qa-052 · back does nothing on the first screen of three flows**
- broken tap · minor
- what happened: back on 6 "the fork", 6c "opener" and 48c "opener" has nothing to go back to

**qa-053 · taps that land somewhere odd**
- broken tap · minor
- what happened: passing on lena (49) opens "did wednesday happen?" for dana (35). the invited-daniel state taps through to lena's card. both 33b choices, in person and live video, book the same in-person thread. pass on 17 skips the pass toast

**qa-054 · one console error**
- console error · minor
- what happened: on the first host screen the page asks for `.image-slots.state.json` and gets a 404. a leftover of the photo slots. every photo loads (0 broken images across 288 visited states)

**qa-055 · two stand-in photos carry uppercase text**
- copy rule · minor
- what happened: `rec-mamad-last.jpg` (47 upload failed) shows an exit sign in capital letters, with chinese characters. `florentin-plants.jpg` (the household card and the walkthrough poster) shows a german poster in capital letters. stand-ins, replaced before anything ships (`claude/prototype`, honest limits)

**qa-056 · the florentin chat row shows noam's face**
- continuity · minor
- what happened: in the finder's chat list (31) the row titled "florentin · tomer & rotem" uses noam's photo (the mapping in `claude/prototype` says so). the finder has never been shown noam

---

## 6. what this run didn't cover

- **workplan phases.** not assigned. the plan changed to canvas first, so phases are set after the canvas pass.
- **dark mode.** the prototype is light only. every canvas screen has a dark artboard, none checked.
- **hebrew and rtl.** the prototype has no hebrew screens, so mirroring and frank ruhl libre weren't checked. the canvas has 10 hebrew artboards (1, 5, 14, 23, 34, 42, 45, 48b, 51, 59).
- **the components page.** checked only through the screens that use it.
- **copy direction line by line.** the rules in §2.3 ran on every screen. wording against each *(new)* line in the spec was checked where a finding needed it, not screen by screen.
- **real devices.** the crawl ran in one desktop browser in the artifact viewer. no phone, no long-press, no swipe gestures, no motion.
- **contrast and accessibility** beyond the 44px touch target.


---

## 7. run 2 - the canvas fix pass, checked (helper 3)

13 dec 2026. canvas: https://claude.ai/artifact/8PpiuMniumzcmXYB1SyDuY · checked at version **1797182372-23da**, final version after one copy fix **1797183565-883d** (the live one, from list_files).
method: every project file downloaded and mapped to its path (hashes match the live list), greps for each finding, a scripted text-rule scan, and renders in the artifact emulator (local copy of the same files).

## 1. the findings

| qa-id | status | where it was checked | note |
|---|---|---|---|
| qa-001 | fixed | 23, 25, 32 (ReportEntry), 23 report sheet state, 29 | listing, household (23), scout report (25) and chat header (32, all 7 states) carry "something wrong here?". other people's profiles are only drawn on 29 (tomer), which has its own entry |
| qa-002 | fixed | 48b "not live yet", 46 | no tab bar before the link is live. 46's states are after wed 18 nov (link live), so their tab bar is right |
| qa-003 | fixed | TabBarVariants, 26 "finder who also hosts" | four-tab bar drawn and used (alternate) |
| qa-004 | fixed | 31 "hosting account" (new), 26 host profile | host chat list grouped under florentin · vitruv st, host tab bar |
| qa-005 | fixed | 18 ViewingsLine, 51 ViewingsLine, 32 booked line | all three entries look tappable (chevron). no href to 33 yet: wiring for the rebuild |
| qa-006 | fixed | 6c | language chain, background opt-ins, "then fix me. one line." |
| qa-007 | fixed | 48c | allergies, language chain, move-in, guarantee, before the phone |
| qa-008 | fixed | 5 link-applicant states, 32 "link applicant opens" (new) | answers kept, ends on the florentin chat, chat opening drawn |
| qa-009 | fixed | 45 step 5, InlineScheduling, 32, 33b, 34, 34.he, 35 | florentin offers the seed's next four (tue 24 set on 34/32 opening, thu 26 set elsewhere), lena mon 7/tue 8/wed 9, lev hair sun 29/sun 6/thu 10, old north publishes none (32 agreed in chat, 34 no slots) |
| qa-010 | fixed | 53, ReviewSheet role="host" | rendered: rows, optional line, "stays between us", done. no verdict |
| qa-011 | fixed | 51 noam view, 52 | decide=false on both, no buttons. rendered |
| qa-012 | fixed | 49 lena | "rotem passed on this one" gone |
| qa-013 | fixed | 51, 52 | no "viewed thursday" anywhere |
| qa-014 | fixed | 49 | ido (before invite) and tamar (ends invite) |
| qa-015 | fixed | 49 dana | pre-viewing line in the footnote |
| qa-016 | build rule | 50 | nothing to draw. the undo toast stays; the build hears the pass after it |
| qa-017 | fixed | 1 vouch path (3 states) | rendered |
| qa-018 | fixed | 10, 26, 4 | all "member since november 2026" / "november 2026" |
| qa-019 | fixed | 4, 1, 25 | noa only; no "shalev" in any file |
| qa-020 | fixed | 5 act 4 | olim, gender, kosher, step-free, army/hometown; "women only" only as a gender option and its why-line |
| qa-021 | fixed | TextField | skip min 44 x 44 |
| qa-022 | fixed | 18 waiting | "viewed wed 2 · 14 min to the beach" |
| qa-023 | fixed | 16 | kerem in, lev hair + noga (matched) offered; restore state: lev hair + kerem |
| qa-024 | fixed | 14, 17, 18, 33 | kerem reveals, lev hair/noga matched, calendar rows match |
| qa-025 | fixed | 23, 23.he | "florentin · vitruv st · 2nd floor · 3br", no house number before booking. rendered |
| qa-026 | fixed | 23 + WalkthroughPlayer | playing and paused states |
| qa-027 | fixed | 26b | abarbanel (bring it back), nahalat binyamin (filled) |
| qa-028 | fixed | 26 | not quite state |
| qa-029 | fixed | 33b "host, scout visit" (new) | shira, mon 30 nov, the seed line |
| qa-030 | fixed | 34 "slot gone" (new), 33b dana | tue 1 · 19:30 struck, "someone just took that one..." |
| qa-031 | fixed | 33b host live video, 33 lena | florentin by video mon 7 19:00, old north scout thu 10 18:00 |
| qa-032 | decision | 37 | line stays by decision; the bible exception is a doc change, not canvas |
| qa-033 | fixed | 18 "they said yes", 28 verdict answered | |
| qa-034 | fixed | 18 (both passes), 31 closed, 32 after a pass, 51 went another way | household hearing the finder's pass: 51 "lena went another way - nothing wrong with the room." |
| qa-035 | fixed | 28 | approved, strong applicant, digest, fresh reveal, reminder, verdict answered, each a whatsapp frame with seed date/time and a screen label |
| qa-036 | fixed | 30b | thu 26 and sun 29, facts lev hair didn't happen / old north cancelled |
| qa-037 | fixed | 1, 4, 5, 6b, 8c, 16, 25, 29, 30b, 31, 32, 32b, 33, 33b, 34, 46, 48, 48b, 48c | every listed state now drawn (29 block mid-courtship, 30b five states, 31 closed, 32 after pass + after match-confirmed, 32b ringing, 33 cancelled, 33b host in person, 34 no slots: this pass) |
| qa-038 | decision | journey map | doc mapping, not canvas |
| qa-039 | deferred | - | the prototype rebuild was dropped |
| qa-040 | deferred | - | same |
| qa-041 | deferred | - | same |
| qa-042 | resolved on the canvas (data), wiring deferred | 16, 18 | seed §10: swap only at four cards; canvas swap states are dated at a full list, 18 "two" after the first session |
| qa-043 | resolved on the canvas (data), wiring deferred | 18 "two" | noga and lev hair, both interested |
| qa-044 | deferred | - | the prototype rebuild was dropped |
| qa-045 | deferred | - | same |
| qa-046 | deferred | - | same |
| qa-047 | resolved on the canvas (data), wiring deferred | 48b, 51 "link live, listing unfinished" | link live wed 18 nov before the wizard (mon 23) |
| qa-048 | resolved on the canvas (data), wiring deferred | 46, 47 | recorder sun 22, refilm mon 23 |
| qa-049 | deferred | 6, 6b | order is wiring only; seed gives the order for a rebuild |
| qa-050 | deferred | - | the prototype rebuild was dropped |
| qa-051 | deferred | - | same |
| qa-052 | deferred | - | same |
| qa-053 | deferred | - | same |
| qa-054 | deferred | - | same |
| qa-055 | deferred | - | stand-in photos live in the prototype only |
| qa-056 | deferred | 31 | photo mapping; seed says tomer's face, canvas slot is empty |

canvas findings open: **0**. blockers open: **0**.

## 2. the copy rules

scan: all 194 project/*.dc.html files plus canvas.json (notes, board titles, pages, title). visible text, titles, aria labels, every non-technical attribute, data-props defaults and options, and every script string. rules: uppercase, em/en dash, check marks, bracket placeholders, exclusive/elite/vip/lucky/chosen, "two weeks", "roomly". the scanner was tested on a planted bad line (caught all five).

result: **no hit on any screen.** the only hits are bracketed defaults inside four components:
- WhatsappFrame "[the ping]", "[link title]": 9 uses, all pass a message; every one without a link title hides the link. ok.
- NoticeCard "[the friend's message]", "[fact]"/"[value]": 6 uses (30b), all pass message and facts. ok.
- FriendLineCard "[the friend's line]", "[answer one/two]": 10 uses, all pass line and answers. ok.
- **Expander "[what opens here]": 2 uses on 25 (scout report, "the full picture"), neither passes content. closed on the canvas, but a tap opens it and shows the placeholder. open.** the seed gives no text for it.
- the components page boards themselves (WhatsappFrame, NoticeCard, FriendLineCard, Expander) show these placeholders. they are showcases, not screens.

other rule hits (not copy rules, found on the way):
- **41 the handoff: phone numbers 054-772-3318, 052-664-9047, 053-907-2214** break the seed rule (050-000-00xx). out of my scope ("after the viewing" was limited to three lines). suggested: tomer 050-000-0003, rotem 050-000-0004, dana 050-000-0001, to match 1 and 32.
- **hebrew boards 48b.he and 51.he**: the tab bar has no dir="rtl", so its labels are english; LinkCard ("copy", "apply here", "applied 19") and VerdictCard text are english inside the hebrew screens. not in any finding; pre-existing.
- HomeSpecCard's own defaults say budget ₪3,000-4,000 and people "roommates · women only"; every screen overrides people, and every screen passes a budget. ok on screens.

## 3. renders looked at (emulator, light unless said)

- components: NoticeCard, ChatListRow boards
- host setup: 48b not live + live thin; 48b.he
- listing wizard: 45 step 5
- host sorting: **53 whatsapp + host sheet**, **51 noam view**, 51 link live listing unfinished, 51.he, 52
- entry: 1 vouch path (3 states), 4 share + all used
- finder onboarding: 5 credential drop
- finding: 18 full
- listing and profiles: **23 household section**, 23 lower block
- chat and booking: 31 (3, + dark), 32 (all 7, + 3 dark), 32b, 33 (both, close-up), 33b (all 5), 34 (all 4), 34.he
- after the viewing: 35 it didn't + another go, 36, 42, 42.he
- whatsapp and safety: 28 (all 7), 29 block mid-courtship, 30b (all 6, + 3 dark)
- paired panels: p1 to p6, whole
fixed after looking: 33's past rows were clipped (rows now 350 wide, shorter statuses), long captions shortened, revocation voice ("i", not "we").
doubts left: 45 step 5 caption wraps to two lines (board is 1900 tall, no clipping); 24's card in p1 shows the florentin badge (florentin is verified, correct).

## 4. lines written without a seed source

helper 1:
- the gate's second option "hebrew at home, please"
- move-in options "on the 1st / a week after the room's free / later than that"
- 6b no stayers left, 48b paused, 48 nobody-yet, 48c offer-to-finish lines

helper 2:
- why-lines for fellow olim, gender, kosher, step-free
- gender options (women only / men only / mixed is fine), kosher (yes / no), step-free (i need it / no need)
- the vouch path lines on 1
- 4's all-used and more-given lines
- 14b's abarbanel line "a shelter in the building, and ₪3,300 all-in."
- 25 lev hair's fits and worth lines
- the link-applicant lines on 5; "back. we were on allergies."
- value: 8c dates changed, move-in mon 15 feb, start sat 16 jan

helper 3 (this run):
- 32 old north: "so sorry about today. could we try thursday?" and "thursday 18:30 works - yuval's up early anyway, evening suits us" (replaces the wednesday-move dialogue)
- 28 approved ping: "approved. your link is live." (helper 3 wrote "you're in...", which breaks bible §5 rule 4; corrected in version 1797183565-883d)
- 30b reply sent: dana's reply "sorry, both were on me. i'm still looking and i'll show up." and "sent. a person reads it today."
- 30b warning: "a person read your reply. this is a warning, nothing more. one more viewing that doesn't happen on your side and your account goes on hold."
- 30b under review: "a third viewing didn't happen on your side. your account is on hold while a person looks at it. your chats stay open."
- 30b suspension: "a person looked at your account. it's suspended for now. you won't get new matches, and households can't see you. i'll tell you here when it's back."
- 30b revocation: "a person looked at your account again. your membership is over. if you think i got this wrong, reply here and a person will read it."
- 31 previews (picked from existing lines, check the choice): florentin "tomer tried you. call back?", lev hair and noga "chat opened - it's mutual", host friend row "4 people already fit it. first one's waiting.", host rows = the booked lines
- 52 header subline cut to "one at a time" (was "your room, your call", untrue for the leaver)
- values: tomer 050-000-0003, rotem 050-000-0004 (32 after match-confirmed); dana's typed number now 050-000-0001 to match 1
