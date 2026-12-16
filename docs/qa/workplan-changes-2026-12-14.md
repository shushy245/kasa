# workplan changes after the canvas fix pass

14 december 2026. local copy only: `workplan.md` here replaces `docs/workplan.md` once shalev approves. finished phases 0.1 to 0.3b are unchanged (checked by diff); the status board is unchanged (0.3b still reads `in progress`, as in the repo).

## changes

each line: where · what · why (qa id).

- header · a "revised 14 december" line; sources move to bible v3.2 and add the seed story and the qa report · the fix pass and its decisions are now inputs (qa §4, §7)
- §1, m1 · lanes renamed noam and rotem; the link goes live before the listing · canvas cast canonical (qa-038), link order (qa-047)
- §1b (new) · "design changes from the canvas fix pass (13 december 2026)": a table of every change and its phase, 14 open questions, notes on 0.1 and 0.3b, the repo copies to refresh · task item 3
- §2 principles 2, 7, 10 · the allergy check now first serves 1.4's link intake; 0.7 builds the seed story's cast · qa-007, qa-038
- §3 · the allergy check is asked first in 1.4 · qa-007
- §6 boundaries · two added: the leaver is never shown as a roommate on a household profile or card (reworded 16 december, question 13); the leaver can't decide the tray, refused at the database · qa-056, qa-011
- §7 definition of done · ui phases build every canvas state, reachable by tapping; test data from the seed fixtures · qa-050, qa-038
- 0.4 · the model holds one account that finds and hosts, role rights (the leaver can't decide), card resolution by any member's pass with its reason · qa-003, qa-011, qa-012, qa-034
- 1.2a · 28's pings listed with their words; the approved ping added; the sender stays message-agnostic, each ping wired in its trigger's phase · qa-035
- 0.10 · the link intake is the check's first caller; the labelled set includes intake answers · qa-007
- 0.7 · covers and done-when now the seed story: fake clock at tue 1 dec 2026, 08:00, story rules, 050-000-00xx numbers, alternates as named scenarios, walks not asserted · qa-038, task item 1
- 0.9 · the seed's walks are estimates, the engine wins; the far-anchor question noted · seed §2.2, §9 item 4
- 0.11 · five new components, the four-tab variant and fourteen extended ones; a test guards that no bracketed default is ever shown · qa-001, 003, 005, 021, 026, 034, run 2 §2
- 1.1 · vouch path, failed phone code, invite states, member-since and voucher, approved ping, share-text switch · qa-017, 037, 018, 019, 035
- 1.2b · 28 "pings off" tied to opt-in · qa-035
- 1.3 · the leaver's order, "no stayers left", 45 step 3 (dealbreakers) moved here, 6c language chain, background and "not quite", sorting once the first stayer is done; done-when renamed and extended · qa-049, 037, 047, 006
- 1.4 · link live before the listing and the tab bar only then; host profile; the intake's four dealbreakers, "passed" and the offer; a stayer's pass before and after an invite; the undo toast with the notice after it; the pre-viewing footnote; strong-applicant ping · qa-002, 047, 004, 007, 037, 012, 014, 016, 015, 035
- 1.4 crossroads · new: how a pass waits out the undo window (race and crash included) · qa-016 (decision 3)
- 1.4 split · a proposed 1.4c for invite, pass, undo, stayer's pass, tab bar and profile · the pass grew 1.4 past §0's one-week line
- 1.4 done-when · m1 lanes renamed; card facts trace to intake answers; no invite after a stayer's pass; nothing heard inside the undo window · qa-007, 012, 016
- 1.5 · step 3 lands in 1.3; step 5's slots are the only ones offered; "nobody yet"; the quiet "not in matching yet" row · qa-047, 009, 037
- 1.6 · a room checked only after the recorder; "refilmed"; the badge only where earned · qa-048, 037, run 2 helper 2
- m1 demo · link live wed 18 nov before the listing, listing mon 23 nov · qa-047
- 2.1 · act 4's six questions (no army for an oleh), "connection lost", the link applicant's version ending on the chat, 8c "dates changed", 44 px skip · qa-020, 037, 008, 021
- 2.4 · ping words from 28; badge only where earned; swap can't open in the first session; done-when follows the seed's first sessions · qa-035, 042
- 2.5 · swap offers only unlocked cards; restore at a full list; passed list never holds a shortlist card; household pass before a viewing; swap-out heard by the household; missed or disputed back to matched · qa-023, 037, 027, 034, 024
- 2.6 · no house number before booking; the walkthrough; report entries behind a flag; "no background in common"; "not quite"; finder-who-also-hosts; the leaver hidden · qa-025, 026, 001, 037, 028, 003, 056
- 3.1 · "it's mutual." and a "you're in" copy test; host chat list; report entry in headers; the link applicant's chat opening; closed threads; tomer's face on the row · seed decision, qa-032, 004, 001, 008, 034, 056
- 3.2 · the calendar's three ways in; offered slots from 45 step 5; "slot gone"; "no slots published"; host scout and in-person states; stayer pass only before booking · qa-005 (decision 4), 009, 030, 037, 029, 014, 031
- 3.3 · "cancelled", late cancel a strike and a dispute not, back to matched, reminder words; the timer adr starts from 1.4's · qa-037, 036, 024, 035, 016
- 3.4 · host review with no verdict; the leaver's read-only tray enforced below the ui; seed days; "went another way"; "you're in their tray now"; "they said yes" and its ping; 51 built here · qa-010, 011, 013, 034, 032 (decision 1), 033, 005
- 3.5 · after-viewing pass line; thread after match-confirmed; 48b paused and "one down"; 42's line; share-text switch; check-in timing · qa-034, 037, seed decisions
- 4.1 · report entry on every surface with a walking test; block mid-courtship; 30b's five states; consent review lists only what was asked · qa-001, 037, 036, 020
- 4.2 · the founder's actions behind 30b · qa-037
- 4.4 · 32b's four states, ringing added · qa-037

## the questions, answered 16 december 2026

the same list is in `workplan.md` §1b, numbered the same, with each answer placed in its phase.

1. **the host's tabs before their screens.** hosting appears at link live (1.4), but the host chat list is 3.1 and the dashboard 3.4. proposed: host profile in 1.4, the dashboard's quiet row in 1.5. open: what the chats tab shows before 3.1, and whether 51's shell moves up. **answered: the chats tab shows only the pinned kasa chat, built in 1.4c; 51's shell with its quiet row is built in 1.4c too.**
2. **an agreed time with no published slots** (old north). who turns it into a booking, and does it go through the exclusion constraint? **answered: the host saves it as a booking, through the same constraint (3.2).**
3. **the finder's undo.** does the household hear a finder's pass (14b) only after its toast, like qa-016's host rule? **answered: yes (2.4).**
4. **a finder's own overlap.** should the database refuse one finder holding two viewings at once (qa-031 was fixed as data)? **answered: yes, a second exclusion constraint on the finder (3.2).**
5. **25's "the full picture"** expander has no content anywhere. **answered: drawn on the canvas first and re-exported before 2.6.**
6. **hebrew host screens.** 48b.he and 51.he are in english, and no hebrew host tab labels exist. who writes them, code or canvas? **closed 16 december 2026: fixed on the canvas (1797382953-54b9); no code work.**
7. **the 30-day check-in can come before move-in** (bible §12.6 keys it off match-confirmed). **answered: the check-ins count from the move-in date; shalev updates the bible (3.5).**
8. **lines written without a seed source** (qa §7.4) need a check before the phase that builds each. **answered: claude checks them at `/story-start` and brings shalev only facts and rule breaks.**
9. **a far anchor** (tau 1h 35 on foot): walking only, or a transit time? **answered: walking only in the mvp; later, walks over 20 minutes also show an approximate transit time (a [traffic] line for the bible).**
10. **canvas or code.** which governs a gap found in the build? **answered 16 december 2026: the canvas, always. a design change goes to the canvas first, is re-exported into `docs/design/`, and only then goes into code (`CLAUDE.md`, `docs/product/working-state.md` §1).**
11. **the report entry before its sheet.** behind a flag from 2.6 until 4.1 (proposed), or pull 29's sheet into 2.6, since bible §13 says never absent? **answered: keep the flag.**
12. **the names.** yuval to noam, maya to rotem, omer to tomer, mapped by role; the journey map's mapping block wasn't an input. **answered: confirmed against that block.**
13. **the leaver never shown to a finder.** the new boundary comes from the seed story and qa-056; confirm it's a bible rule. **answered: reworded to the bible (§9.1): never shown as a roommate on a household profile or card; in the shared chat the leaver appears as themselves.**
14. **1.4c.** confirm the third split, or accept a longer 1.4a. **answered: 1.4c confirmed.**

## noted, not changed

- the brief names `prototype_qa.md`, but its §7 run 2 exists only in `prototype_qa_v2.md` in the same folder; i read run 2 there. the repo should get the v2 file.
- 41's canvas phone numbers look real; the fixtures use 050-000-00xx (0.7).
- done 16 december 2026 (re-exported): `docs/design/README.md` said the §4.11 fixes are "applied in code, not here". the file is hashed in `SHA256SUMS`, so it changes on the canvas and in a re-export, not in the repo. new wording: "`docs/product/working-state.md` §4.11 lists only what has no place on a canvas: real data in place of seed values, and the real device's status bar."
- done 16 december 2026 (bible v3.3, canvas re-export): the project's bible needed two changes: §12.6's check-ins count from the move-in date (question 7), and a [traffic] line for an approximate transit time on walks over 20 minutes (question 9).
