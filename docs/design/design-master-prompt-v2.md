# kasa - design master prompt v2

**stage 6. mvp scope only. built from bible v3.1, `claude/mvp_screens_spec` and the old design, checked at source level (23 november 2026).**

this doc holds everything the design run needs: the setup, the playbook, the standing rules, one brief per page, and the check script. a design chat never reads this whole doc. it gets one section pasted in, plus a link.

---

## 0. what changed since the old run

- **claude design the site closes on 14 december 2026.** design now lives in claude as two artifact types: a **design** canvas (pages of artboards, each artboard one `.dc.html` file) and a **design system** (tokens, fonts, readme). chats on the old site are deleted at closure.
- **the old project was moved into claude on 23 november 2026.** it's the canvas "kasa design system foundation" (type "migrated design", slug `30e998bc-9f04-4b19-b25b-cb0d0d393750`). the old site copy is read-only. a backup zip went to downloads.
- **the old pages are plain html files now.** a design chat reads only the lines of the old screen it needs (line ranges in §6). no base64, no whole-page reads.
- **design inside claude is ordinary claude usage.** the old separate weekly meter may not apply, but that's unverified. on a pro plan, usage is tight either way, so the playbook is built to spend little.

---

## 1. the setup

| artifact                                       | what it holds                                                                                                                  | made in                               |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------- |
| **kasa** (design system)                       | tokens (light and dark), type (fraunces, frank ruhl libre), spacing, radius, motion, the standing rules as its readme, a cover | chat 1                                |
| **kasa mvp** (design canvas)                   | page 0 "components", then ten screen pages and the paired panels. installs the kasa design system                              | chat 2 creates it, chats 3-13 fill it |
| **kasa design system foundation** (old canvas) | the july-august design. read-only reference, never edited                                                                      | already exists                        |

**why components live in the canvas, not in the design system.** the canvas imports a component file into every screen (`<dc-import>`), so one fix reaches every screen. the design system can also carry live components, but that needs a javascript bundle, which costs a lot of usage and helps nobody: claude code builds the real react components anyway. the design system carries what every consumer needs: tokens, type and rules.

**why one canvas.** one page per journey section keeps each chat small, and one canvas keeps the components and the design system shared. the paired panels can import screens from any page.

---

## 2. the playbook

**the order.** one chat per row. never two rows in one chat.

| #   | chat                 | brief | output                      |
| --- | -------------------- | ----- | --------------------------- |
| 1   | the design system    | §3    | the kasa design system      |
| 2   | components           | §4    | the kasa mvp canvas, page 0 |
| 3   | host setup           | §5.1  | page 1                      |
| 4   | host sorting         | §5.2  | page 2                      |
| 5   | the wizard           | §5.3  | page 3                      |
| 6   | entry                | §5.4  | page 4                      |
| 7   | finder onboarding    | §5.5  | page 5                      |
| 8   | finding              | §5.6  | page 6                      |
| 9   | listing and profiles | §5.7  | page 7                      |
| 10  | chat and booking     | §5.8  | page 8                      |
| 11  | after the viewing    | §5.9  | page 9                      |
| 12  | whatsapp and safety  | §5.10 | page 10                     |
| 13  | the paired panels    | §5.11 | page 11                     |

host first, because v0 builds the host link first (working state §2c).

**the rules.**

1. **design chats run outside the kasa project.** the project's instructions make claude read the whole bible first, which wastes usage on every page. open a plain new chat.
2. **what a design chat gets:** the §3 rules block (chat 1 only), or the canvas link plus one §5 page brief. nothing else. never the bible, the specs, the journey map, this doc whole, or anything [traffic].
3. **one version per screen. no variations, no options.**
4. **one file per screen, sent one at a time**, as the design type asks. the chat doesn't screenshot, render or re-read its own work.
5. **light and dark cost one drawing.** every screen file takes a `theme` prop (`light` | `dark`). the dark artboard is a two-line file that imports the screen with `theme="dark"`.
6. **rtl costs one drawing per page.** every page carries one hebrew artboard of its main screen, `dir="rtl"`, set in frank ruhl libre, with the hebrew lines from its brief. everything else is built with logical properties (`margin-inline-start`, `inset-inline-end`, flex), so it mirrors for free.
7. **after chat 2, check your usage** (settings › usage). if the design system and components took more than about a fifth of your weekly allowance, split the larger pages (5, 6, 9) into two chats each.
8. **one look per page.** after a page lands, look at it once. put every problem in canvas comments, then fix them all in one chat. never one fix per message.
9. **small copy, spacing and color fixes never go back to design.** list them in `working state` for claude code.
10. **start a fresh chat if quality drops:** generic copy, invented names, components redrawn instead of imported, uppercase letters. don't push on in a tired chat.
11. **the check runs after every page** (§7). it reads text, so it's cheap.
12. **one place records progress: the page log in `working state` §3.** design chats never write project docs. after each page, a chat inside the kasa project runs the check and updates the log and the fixes list (§4.11).
13. **the canvas is the only copy of the design.** nothing designed lives in a chat. file names follow screen numbers, so any chat can find any screen.
14. **page chats pass every name and line as props.** page 2 left the tray showing "dana" twice because names weren't passed and a component carried another listing's text. the opener for pages 6-11 says so.
15. **components change only in the components chat.** a page chat that finds a missing or wrong component reports it; the fix happens once, on page 0, and reaches every screen.

**the opener for chats 3-13.** paste this, then the page brief.

```
work on the design canvas "kasa mvp": {canvas link}. it already has the kasa design system installed and a components page.
build page {n} "{name}" exactly as the brief below says. import components from the components page with <dc-import>, never redraw them. one .dc.html per screen, each with a theme prop (light | dark), plus a dark artboard per screen that imports it with theme="dark", plus the one hebrew rtl artboard named in the brief. one version per screen. reference lines from the old canvas are given per screen: read only those lines (read_file with offset and limit), never a whole old page. name every file by screen number and a short name: `49-host-match.dc.html`, its dark artboard `49-host-match.dark.dc.html`, the hebrew one `49-host-match.he.dc.html`. never change the components page or another page's files; if a component is missing or wrong, say so at the end instead of fixing it. when done, list the files you made, nothing else.
```

---

## 3. chat 1 - the design system

**paste this into a new chat:**

```
make a design system called "kasa" from the design system artifact type. there is no codebase: build it from the values below, exactly. one theme pair, light first. the readme is the block under "readme". no components, no bundle. end with the cover.
```

then paste everything from here to the end of §3.

### tokens

**color** (themes: light, dark)

| token          | light   | dark    | usage                                                   |
| -------------- | ------- | ------- | ------------------------------------------------------- |
| background     | #fdf8f0 | #262624 | page ground. cream by day, a living room at night       |
| surface        | #f2e9dc | #32302d | cards, sheets                                           |
| surface-raised | #ffffff | #3b3833 | raised cards, inputs, selected chips' ground            |
| text-primary   | #262624 | #ede7dc | all body and title text                                 |
| text-muted     | #8a8378 | #9c968a | captions, facts, quiet lines. check 4.5:1 on its ground |
| accent         | #e07a5f | #e07a5f | primary action, selected chip, current step             |
| positive       | #7a8450 | #8c9663 | confirmed, verified, why it fits                        |
| hairline       | #e5dccb | #454138 | dividers, card borders                                  |

shadows: warm charcoal tint (`rgba(38,38,36,0.08)` light, `rgba(0,0,0,0.28)` dark), never hard black.

**type**

- families: `fraunces` (google fonts, variable: opsz, wght 300-700, soft, wonk) for latin. `frank ruhl libre` (google fonts, variable wght 300-900) for hebrew. latin strings on hebrew screens (names, numbers, brand words) stay in fraunces.
- fraunces axes locked: soft 100, wonk 0. weights 440-560 only.
- scale:

| style    | size | line height | weight |
| -------- | ---- | ----------- | ------ |
| display  | 32   | 1.2         | 500    |
| headline | 24   | 1.2         | 500    |
| title    | 17   | 1.35        | 520    |
| body     | 15   | 1.35        | 440    |
| caption  | 13   | 1.35        | 440    |
| micro    | 11   | 1.35        | 440    |

**spacing:** space-1 4 · space-2 8 · space-3 12 (gap between cards) · space-4 16 (card padding) · space-5 20 (screen margins) · space-7 28 (section gaps).

**radius:** radius-chip 12 (chips and buttons) · radius-card 20 · radius-sheet 24 (top corners) · radius-full (avatars).

**motion:** motion-soft 480ms, `cubic-bezier(0.22, 1, 0.36, 1)`. motion-slow 640ms, same curve. no bounce, no spring overshoot.

### readme

```
# kasa

kasa is a members-only roommate and apartment matching app for tel aviv. it acts like a friend who knows the city and has great apartment connections. warm, curated, honest. boutique hospitality, never a real-estate portal.

## the laws (every screen, no exceptions)
- all lowercase. no uppercase letter anywhere: logo, headlines, buttons, labels, chips, sentence starts, acronyms.
- no em dashes. a spaced hyphen ( - ) or a new sentence.
- every color is a token. no other hex value.
- fraunces for every latin string, one face at six sizes, soft 100, wonk 0, weights 440-560. frank ruhl libre for hebrew. no sans, no inter.
- no scores, percentages, grades, stars or ratings, on anyone or anything.
- no negative label on any person. waiting states state a fact ("waiting on the household · 2 days").
- no gamification: no points, streaks, progress bars, confetti, counters. the only progress visual is the home-spec card in onboarding.
- no badge counts, no red dots, no unread numbers.
- no infinite scroll, no decks, no stacks of cards. one reveal at a time; the shortlist holds at most four.
- urgency only from true facts ("posted 3h ago", "2 viewings scheduled").
- cards in waiting states stay fully saturated. never dimmed or greyed.
- first names everywhere until the handoff screen, where full names appear for the first time.
- the club never describes itself: never "exclusive", "elite", "vip", "lucky", "chosen". "you're in" appears on the acceptance screen only.
- no ✓ glyph anywhere. selection and completion are shown by fill and color.
- touch targets 44px minimum, small chips included.
- mobile, 390 x 844 frames, iphone-style status bar. full rtl mirroring: logical properties and flex only, never hardcoded left or right.

## the feel
- generous whitespace, soft large radii, warm shadows. calm chrome. a small hand-drawn quality only in the home-spec dream house and empty states.
- photos: warm, real, slightly lived-in tel aviv apartments and candid faces. where no real photo exists, a labelled photo slot, never drawn imagery or sterile stock.
- dark mode is a living room at night: warm greys, never blue-black.
- motion is slow, smooth and soothing. everything eases in over motion-soft or motion-slow. nothing bounces, nothing pops. it should always feel like coming home.

## the voice
kasa talks like a tel avivi friend: quick, warm, human, never corporate. short lines. knowledgeable, never condescending. bad news lands honestly, with blame where it belongs. all lowercase. register:
- "this just opened near dizengoff - it's very you"
- "nothing worth your time today - i'd rather send you nothing than junk"
- "they're taking their time on this one - want me to keep it warm, or move on? your call"
- "they went with someone else for the room - happens to everyone. your slot's open, i've got more"
copy on screens comes from the page brief. never invent copy, names or numbers. a missing fact becomes a labelled placeholder.

## navigation
- a finder: home · chats · profile
- a finder who also hosts: home · chats · profile · hosting
- a host with no search of their own: hosting · chats · profile
no explore tab, no map.

## the seed cast (use only these)
- dana, 26, olah from paris, 4 months in israel, studying + working. beach person, someone's cooking at 23:00, ₪3,000-4,000 all-in, women only, english and french, hebrew "i manage, slowly". no israeli guarantor. anchors: the beach, gan meir, tel aviv university.
- lena, 26, olah from riga, still abroad. moves in 2 february; her search starts 3 january.
- daniel, 28, local, applied through a host link.
- florentin · vitruv st (vitruv 12, 2nd floor, no elevator, big shared balcony). 3br, 1 room open. ₪3,400 all-in: rent 2,950 · arnona 180 · building 70 · bills ~200. household: tomer, 27, product designer, smokes on the balcony, cooks a lot (stayer) · rotem, 25, masters student, plays bass, cat named humus (stayer) · noam, 28, moving to haifa, the leaver and the poster. shelter in the building. kitchen allergens: none of these. the landlord asks for guarantors. kasa verified · we've been here. vibe: "florentin is the city's loud little brother - street art, bars downstairs, thursday nights you'll hear. mornings are quiet and the coffee is serious."
- old north · near basel square. 4br, 2 rooms open. ₪3,900 all-in each. elevator, balcony on the street. household: yuval, 29, physiotherapist, early riser · shira, 26, startup, quiet weeknights, friday lunches. mamad in the flat. vibe: "the old north is calm streets and good bakeries - closer to the water than you think, quieter than you'd guess."
- lev hair · off king george. 3br, 1 room open, ₪4,200 all-in. renovated kitchen, tiny mirpeset, no pets. ariel, 28, lawyer · dan, 30, chef, works nights. vibe: "lev hair is everything at your feet - the market, the light rail, the noise you asked for or the noise you didn't. know yourself."
- noga · jaffa border. 3br, 1 room open, ₪3,100 all-in. rooftop, sea breeze, older building. sasha, 27, olah from moscow, illustrator · lior, 26, teacher. vibe: "noga is where tel aviv exhales - galleries, the flea market a street away, the sea close enough to smell."
- dates: the week of 30 november 2026. florentin viewing wed 2 dec, 19:00. old north viewing thu 3 dec, 18:30. member since november 2026.
```

---

## 4. chat 2 - the components page

**paste this into a new chat:**

```
make a design canvas called "kasa mvp" from the design artifact type, with the "kasa" design system installed. its first page is "components". build each component below as its own .dc.html on that page, with props for every state listed and a theme prop (light | dark), so screens can import them with <dc-import>. lay them out in labelled rows. one version each.

the old component sheet is the visual reference: the old canvas {old canvas link}, file "project/kasa foundation + components.dc.html". read only the line ranges named below (read_file with offset and limit). keep its look exactly; apply the changes listed. copy project/image-slot.js from the old canvas and use its photo slots for every photo.
```

then paste the list.

**carried over from the old sheet (light panel lines 83-656, additions 1232-1320).** keep the look; apply the change in brackets.

1. buttons: primary, secondary, quiet text (lines 88-95)
2. option chips, single and multi select (96-113) [remove the ✓; selected = accent fill]
3. kasa verified badge, true-fact chips (114-140) [remove "trusted member" and "responds fast"]
4. state chips (114-140) [the set is now: interested · considering · matched · viewing scheduled · review pending · pending their answer · waiting on the household · {2} days. "new" goes]
5. chat bubbles, friend and member (143-152)
6. home-spec card (153-184)
7. why-chip, closed and open (185-193)
8. avatar 56 / 40 / 28 (194-218)
9. review sheet (219-253) [row 2 becomes a prop: "matched the listing" for finders, "matched their profile" for hosts. add a quiet "later" text button. keep "stays between us - they never see this"; its title reads "so - how was it?" with a spaced hyphen]
10. listing card (254-392) [states as in item 4; "they saw 3 people this week · deciding" stays as a fact]
11. shortlist card, photo-forward: hero, grid, wide-compact (393-431)
12. wizard stepper (432-515) [remove the ✓; done = positive color]
13. breakdown builder (432-515)
14. recorder room checklist (432-515) [remove the ✓ and the "…"; done = positive fill]
15. host candidate card (432-515) [remove the duo flag. add marker slots: remote request · link applicant · an allergy question ("severe latex allergy · ok at yours?") · "finishing their profile"]
16. verdict card (432-515) [remove the duo card. add the candidate's own answer as a label: "wants it" / "needs a day" / "hasn't answered yet"]
17. close card with the quiet "filled elsewhere" line (432-515)
18. chat list row (516-656) [remove the locked "unlocks when a viewing is set" row]
19. inline scheduling chips (516-656) [slots: wed 2 · 19:00 / thu 3 · 17:30 / fri 4 · 11:00 / sun 6 · 18:00. booked line: "booked - wednesday 19:00 · vitruv 12, florentin"]
20. the read as prose (516-656) [buttons: "that's me" / "not quite"]
21. calendar cell and viewing row (516-656) [old north thu 3, 18:30; remove the ✓ on past rows]
22. settings row (516-656)
23. screen micro-chrome: back header, message input, labelled photo tile, status bar (516-656)
24. scout report block (1232-1320)
25. intro composer (1232-1320) [add a quiet "skip" text button. replace "first names for now - the rest comes when it's mutual" with "first names for now. full names come when you both say yes."]
26. rent breakdown (1232-1320)
27. watched criteria (1232-1320)
28. reveal card (1232-1320)

**dropped, [traffic]:** map pin and landmark chips, share card, duo verdict, duo flag, the "keep looking" why-row, the explore tab, the five-tab bar, "trusted member", "responds fast".

**new components:**

29. **tab bar, three variants:** home · chats · profile / home · chats · profile · hosting / hosting · chats · profile. icon plus label, the old bar's style.
30. **reveal actions:** "pass" (secondary) and "interested" (primary) under the reveal card.
31. **pass toast:** "passed · wait, bring it back." on surface-raised, bottom of screen, slides up over motion-soft.
32. **friend line card:** a friend bubble with two answer chips under it (used for the cluster ask, nudges, the preference prompt).
33. **swap sheet:** a bottom sheet listing unlocked shortlist cards as rows, each with "swap for this", plus a quiet "keep my list".
34. **household card:** the apartment, the people in it as avatars with first names and roles ("staying", "leaving"), the open room. a stayer who hasn't joined shows as a soft pending pill.
35. **link card:** the host link as a copyable line ("apply here: kasa.co/r/vitruv"), a copy button, an applicant count.
36. **stayer progress row:** avatar, name, "done" in positive or "hasn't opened it yet" in muted.
37. **whatsapp message frame:** a neutral phone chat frame (not whatsapp's logo or green): the kasa avatar, a message bubble, an optional link preview. for every ping.
38. **call bar:** voice and video buttons in a thread header; an in-call strip with the other person's first name and a hang-up button.
39. **derived distance row:** place, walking minutes, and a small "i measured it" caption.
40. **fact row:** label and value, for the protected space, the landlord's ask and kitchen allergens.
41. **pending-partner tag:** a small muted caption "ships once the guarantee partner signs", shown under any guarantee line.
42. **report sheet:** category chips, an optional line, "send".
43. **notice card:** a friend message with a fact list and a "reply here" text button.
44. **toggle** (added after page 1): label, optional caption, switch. for every whatsapp opt-in and settings switch.
45. **code input** (added after page 1): four spaced digits, normal and error states. for phone verification.
46. **logo** (added after page 1): the house mark and wordmark.
47. **text field** (added after page 1): label, one-line input, helper or error, optional skip.
48. **list row** (added after page 1): title, caption, trailing text action. anchors, passed list, consent list.
49. **sheet** (added after page 1): an empty bottom sheet with a title and an optional button.
50. **contact row** (added after page 1): avatar, full name, phone, call and whatsapp buttons. the handoff.
51. **photo slot** (added after page 1): a room-labelled drop zone, empty, filled and error. the wizard.

**changed after pages 4 and 5** (`step07b`): the home-spec card takes its four values and an rtl version as props; option chips fill their container instead of a fixed 420px; the sheet takes content; the whatsapp frame takes a time; the code input takes its label and error line. a date answer stays a one-option chip; phone uses the text field; acceptance keeps the normal background, so the logo needs no coral version.

**changed after pages 6 and 7** (`step09b`): the distance row takes a free value, a caption and rtl; the household card takes its people and room line; the back header takes a subtitle; settings rows and the rent breakdown fill their container, and the rent breakdown takes its lines; the avatar gets a 72 size; the reveal card takes a title, subtitle, rtl and a loading state; the reveal actions take their labels; the swap sheet takes its prompt and rows; the shortlist card takes a subtitle and an "open chat" button. new: an expander ("the full picture").

**changed after pages 8 and 9** (`step11b`): the friend line card takes 2-4 answers; inline scheduling takes its heading, slots, selection, booked line and rtl; the review sheet gets a verdict-only mode; state chips and shortlist cards get "yours" in olive; the sheet shows nested content; the pending-partner tag takes its text; the call bar takes `person`, an in-call timer, and missed and dropped states; chat bubbles get a style for the other person; the viewing row takes a place, time, status and kind; buttons can be prototype links; the tab bar gets an rtl version. **any prop holding a person's name is called `person`**, because `name` is taken by the import tag.

**changed after page 10** (`step12b`): every component's font stack becomes `fraunces, "frank ruhl libre", serif`, so hebrew letters render in frank ruhl libre; the whatsapp frame takes a header ("kasa"); the report sheet takes its title and categories; the pass toast takes any short text; settings rows take a caption.

**rtl:** one hebrew artboard of the listing card and the tab bar, `dir="rtl"`, frank ruhl libre. lines: "פלורנטין · ויטרוב" · "₪3,400" · "חדר אחד פנוי" · "בית · צ'אטים · פרופיל".

---

## 5. the page briefs

each brief lists its screens. **verdict** says how much exists: **reuse** (copy the old screen's look, apply the fix line), **revise** (the old screen is the base, the changes are listed), **new** (nothing exists). braces are real values from the seed. copy marked _(bible)_ is locked; everything else is the tone to keep, and can be tightened.

### 5.1 page 1 - host setup

old canvas reference: `project/kasa flow d - the host side.dc.html` lines 34-79 (5.1). account: noam, host-only, tab bar hosting · chats · profile.

**6 - the poster's onboarding · new.** a chat screen with the household card assembling at the top (like the home-spec). states: the fork "are you leaving, or filling a room?" (leaving / filling a room) · act 1 "different question than the one i ask renters. who do you want to come home to?" · act 2, a florentin line: "florentin's great but thursday nights are loud. the people who fit here usually like that." · act 3 "i ask your flat everything so i only send people who'd actually fit. a few minutes now saves you the forty messages." · the last-fill tap _(bible)_ "last time a room opened here, how long did it take to fill?" (under 2 weeks / 2-4 weeks / over a month) · application pending, as a line on the household card: "you can keep going. your link goes live the moment you're approved."

**6b - the leaver's path · new.** same chat. "you're the one leaving, so i won't ask about your habits. they're not who they'll live with. who's staying?" · names added: tomer, rotem · "when are you out?" · the send: "send tomer and rotem their links. they answer for themselves, takes them a few minutes." with two whatsapp share buttons and a small "you'll get pings on whatsapp" opt-in toggle · the value line _(bible)_ "someone to take your place on the lease, fast."

**6c - the stayer's link · new.** opened from whatsapp, rotem's view. states: opener "noam's finding someone for the open room. you'll be living with them, so a few questions about you. none of it is shown as yours." · acceptance and guidelines (stayer version, a sheet: "you're in." _(bible)_ plus the four guideline lines "profiles stay inside." / "numbers swap at the handoff, not before." / "show up, or say so early." / "be someone who'd make a viewing pleasant.", one "i'm in" button) · whatsapp opt-in toggle · two habit taps: "your ideal apartment at 23:00 on a tuesday:" (quiet, everyone's in their rooms / someone's cooking, music on / empty, we all have lives) and "a roommate's dishes from last night are in the sink. you:" (honestly don't notice / notice but whatever / it lowkey stresses me) · the household read "so the flat is someone cooking most nights, quiet mornings. right?" (that's me / not quite) · link expired: "this link's expired. ask noam for a fresh one."

**43 - household setup · revise** (from 5.1). changes: the household card shows tomer and rotem as staying, noam as leaving; rotem "done", tomer pending ("tomer hasn't joined yet. the link sorts on dealbreakers until they do."); no "admin" or "confirming" tags; no subscription or payer anywhere; the open room "that's the room kasa fills".

**48b - the host link · new.** the hosting tab appears here, active. states: not live yet, listing what's missing ("approval · the dealbreakers") · live: "your link's live. paste this into your post: apply here kasa.co/r/vitruv. i'll sort everyone who comes through it." with the link card · applicants so far ("{19} through your link") · stayer progress rows · sorting note: "sorting on dealbreakers only until tomer does his part." · thin: "nobody through the link yet. that's normal the first day."

**48c - the link intake, applicant side · new.** daniel's view, opened from a facebook post. states: opener "this is noam's room in florentin. a few quick questions so they see you properly instead of in a pile of forty messages." · one dealbreaker tap ("smoking at home:" i smoke / fine around me / balcony only please / dealbreaker) and one habit tap · phone verification (code entry) and its error "that code didn't work. new one's on its way." · whatsapp opt-in toggle · submitted "done. they'll see you, one at a time, in order of fit. i'll tell you either way." · invited "the florentin flat wants to meet you. finish the rest of what i ask everyone and i'll open the chat with them."

**rtl artboard:** 48b live. lines: "הלינק שלך באוויר. תדביקו את זה בפוסט: להגשה כאן kasa.co/r/vitruv. אני אמיין את כל מי שמגיע דרכו." · "19 הגיעו דרך הלינק".

### 5.2 page 2 - host sorting

reference: flow d lines 144-182 (5.4), 183-242 (5.5), 243-279 (5.6); `project/kasa flow c - match + review + handoff.dc.html` lines 157-203 (4.9, for screen 53).

**49 - host match · revise** (from 5.4). one finder at a time. changes: dana's intro is real: "hi! i'm dana. i cook a lot and i'm out most days. your balcony looks like my kind of place."; remove the duo "next" line; markers: dana none, daniel "link applicant" and the allergy question "severe latex allergy · ok at yours?", lena "remote request · still abroad"; a stayer's pass visible: "rotem passed on this one". states: default · invited, a link applicant: "invited. daniel's finishing their profile. the chat opens the second they're done." · a stayer's pass ending an invite before booking: "rotem passed on daniel, so i've let him know. nothing was booked yet."

**49b - the preference prompt · new.** friend line card on the hosting home: _(bible)_ "3 strong applicants this week smoke on the balcony. still a hard no?" (keep it / open it up).

**50 - host pass confirmation · new.** after pass: "passed. i'll tell them plainly. next one's ready when you are."

**51 - host dashboard · revise** (from 5.5). changes: status line "live in kasa · kasa verified"; pipeline "{4} matched and waiting. {2} viewings this week."; the tray: dana "wants it", daniel "needs a day", each with "invite them in / went another way"; the leaver's line in the tray, noam's view: "this one's tomer and rotem's call. they'll be living with them."; no duo; tab bar hosting · chats · profile. states: default · thin: "nobody waiting right now. that's the week, not the room. i'm still matching and i'd rather bring you three right people than thirty." · link live, listing not finished: a quiet row "your listing isn't in kasa's matching yet. finish the walkthrough to add it."

**52 - the review gate · new.** where the next candidate would be: _(bible)_ "first tell me how the last two went, then i'll show you who's next." with two short review rows to open. the tray, chats and calendar stay usable.

**53 - host review sheet · revise** (from 4.9). two artboards: the whatsapp message frame "how was dana on wednesday? ten seconds: {link}", and the sheet with row 2 "matched their profile / small surprises / not as described". no verdict at the end.

**54 - per-slot close · revise** (from 5.6). "filled! who's moving in?" _(bible)_ opens onto the tray faces; one tap on a face; "filled elsewhere" as quiet text. remove the duo face and "match confirmed, listing closed". second state, old north with 2 rooms: "one down. the other room's still live."

**55 - post-close · new.** "that's the room. the three of you are set. if anyone moves out down the line, tell me and i'll start from here." noam's version adds: "you're off the hook. once the landlord swaps your name for dana's on the lease, you're done."

**rtl artboard:** 51 with the tray. lines: "4 מתאימים ומחכים. 2 צפיות השבוע." · "רוצה את זה" / "צריך יום" · "להזמין להיכנס" / "הלכנו על מישהו אחר".

### 5.3 page 3 - the listing wizard

reference: flow d lines 80-114 (5.2), 115-143 (5.3).

**45 - the wizard, five steps · revise** (step 2 from 5.2; steps 1, 3, 4, 5 new). stepper: photos · rent & bills · attributes · capacity · viewings.

- step 1, photos by room: living room, kitchen, room, shower, each a photo slot with a count; error "that looks like the kitchen, not the shower. try again?"
- step 2, rent and bills: the old 5.2, unchanged apart from the stepper.
- step 3, attributes: verified (balcony, elevator, furnished, aircon, laundry, storage) as chips marked "checked in the video"; the dealbreakers, all mandatory: pets and which, smoking and where, languages at home, gender of the household, kosher kitchen, step-free access, kitchen allergens (peanuts / tree nuts / sesame / fish or shellfish / none of these), the protected space (mamad in the flat / protected space on the floor / shelter in the building / none), what the landlord asks of a new tenant (guarantors / a promissory note / a deposit or bank guarantee / nothing extra / i'll ask the landlord). one why-chip open: _(bible)_ "a lot of the people looking are new here and have no israeli guarantor. i need to know if your landlord will want one." pending landlord state: "no rush. the listing waits for that one answer, the link keeps sorting."
- step 4, capacity: rooms open (1 / 2 / 3); for 2+, _(bible)_ "together or separately - either is fine / prefer a pair / one at a time".
- step 5, viewings: weekday-evening slots as chips: "mon · 19:00" / "tue · 19:30" / "wed · 19:00" / "thu · 18:30", the first three selected.
- no proximity field anywhere. one quiet line under the address: "i work out the walk to the beach myself, from the address."

**46 - verification failure · new.** _(bible)_ "i didn't see the balcony in the walkthrough. film it and i'll put it back on." (film it / go live without it) · after going live: "going live without it. it's just not on the listing until i've seen it."

**47 - the recorder · revise** (from 5.3). changes: checklist without ✓ (done = positive fill); add "mamad" to the checklist with the prompt "film the mamad door"; a hint "kitchen next. open the fridge, they'll ask."; upload failed: "upload stopped. it's saved on your phone. try again?"

**48 - the listing enters kasa's matching · new.** "your flat's in kasa's own matching now, not just your link. i'll bring you people one at a time, only the ones who fit. nobody's browsing you." · with matches: "{4} people already fit it. first one's waiting." no views, saves or counts beyond that.

**rtl artboard:** step 3. lines: "מה בעל הבית מבקש מדייר חדש?" · "ערבים / שטר חוב / פיקדון או ערבות בנקאית / שום דבר נוסף / אשאל את בעל הבית".

### 5.4 page 4 - entry

reference: `project/kasa flow a - welcome + onboarding.dc.html` lines 34-60 (4.1), 378-403 (4.4); `project/kasa flow e - supporting surfaces.dc.html` lines 315-358 (6.5).

**1 - welcome / apply · revise** (from 4.1). changes: under the logo, the lead _(bible)_ "every flat is real. every person is real."; two pitch lines, one per path: _(bible)_ "the search you can run before you land." and "fill the room without 40 messages."; three paths kept (invite code / someone can vouch for me / apply); phone verification step; whatsapp opt-in toggle. states: bad code "that code's been used or doesn't exist. got another, or want to apply straight?" · closed area _(bible)_ "not open in jaffa yet - i'll tell you the day it is."

**2 - application pending · new.** _(bible)_ "a person reads every application. usually within a few hours." · past a day: "this one's taking me longer than it should. that's on me, not you." no queue number, no countdown.

**2b - the honest decline · new.** _(bible)_ "kasa's for people looking for a home or a roommate. this account looks like it's here for something else. if i got that wrong, reply here and a person will look." with a reply field · after replying: "a person will look."

**4 - invites · revise** (from 6.5). changes: "you've got 3 invites"; the weight, once _(bible)_ "your name goes on this one."; remove "they'd be lucky" and "kasa is members-only - a vouch is the door"; the share preview "dana vouched for you on kasa. it's how i found my place."; an "ask for more" button and its not-yet state _(bible)_ "you've got two out that haven't joined yet. once they're in, i'll give you more."; vouch history kept.

**10 - acceptance · revise** (from 4.4). changes: _(bible)_ "you're in." and "member since november 2026" (drop "one of ours"); add the one-screen guidelines and one "i'm in" button: "profiles stay inside. numbers swap at the handoff, not before. show up, or say so early. be someone who'd make a viewing pleasant."

**rtl artboard:** 1. lines: "כל דירה אמיתית. כל אדם אמיתי." · "קוד הזמנה" · "מישהו יכול לערוב לי" · "להגיש בקשה".

### 5.5 page 5 - finder onboarding

reference: flow a lines 61-118 (beats 1-3), 119-171 (beat 11), 172-228 (beat 14), 229-289 (beat 24), 290-344 (the read), 345-377 (count and door).

**5 - the onboarding conversation · revise** (from 4.2 and 4.3's read). every artboard keeps the home-spec card on top. changes: em dashes become spaced hyphens. artboards:

1. beats 1-3 (from the old): add the tap "where are you right now?" (in israel / abroad).
2. abroad branch, lena: "when do you land?" with a date chip "20 january", and "how long is your temporary place?" (under 2 weeks / 2-4 weeks / longer), answered "2-4 weeks"
3. the pair tap: "searching alone or with someone?" answered "with someone", then _(bible)_ "pairs are coming. for now you each search solo and i'll flag flats with two open rooms."
4. the credential drop (from beat 11): keep the line, change nothing else.
5. **act 3, its own screen, new:** _(bible)_ "okay - now the real questions. i ask everything so i never waste your evening on the wrong flat. a few minutes of honesty, i handle the rest." then _(bible)_ "no wrong answers here - i'm not judging, i'm matching. lie to me and you get roommates you hate."
6. a habit tap (from beat 14).
7. the language chain: "languages you speak well:" multi (hebrew / english / russian / french / other), then _(bible)_ "a whatsapp group in hebrew for the apartment - bills, plumber, drama. you:" (totally fine / i manage, slowly / honestly, prefer not).
8. the protected space: "a protected space at home:" (must have a mamad in the flat / a shelter close by is enough / don't mind).
9. severe allergies (replaces beat 24's allergy row): _(bible)_ "anything you're seriously allergic to?" multi (cats / dogs / peanuts / tree nuts / sesame / fish or shellfish / something else / nothing) with the why-chip open: _(bible)_ "if someone's allergic to something in the flat, i need to know before i send them over." second state: "something else" open as one optional line, and the rejection _(bible)_ "i can only use real allergies here."
10. the guarantee answer: _(bible)_ "an israeli guarantor for the lease:" (i have one / i don't), why-chip open with _(bible)_ "most landlords want one from everyone on the lease. if you don't have one, i'll sort it through a digital guarantee instead." plus the pending-partner tag.
11. background, opt-in: "where did you study?" (a short text field, or skip), why-chip _(bible)_ "if you share something with someone, i'll tell you. it never hides anyone from you."
12. the read (from the old): "got it - beach mornings, a kitchen with people in it, french and english at home while your hebrew warms up. did i get you right?" (that's me / not quite). **new state:** "not quite" open: "then fix me. one line." with a one-line field.
13. the true count: _(bible)_ "i've got 14 places you'd like - 3 look really right." thin variant: _(bible)_ "give me until tonight - i don't show junk."

**8 - the door, the free welcome · revise** (from 4.3's door half). remove the price, the button price, "two weeks", the broker line and "kasa remembers". the line _(bible)_ "it's on me while this area fills up." and one button "show me". no "you're in". abroad variant, once, under it: "one more thing, since you're still abroad: if you want someone there for you, i can send a scout to see flats in person. tell me here and we'll sort it on whatsapp."

**8c - the abroad parking line · new.** lena. _(bible)_ "rooms here go up 2-4 weeks out. i start on the 3rd." with "i start on the 3rd" as the last line, and a state where one listing still fits her dates and reveals. second artboard, the whatsapp ping: "it's the 3rd. i've started. first ones are in."

**rtl artboard:** act 3. lines: "אוקיי, עכשיו השאלות האמיתיות. אני שואלת הכל כדי לא לבזבז לך ערב על דירה לא נכונה. כמה דקות של כנות, את השאר אני סוגרת."

### 5.6 page 6 - finding

reference: `project/kasa flow b - shortlist + listing + scout.dc.html` lines 35-96 (state 1), 97-148 (state 2), 149-191 (state 3), 192-229 (reveal), 230-284 (state 5).

**14 - the reveal · revise** (from 4.5 state 4). one full-bleed card, nothing behind it, no queue count. remove "settling into your shortlist" and "take a look". the friend's line above: "quiet mornings like yours, and 6 minutes from the beach you asked about." then the card (lev hair), then the reveal actions (pass / interested). states: default · all slots locked _(bible)_ "you've got three viewings this week. i'm holding two good ones for when you surface." · a photo that hasn't loaded: the card waits as a soft surface.

**14b - the pass toast · new.** over the reveal: _(bible)_ "passed · wait, bring it back."

**15b - the cluster ask · new.** friend line card in the chats thread: _(bible)_ "you've passed 4 in a row over ₪4,500. is your real ceiling lower than you told me?" (yes, update it / no, keep going). after yes: "done. ₪4,500 is the line now." with a quiet "undo".

**16 - the swap prompt · new.** the swap sheet over the reveal: "you're holding four. want this one instead of one of them? i'm leaving the ones with plans alone." rows: considering and interested cards only.

**17 - the first session · new.** two artboards: a reveal mid-sequence (the reveal's look, no counter), then the cadence line as the last friend message: _(bible)_ "that's everything i'd saved up for you. from here it's as they come. i'll text you the second something's right, and quiet days are real days, not me sleeping."

**18 - the shortlist · revise** (from 4.5 states 1, 2 and 5). changes: four cards maximum; the header line "3 look really right · quality over noise" goes, replaced by "your shortlist" alone; the closing line "that's everything worth your time · the list ends here" stays; new state chips (interested, matched); a matched card carries a chat entry ("open chat"); tab bar home · chats · profile. states: full, four (from state 1) · two (from state 2) · waiting (from state 5, unchanged copy) · empty: "nothing here until you say yes to something. that's the point."

**19 - the empty state · reuse** (from 4.5 state 3). fix: delete the "one idea, friend to friend / loosen the budget by ₪300 / widen to ₪4,300" block; header "nothing worth your time today"; new tab bar.

**rtl artboard:** 14. lines: "בקרים שקטים כמו שאת אוהבת, ו-6 דקות מהים שביקשת." · "לב העיר · ליד קינג ג'ורג'" · "לא בשבילי" / "מעניין אותי".

### 5.7 page 7 - listing and profiles

reference: flow b lines 285-378 (4.6), 379-409 (4.6b), 410-457 (4.7); flow e lines 266-314 (6.4).

**22 - anchors · new.** from profile. "the places you actually care about. everything i measure, i measure from here." list: the beach, gan meir, tel aviv university, each removable; "add a place" opens a search field. error: "i can't find that one on the map. try the street name?"

**23 - listing detail · revise** (from 4.6). keep the order and look. changes: em dashes out; after the street block, a "how far, really" section of derived distance rows: the beach 14 · gan meir 11 · tel aviv university 28 · light rail 6 · bus 2 · supermarket 3 · nearest public shelter "in the building", with the line "i measured it, nobody typed it."; fact rows: protected space "shelter in the building" · kitchen allergens "none of these" · the landlord asks "guarantors"; under it, dana's worth-knowing line _(bible)_ "the landlord wants a guarantor. you don't have one - a digital guarantee covers it, and i'll set it up." plus the pending-partner tag; household: tomer and rotem only, noam never; "one room open" stays. cta "i'm interested".

**24 - the intro composer · reuse** (from 4.6b). fix: the composer component as updated (skip button, the new first-names line).

**25 - the scout report · revise** (from 4.7). keep both sections, equal weight. changes: add two callbacks to "why it fits": "shira studied at tau too" and "noa vouched for both of you"; add the guarantee worth-knowing line and pending-partner tag; keep "the full picture" as a quiet expander.

**26 - own profile · revise** (from 6.4). changes: rows for anchors, invites (3 left), start hosting, passed this week, settings; the read with "that's me / not quite" (replaces "still me"); "how others see you" kept with the line "this is roughly what a flat sees about you. no score, just the fit."; remove "hosting lives here until a listing goes live"; tab bar home · chats · profile.

**26b - the passed list · new.** from profile. "your last week of passes. bring any of them back." rows with "bring it back"; one row filled: "this one's filled." (no button). empty: "no passes this week."

**rtl artboard:** 23, the distances section. lines: "כמה רחוק, באמת" · "הים 14 דק'" · "רכבת קלה 6 דק'" · "מקלט: בבניין" · "מדדתי בעצמי, אף אחד לא הקליד את זה."

### 5.8 page 8 - chat and booking

reference: flow e lines 33-85 (6.1a), 86-127 (6.1b), 128-171 (6.1c), 172-220 (6.2); flow c lines 35-73 (4.8a), 74-126 (4.8b).

**31 - chat list · reuse** (from 6.1a). fix: remove the locked "noga · unlocks when a viewing is set" row and the "the rest open with a viewing" header line; new tab bar.

**32 - chat thread · revise** (from 6.1b and 6.1c). changes: at the top, once: "numbers swap when you both say yes. until then, everything's here."; header "chat opened - it's mutual" replaces "chat unlocked"; after booking, the call bar in the header; slots and booked line from the components; second artboard, a typed phone number sent like any message (no warning, no masking).

**32b - the in-chat call · new.** states: in call (voice), "tomer · 2:14" with a hang-up button · missed: "tomer tried you. call back?" · dropped: "the call dropped. try again, or just message."

**33 - the calendar · revise** (from 6.2 and 4.8b). changes: december 2026, wed 2 (florentin 19:00, address revealed) and thu 3 (old north 18:30); past rows without ✓; a scout row for lena: "thu 10 · 18:00: a kasa scout's seeing old north for you. report the same evening." marked "booked by kasa"; a "didn't happen" row and a "you two remember it differently" row as quiet facts.

**33b - viewing type at booking · new.** after a slot is tapped: "how are you seeing it?" (in person / live video with them). lena's version leads with live video. the host's view of a live video booking: "lena's joining by video thu 10, 18:00. she's still abroad. one of you walks her through on the call."

**34 - mutual match · revise** (from 4.8a). changes: headline "you're both in."; line "here's when they're free, pick one and it's booked. or just say hi first." with a "say hi" text button that opens the chat; keep "the address unlocks once it's booked"; host side, second artboard: "you're both in. they can see your slots and the chat's open."

**rtl artboard:** 34. lines: "שניכם בפנים." · "ככה הם פנויים, תבחרי אחת והיא סגורה. או פשוט תגידי היי קודם."

### 5.9 page 9 - after the viewing

reference: flow c lines 127-156 (4.8c), 157-203 (4.9), 261-307 (4.10), 308-355 (4.11), 356-403 (4.11b).

**35 - did it happen · revise** (from 4.8c). changes: the question "did wednesday happen?" (it happened / it didn't); second state after "it didn't": "who couldn't make it?" (me / them / we moved it together) and "want another go? here's what's free." with slots. a host-side artboard with the same prompt.

**36 - the dispute · new.** "you two remember wednesday differently. i'm not going to guess, so it counts for nobody. a person here has a note of it." the card shows "matched" again, with "book again" and "move on".

**37 - review and verdict · revise** (from 4.9). changes: row 2 for finders "matched the listing"; the "later" button; drop the keep-looking why-row entirely; after "let's do it": "sent. you're in their tray now. i'll tell you the second they answer." second artboard, scout-visit version for lena: the verdict beat alone, under "the scout's report is in your whatsapp."

**39 - need a day, 48 hours on · new.** friend line card: "you said you needed a day on vitruv, and it's been two. they're waiting on you. want it, or should i tell them you're out?" (want it / tell them i'm out).

**40 - the hanging verdict · new.** finder version _(bible)_: "the florentin household is still waiting on you. want me to tell them you need time, or should i let this one go?" (tell them / let it go). household version: "dana is still waiting on your answer. want me to tell her you need time, or that you went another way?" what the other side hears after "tell them": "they need a little longer. they told me so, which counts."

**41 - the handoff · revise** (from 4.10). changes: first a name ask sheet: "your full name, the way you want them to see it. the landlord will need it for the lease." then the screen: "that's a yes from both of you. here's tomer levi and rotem cohen. the room is yours." with each full name, number, call and whatsapp; the guarantee line "the landlord will want a guarantor from you. i'm setting up the digital one now, you'll hear from me today." plus the pending-partner tag; a small whatsapp opt-in toggle if not given. household artboard: "that's a yes. here's dana moreau. i'll get out of the way."

**42 - the closing moment · revise** (from 4.11 and 4.11b). changes: remove the three resource cards and "they'd be lucky". order: "you're home. go unpack." then _(bible)_ "you're home. know someone still searching? you've got 3 invites. your name goes on them." with "share an invite", then "i'll check in on whatsapp in a month. otherwise, welcome home." last state, folded from 4.11b: home after the search, the card marked "yours" in positive, "it's quiet here on purpose.", without the guides line.

**rtl artboard:** 42. lines: "את בבית. לכי לפרק ארגזים." · "יש לך 3 הזמנות. השם שלך הולך עליהן."

### 5.10 page 10 - whatsapp and safety

reference: flow e lines 415-481 (6.7, copy only), 566-620 (6.10).

**28 - notifications on whatsapp · new.** one whatsapp message frame per ping, stacked as separate artboards: "something just came in that fits. have a look." · "2 new since last night, one's interesting." · "florentin, today 19:00. address is in the app." · "florentin answered. open it." · host: "a strong one just applied for your room." · the in-app line when pings are off: "pings are off, so i'll keep everything here."

**29 - report and block · new.** entry as a quiet text row "something wrong here?" on a profile; the report sheet: "tell me what happened. a person here reads this. it never goes to them and never goes public."; sent: "a person has it."; block: "blocked. they can't reach you and won't be told why."

**30b - the review notice · new.** notice card: "two viewings this month didn't happen on your side: tue 1 and sun 6. a person's looking at your account. if i got this wrong, reply here."

**59 - settings · revise** (from 6.10). changes: language "hebrew · english" only; remove membership and searching together; add "whatsapp pings" with its toggle state, and "privacy & consent" opening a list: "everything sensitive you told me, and why i asked. take any of it back." with rows (kosher, allergies, guarantor, background) each with "take it back"; keep city and guidelines; sign out stays plain text.

**rtl artboard:** 59. lines: "שפה · עברית" · "עיר · תל אביב" · "התראות בוואטסאפ" · "פרטיות והסכמה" · "התנתקות".

### 5.11 page 11 - the paired panels

nothing new is drawn. each panel imports existing screens side by side, finder left and household right in ltr, on one timeline with a title note. make each a prototype flow (finder screen → household screen → next moment) so it plays.

- **p1 interest:** 24 composer → 49 host match (dana's card) → 50 pass confirmation and the finder's pass line "the florentin household went another way on this one. happens to everyone. your slot's open again and i'm still looking."
- **p2 mutual match:** 34 both sides → 32 thread opening.
- **p3 booking:** 33b → 33 calendar (address) → 32 with the call bar.
- **p4 post-viewing:** 35 both sides → 36 dispute.
- **p5 verdict:** 37 "let's do it" → 51 tray, dana "wants it".
- **p6 handoff:** 41 both sides → 42 and 55.

---

## 6. the old canvas line map

old canvas: `kasa design system foundation`, slug `30e998bc-9f04-4b19-b25b-cb0d0d393750`. light panel lines only; the dark panels repeat them.

| old page file                                               | screens and lines                                                                                                                        |
| ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `project/kasa foundation + components.dc.html`              | tokens 33-82 · light components 83-656 · approved additions 1232-1320                                                                    |
| `project/kasa flow a - welcome + onboarding.dc.html`        | 4.1 34-60 · beats 1-3 61-118 · beat 11 119-171 · beat 14 172-228 · beat 24 229-289 · read 290-344 · count and door 345-377 · 4.4 378-403 |
| `project/kasa flow b - shortlist + listing + scout.dc.html` | 4.5 state 1 35-96 · state 2 97-148 · state 3 149-191 · reveal 192-229 · state 5 230-284 · 4.6 285-378 · 4.6b 379-409 · 4.7 410-457       |
| `project/kasa flow c - match + review + handoff.dc.html`    | 4.8a 35-73 · 4.8b 74-126 · 4.8c 127-156 · 4.9 157-203 · 4.10 261-307 · 4.11 308-355 · 4.11b 356-403                                      |
| `project/kasa flow d - the host side.dc.html`               | 5.1 34-79 · 5.2 80-114 · 5.3 115-143 · 5.4 144-182 · 5.5 183-242 · 5.6 243-279                                                           |
| `project/kasa flow e - supporting surfaces.dc.html`         | 6.1a 33-85 · 6.1b 86-127 · 6.1c 128-171 · 6.2 172-220 · 6.4 266-314 · 6.5 315-358 · 6.7 415-481 · 6.10 566-620                           |

every old screen uses inline styles only, so a line range renders on its own. photos use `image-slot.js` drop zones; several old photos came from outside sites and may not show in claude, so new screens use labelled photo slots.

---

## 7. the check, after every page

run it in any chat with the artifact tools (or in claude code, on downloaded files). it costs no design work: it reads text.

1. `list_files` on kasa mvp, then `read_file` with `paths` for the page's `.dc.html` files.
2. run this on the saved files:

```python
# kasa page check. usage: python3 check.py file1.dc.html file2.dc.html ...
import re, sys, html
tokens = {"#fdf8f0","#262624","#f2e9dc","#32302d","#ffffff","#3b3833","#ede7dc",
          "#8a8378","#9c968a","#e07a5f","#7a8450","#8c9663","#e5dccb","#454138"}
banned = ["exclusive","elite","vip","lucky","chosen","five","two weeks","%","★","✓",
          "explore","trusted member","responds fast","looking together"]
for path in sys.argv[1:]:
    src = open(path, encoding="utf-8").read()
    body = re.sub(r"(?s)<script.*?</script>|<style.*?</style>", "", src)
    body = re.sub(r"\{\{.*?\}\}", " ", body)
    text = html.unescape(re.sub(r"<[^>]+>", " ", body))
    problems = []
    if any(ch.isupper() for ch in text): problems.append("uppercase in visible text")
    if "\u2014" in src: problems.append("em dash")
    for hx in set(h.lower() for h in re.findall(r"(?i)#[0-9a-f]{6}\b", src)):
        if hx not in tokens: problems.append("off-token color " + hx)
    low = text.lower()
    for w in banned:
        if w in low: problems.append("banned: " + w)
    if "you're in" in low and "acceptance" not in path and "stayer" not in path:
        problems.append("you're in outside acceptance")
    if "theme" not in src: problems.append("no theme prop")
    print(path, "ok" if not problems else problems)
```

3. by hand: every screen in the brief exists, has a dark artboard, and the page has its hebrew artboard. names come only from the seed cast.

the script flags candidates, not verdicts: "five" can sit inside a word, and "explore" is legitimate in no mvp screen, so any hit gets a look.

---

## 8. what goes to claude code, not back to design

- copy tightening, spacing, color and alignment fixes found after a page lands.
- the real react components, built from the canvas files and the design system tokens.
- motion: the transitions named in the readme, implemented in code.
- hebrew copy for every screen beyond the one rtl artboard per page, written per language (bible §14).
- real photos and real photographer credits.
- the guarantee lines stay behind a flag until the partner signs (bible §22.17).
