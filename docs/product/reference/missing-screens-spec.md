**for the mvp, `claude/mvp_screens_spec` supersedes this document. it stays in place as the full-scope record written against bible v2.4.**

# the missing-screens spec - stage 5

**companion to bible v2.4.** the bible holds the decisions; this document holds the constraints each missing screen has to satisfy. it is not a design brief and it does not describe how anything looks. stage 7 writes the brief; this is the set of things that brief cannot get wrong.

**what it covers:** every screen the current claude design workspace lacks, assembled from `working_state` §4.4 (coverage gaps), §4.5 (never existed in any version), §4.6 (created by stage 1), plus the four beats stage 4 created, plus five additions argued in §1.3. forty-two briefs.

**what it deliberately does not do:** resolve anything the bible left open. where the bible is silent or contradicts itself, the brief says so and the item goes to §7. parked is better than guessed, and a guess written in a spec is indistinguishable from a decision six weeks later.

---

## 0. how to read a brief

every brief carries the same six fields and nothing else.

| field          | what it holds                                                             |
| -------------- | ------------------------------------------------------------------------- |
| **fires**      | when the screen appears, and what state precedes it                       |
| **carries**    | load-bearing content only. if the screen works without it, it is not here |
| **copy**       | paste-ready, in the friend's voice. lowercase, no em dashes, and true     |
| **never**      | the prohibition, with the bible section that forbids it                   |
| **answers to** | the bible sections the screen is accountable to                           |
| **paired**     | the counterpart, where the moment has two sides                           |

**braces mark computed slots.** `{florentin}`, `{3}`, `{wednesday 19:00}`. every braced number is computed at render and is real, per §18.2 and coach spec §3.3. a braced slot that cannot be computed means the line does not appear.

**the copy is a constraint, not a suggestion.** where a line already exists in the bible or a companion, it is quoted and marked _(bible-given)_ or _(spec-given)_. those are locked. lines written here for the first time are marked _(new)_ and are the recommended wording, not the only possible one. tone is the constraint; the words are the proposal.

---

## 1. the set

### 1.1 what is briefed

| group                                      | briefs    | source                                 |
| ------------------------------------------ | --------- | -------------------------------------- |
| **§3 - the seven paired handshake panels** | p1 to p7  | bible §19, paired rendering            |
| **§4 - the host journey**                  | h1 to h11 | working_state §4.4, §4.5, §4.6         |
| **§5 - the screens stage 1 created**       | f1 to f10 | working_state §4.6                     |
| **§6 - safety, entry, and edge states**    | s1 to s14 | working_state §4.4, §4.5, plus stage 4 |

### 1.2 what is not briefed, and why

| item                                                                                                                                                   | disposition                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **dark mode in flows d and e**                                                                                                                         | not a screen. a rendering gap. routes to stage 7 as a foundation obligation                                                                                                |
| **the tab bar change**                                                                                                                                 | not a screen. a foundation-level edit propagating to every screen in every flow. routes to stage 7                                                                         |
| **video walkthrough recorder**                                                                                                                         | exists in flow d 5.3 and survives stage 1 intact. only the mechanical fix at working_state §4.3.4 applies                                                                  |
| **landlord setup conversation** (§19.7)                                                                                                                | **deferred to the rails design stage.** §22.11 parks which tenant filters are legally permissible, which is the load-bearing constraint. a brief written now guesses at it |
| **homeowner dashboard variant** (§19.56)                                                                                                               | same deferral, same reason                                                                                                                                                 |
| **contract flow, rent rails view** (§19.57, 58)                                                                                                        | rails vertical. designed now in the bible, not screened now                                                                                                                |
| **the whatsapp check-in and the annual household ping**                                                                                                | not app surfaces (§12.6). their opt-in capture is flagged at §7.6                                                                                                          |
| **welcome/apply, invite screen, acceptance, chat list, calendar, scout report, share card, notifications, settings, own profile, listing detail body** | exist in the workspace and are not changed by stages 1 to 4                                                                                                                |

### 1.3 the five additions, argued

these are not in working_state's three lists. they are added because stage 1 or stage 4 created them and nobody wrote them down.

1. **the shortlist lifecycle (f5).** §4.6 records the reveal as a new commit gate but not the surface it feeds. the lifecycle went from five undifferentiated states to six with a locked/unlocked rule, and stage 4 added _pending their answer_ with copy attached. §4.3 fixes 5 and 6 both land on it. every other brief in this document uses locked/unlocked as vocabulary.
2. **the map toggle on home (f7)** and **3. anchor management in profile (f8).** working_state §4.2 files explore under _resolved by stage 1, not a defect_ and stops. the resolution created two surfaces that never existed. flow e 6.3 is a placeholder for a deleted tab, so there is nothing to fix and something to write.
3. **listing goes live (h6).** §19 screen 48. the moment the fourth tab appears, and the single highest-risk copy moment on the host side, because it is where every other marketplace hands the supply side a view counter.
4. **the package's 90-day return state (s13).** completion spec §8.1 keeps the package reachable on the member's own profile for 90 days and §6.4 places the members'-list ask there and nowhere else. a live surface with sharp prohibitions, existing in no flow.
5. **the screenshot prompt (s14).** §5.2 specifies the interstitial that offers the share card. flow e 6.6 has the card, not the offer.

### 1.4 why the host journey is written first

r2 is the highest-priority product risk and it is a supply-side design risk, which has a consistent history in this vertical.

airbnb's 2010 inflection was supply-side investment, not demand-side design: the founders rented a camera and photographed listings themselves, which became the professional photography program. kasa's concierge assist (§9.2) is the same instrument aimed at the same problem. uber ran the opposite experiment for years, shipping a driver app visibly worse than the rider app, and paid for it in organised supply-side hostility. roomly, which the bible already names, failed on a third axis: everyone saw everything, so neither side was curated at all.

**the pattern: the side that generates the inventory is the side that gets under-designed, and it is never recoverable cheaply.**

within group 1, the seven paired panels come before the host-only screens. the host's benefit is only ever visible at a handshake, and completion spec §4 already reached the same conclusion from the other direction: design the host's close flow as the primary driver and the finder's as the response. that instruction is handshake-derived. host-only surfaces written before the handshakes get written against an imagined payoff.

---

## 2. the vocabulary every brief assumes

fixed once here so no brief restates it.

### 2.1 the shortlist card lifecycle

per §8.1, with the two gaps this document flags.

| state                   | locked  | what it means                                                                                               |
| ----------------------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| interested              | no      | the member tapped interested at the reveal. the intro is composed or skipped                                |
| considering             | no      | the member is holding it, nothing scheduled                                                                 |
| viewing scheduled       | **yes** | a named person expects them somewhere at a time                                                             |
| review pending          | **yes** | a confirmed viewing is awaiting the review sheet                                                            |
| pending their answer    | **yes** | the finder said _let's do it_, the household has not answered                                               |
| resolved                | n/a     | the slot opens                                                                                              |
| **passed by household** | **gap** | no state exists for a host pass at the pre-viewing consent gate. see §7.1                                   |
| **disputed**            | **gap** | §11.2 makes the viewing elo-neutral and voids both reviews. what happens to the card is unwritten. see §7.2 |

**the locked rule (§8.1).** a card is locked once a named person is involved. locked cards are never offered in a swap and kasa never proposes cancelling one. the member can always cancel; only kasa's suggestion of it is forbidden.

### 2.2 the three trust tiers (§9.2)

**derived** - computed from the address, uneditable, exact. **verified** - host-claimed, confirmed against the mandatory video or labeled photos, private failure state. **declared** - only the host can know it, corrected only by the review stream. the mandatory dealbreaker set is tier 3 and carries no "prefer not to say."

### 2.3 the mirror rule (§9.2)

no finder question exists without a listing field that answers it. every finder dealbreaker maps to exactly one mandatory tier-3 field. any brief that adds a finder question adds a wizard field in the same breath.

### 2.4 the paired-panel rule (§19)

seven moments have both sides live at once: interest, mutual match, booking, chat opening, post-viewing, the verdict, match-confirmed. each is one brief with two halves on one timeline. a handshake designed from one side is how marketplaces ship asymmetries nobody notices until beta.

### 2.5 house style, non-negotiable

lowercase everywhere. no em dashes. no uppercase in any copy line including proper nouns. real integers only, never "a few" or "several." no percentage, score, grade, star, or negative public label anywhere in this document's output (§21).

---

## 3. the seven paired handshake panels

one brief per moment, both sides. these are written first because they define what the host is being asked to do and what they get for it, and every host-only surface in §4 is accountable to them.

### p1 - interest, the intro, and the host's consent gate

**fires.** finder taps _interested_ on a reveal (§8.1). precedes: the reveal card, and the swap prompt if the shortlist was full. host side fires when the interest reaches the candidate queue and no review gate is holding it (§9.1).

**carries.**

- _finder:_ the listing entering the shortlist as _interested_. the intro composer, empty by design, optional and escapable in one tap (§7.2). confirmation that the intro rides with the interest rather than arriving separately.
- _host:_ one finder at a time. the scout slice (§8.4) leading with why it fits, then worth knowing, equal weight. the intro attached, **or the honest absence of one**. invite / pass. duos flagged plainly as one card.
- _both:_ the host's pass resolves the finder's card and opens the slot.

**copy.**

finder, intro composer, empty state _(new)_:

> "say something if you want to. plenty of people don't, and it costs them nothing."

host, when no intro was written _(new)_:

> "no message. that's normal, i make it optional."

host, pass confirmation _(new)_:

> "passed. i'll tell them plainly, no reason given and none owed. next one's ready when you are."

finder, hearing a pre-viewing pass _(new)_:

> "the {florentin} household went another way on this one. no reason given. your slot's open again and i'm still looking."

**never.**

- never show the host a queue count of finders they have not seen, and never show the finder how many candidates the household is holding. §8.1 forbids visible queue depth on the finder side; §9.1 permits only true pipeline facts on the host side, which is a count of _matched finders waiting_, not a ranking.
- never imply the finder was lazy for skipping the intro. §7.2 makes typing the exception, so the product cannot penalise the behaviour it designed for.
- never let the pre-viewing pass copy imply the room is gone. §18.2, and §9.3's rejection rule: never "the apartment is no longer available" while it visibly is.
- never surface the host's pass as a judgement of the finder. §18.8, fact not verdict.

**answers to.** §8.1, §8.4, §9.1, §7.2, §11.3, §18.8.

**paired.** both halves above. **flags §7.1** (the card has no terminal state for this).

---

### p2 - mutual match

**fires.** the host taps _invite_ on a finder who is already holding the card as _interested_. no separate finder confirmation exists; the finder's interest was the first half.

**carries.**

- a modest celebration on both sides. §5.2's insider copy system applies with restraint.
- **viewing slots inline, immediately.** match opens the calendar, not a negotiation (§9.1). one more tap and the viewing exists.
- the household's published availability, not a request to propose times.
- on the host side, the finder disappears from the candidate queue and appears on the shared schedule.

**copy.**

finder _(new)_:

> "you're both in. here's when they're free. pick one and it's booked."

host _(new)_:

> "you're both in. they can see your slots now, so this books itself."

**never.**

- never open a negotiation, a message thread, or a "propose a time" field. §9.1: match opens the calendar. §11.1: chat unlocks at viewing-set, not before.
- never use scarcity language about the remaining slots. §3, §21, no manufactured urgency. a slot that is genuinely the last one may be stated as fact and nothing more.
- never render this as an achievement with a score, streak, or count. §21.

**answers to.** §9.1, §11.1, §5.2, §21.

**paired.** both halves above.

---

### p3 - booking, and the address reveal

**fires.** either party taps a slot from the mutual match panel. the viewing becomes a first-class scheduled object (§11.1).

**carries.**

- the confirmed time, on both sides, on the household-shared calendar (§10.1).
- **the formal address, revealed here and not before** (§11.1).
- the finder's card moves to _viewing scheduled_ and locks (§8.1).
- cancellation available to both sides from the card and from the chat (§8.1, §11.4), with attribution consequences unstated at this moment.
- all household members see it, not only the admin (§10.1).

**copy.**

finder _(new)_:

> "booked. {wednesday 19:00}. the address is {rehov vitruv 4} and it shows up here now because you're actually going."

host _(new)_:

> "{noa} is coming {wednesday 19:00}. everyone in the flat can see it."

**never.**

- never reveal the address earlier, on any surface, including the share card and the preview page. §11.1, §5.2.
- never warn about cancellation penalties at booking. §11.4 makes cancellation an attributable event, not a threat to be pre-announced; §18.16 keeps exit doors as plumbing, not policing.
- never expose the address on the preview page or share card at any lifecycle stage. §5.2.

**answers to.** §11.1, §11.4, §10.1, §8.1, §5.2.

**paired.** both halves above.

---

### p4 - chat opening

**fires.** the viewing is booked. chat becomes available to both sides and to every household member (§10.1).

**carries.**

- the thread, open, with the booked viewing as its subject.
- inline scheduling for reschedules.
- household-wide access on the host side.
- silent phone-number input validation (§11.1).

**copy.**

both sides, the opening line _(new)_:

> "you're on for {wednesday 19:00}. anything you need before then, here's the place."

**never.**

- **never explain, announce, or justify the phone-number block.** §11.1 requires it silently with no hostile UI. a banner explaining why numbers are blocked is the hostile UI it forbids.
- never open chat before a viewing is booked, on any path. §11.1, §21.
- never surveil or summarise the thread back to either party. §11.5's posture: no chat surveillance beyond the input block.
- never place a flexibility coach offer here. coach spec §4, never during an active courtship moment.

**answers to.** §11.1, §10.1, §11.5, coach spec §4.

**paired.** one thread, two entry points. **flags §7.3** (what the member sees when a number fails to send is unwritten).

---

### p5 - post-viewing confirmation, and the dispute

**fires.** viewing time plus a few hours. **both parties** get the prompt, not the finder only (§11.2).

**carries.**

- one tap: it happened / it didn't.
- _agreement, happened:_ the review-and-verdict flow unlocks for both. finder's card moves to _review pending_ and stays locked. host's review gate arms (§9.1).
- _agreement, didn't:_ one-tap reschedule. a late cancellation or no-show attributed by both sides is an elo event against the responsible party (§11.2, §11.4).
- _dispute:_ elo-neutral, neither review counts, the dispute is logged. its own copy, not a silent branch (§11.2).

**copy.**

both sides, the prompt _(new)_:

> "did {wednesday} happen?"

the reschedule offer _(new)_:

> "want another go? here's what's free."

the dispute state _(new)_:

> "you two remember {wednesday} differently. i'm not going to guess which of you is right, so this one counts for nobody and i've made a note of it."

**never.**

- never name who said what in the dispute state. §18.8, fact not verdict, and the sealing doctrine of §12.1 by extension.
- never penalise either side on a dispute. §11.2, explicitly elo-neutral.
- never let the dispute surface to the other party as an accusation. §12.1, §13.
- never make this finder-only. §11.2 states both sides, and the current design has the tap on one side.

**answers to.** §11.2, §11.4, §12.1, §18.8.

**paired.** both halves above. **flags §7.2** (the disputed card's fate is unwritten).

---

### p6 - the verdict

the heaviest moment in the product and the one carrying the most stage-4 change.

**fires.** both sides confirmed the viewing happened. finder: the review sheet's final beat (§11.3, §12.1). host: the verdicts tray (§9.1).

**carries.**

- _finder:_ three sealed structured rows, then the verdict as the sheet's natural final beat. three outcomes: **let's do it** / **keep looking** / **need a day**.
  - _keep looking_ resolves the card, opens the slot, asks the one-tap why.
  - _let's do it_ moves the card to _pending their answer_, slot stays locked, and the stage-4 waiting line lands.
  - _need a day_ is honest and allowed, with the 48-hour nudge downstream (s3).
- _host:_ viewed candidates **side by side**, each awaiting **invite them in** / **went another way**. duos as one card. the asymmetry with the finder's one-at-a-time pipeline is deliberate and stated in §9.1.
- _both:_ mutual _let's do it_ fires match-confirmed. honest pass copy in both directions, always.

**copy.**

finder, the sheet's final beat _(bible-given, §11.3)_:

> "and the big question - you want it?"

finder, the waiting state after _let's do it_ _(spec-given, completion spec §7.2)_:

> "sent. they'll answer soon. when they do, i've got your first week ready."

host pass, finder-facing _(bible-given, §11.3)_:

> "they went with someone else for the room - happens to everyone. your slot's open, i've got more."

finder pass, household-facing _(bible-given, §11.3)_:

> "they went another way - nothing wrong with the room."

**never.**

- **never show the review to the reviewed party or to anyone.** §12.1, sealed, without exception.
- never let either side deduce rejection from silence. §11.3 requires honest pass copy in both directions.
- **never let the waiting line become an ask, a prompt, or a reason to tap anything.** completion spec §8.1: one line, no ask.
- never itemise or expand the completion package here. completion spec §3.1: at the verdict the member knows one honest waiting line and no more.
- never place a coach offer in the review sheet or the tray. coach spec §4.
- never use a star scale or a colour gradient on the three rows. §12.1.

**answers to.** §11.3, §12.1, §9.1, §12.3, completion spec §3.1, §7.2, §8.1.

**paired.** both halves above. **flags §7.4** (whether the tray shows the host that a candidate already said _let's do it_).

---

### p7 - match-confirmed, the handoff

**fires.** both sides have said _let's do it_. the event fires automatically; neither party taps a "confirm" button that the other's tap did not already earn.

**carries.**

- the ceremonial exchange of contact details (§11.5).
- **nothing new about the package.** the tap is closure, not collection (completion spec §3.1).
- the outcome-loop clock starts (§12.6).
- the host side decrements capacity per-slot; the listing stays live if slots remain (§11.5).
- fresh invites are generated here and surface on the closing screen, not here (§5.1, §12.4).
- **an unfilled slot for whatsapp opt-in capture.** §22.10 names this ceremony as the natural capture point and parks the mechanics. the brief reserves the space and does not fill it.

**copy.**

finder _(new)_:

> "that's a yes from both of you. here's {dana}, and she's got you. the room is yours."

host _(new)_:

> "that's a yes from both of you. here's {noa}. i'll get out of the way now."

**never.**

- never attach a fee, a payment surface, or an upsell. §11.5: match-confirmed is free forever in the roommate vertical, and §16.1 keeps the UI billing-free.
- **never add a step, a tap, or a confirmation to the ceremony.** completion spec §7.3.
- never mention the package. completion spec §3.1, §8.1.
- never use guilt copy about off-platform contact, and never imply the member owes kasa the transaction. §11.5, the posture.
- never assume full legal names are exchanged. **§22.2 is parked** and this stage does not unpark it; the screen must be built to accept either answer.

**answers to.** §11.5, §12.4, §12.6, §16.1, §22.2, §22.10, completion spec §3.1.

**paired.** both halves above. downstream: the finder's closing moment (s12) and the host's post-close confirmed moment (h11) are separate briefs, deliberately, because they carry different content at the same instant.

---

## 4. the host journey

r2. eleven briefs. the governing constraint across all of them: **the host is never given a number that measures attention.** there is no browse surface in kasa (§8.2, §21), so views, saves, and impressions do not exist as facts. a host dashboard that invents them is inventing an engagement metric, which §21 bans outright. the only true numbers on the host side are matched finders waiting, viewings scheduled, and slots open.

### h1 - host onboarding, the fourteen beats

**fires.** a member elects to host, or a household admin begins setup. precedes: membership (the admin host pays, §10.1) and household creation.

**carries.**

- act 1 pointed at the people: "who do you want to come home to" replaces "what does home look like." **the household card assembles on screen** as answers land, in place of the finder's home-spec (§9.1).
- act 2, the credential drop, aimed at the host's own street: what filling a room in this neighbourhood actually looks like. curated from the city fact base, never generated (§4.1).
- act 3, the contract, host-shaped: full honesty in exchange for a roommate they will actually like.
- act 4, **the habit taps, identical to the finder's** (§8.7). this is the whole reason hosts are onboarded as people. rhythm, cleanliness threshold, guests, grocery economy, conflict style, and the language chain.
- act 5, the read, phrased about the household, with the same _that's me / not quite_ confirmation.
- the household's habit profile is built here and **never from the listing wizard**.

**copy.**

act 1 opener _(new)_:

> "different question than the one i ask renters. who do you want to come home to?"

the habit-tap preamble, host-shaped _(new, mirroring the bible-given finder line at §8.7)_:

> "same questions i ask them, so this actually works. no wrong answers - i'm not judging, i'm matching."

the host read _(new)_:

> "so: {three of you, quiet weeknights, someone always cooking on friday}. did i get the flat right?"

**never.**

- never ask a host the finder's desire questions. §9.1 is explicit: a person who already lives in florentin does not need to be asked whether a balcony is worth paying for.
- never let the wizard collect habit data. §9.1, §9.2. the wizard collects facts about the apartment; the conversation collects facts about the people.
- never run twenty-four beats. §9.1 sets roughly fourteen, and the pace law (§7.2) applies identically: the median answer is a tap.
- never generate a neighbourhood fact. §4.1.

**answers to.** §9.1, §8.7, §7.2, §4.1, §10.1.

**paired.** none. **flags §7.5** (the bible sets the beat count and the act structure but not the beat list; this brief specifies domains, not beats).

---

### h2 - household setup

**fires.** after host onboarding, before the listing wizard.

**carries.**

- apartment + up to three roommate profiles + open slots (§10.1).
- both creation modes: each roommate builds their own profile, **or** an admin creates the others' (§10.1).
- admin flag, and the shared subscription stated plainly: the admin pays, everyone shares (§10.1, §16.2).
- pending join-confirmations visible on the household card (h3).
- shared access to chats and the viewing schedule for all members.

**copy.**

the admin-pays line _(new)_:

> "one of you pays, all of you are in. that's how the flat works here."

the creation choice _(new)_:

> "want them to build their own, or should i take your word for it for now? either way they get to check it before anyone sees them."

**never.**

- never exceed three roommate profiles. §10.1.
- never let household elo move an individual's permanent personal elo except on individually-attributable events. §10.1.
- never render an unconfirmed profile to a finder. see h3 and **§7.8**.

**answers to.** §10.1, §16.2.

**paired.** none.

---

### h3 - join-confirmation

**fires.** an admin created a profile for a roommate. the roommate opens kasa for the first time, or returns and finds it pending.

**carries.**

- what the admin wrote about them, in full, before anything is public.
- one tap to confirm, one to correct, one to decline entirely.
- the honest statement that nothing renders to anyone until they confirm.
- on the household card, the pending state is visible to the admin (§10.1).

**copy.**

to the roommate _(new)_:

> "{yuval} put you in the vitruv household and wrote this about you. have a look. nobody sees any of it until you say it's right."

decline path _(new)_:

> "done, you're out of it. i haven't told them anything except that you'd rather not."

to the admin, pending _(new)_:

> "{omer} hasn't confirmed yet. the room can still go live, they just won't show up in it."

**never.**

- never list someone without their knowledge. §10.1 requires the join-confirmation flow precisely so nobody is listed without knowing.
- **never render an unconfirmed roommate in the household section a finder sees.** §13's display minimisation and the consent doctrine both point this way, but §10.1 does not say it. **see §7.8 - this is an amendment candidate, not a settled rule.**
- never tell the admin why someone declined. §13, §18.8.

**answers to.** §10.1, §13, §8.3.

**paired.** none. **flags §7.8.**

---

### h4 - the listing wizard, all five steps

**fires.** household setup is complete. the wizard currently exists as step 2 only.

**carries, by step.**

1. **labeled photos by room type**, per-room validation at upload (§8.3, §9.2). living room, kitchen, shower, room.
2. **rent-and-bills breakdown builder.** the full breakdown including utilities, never a single number (§8.3). **this is the data the completion package's bills render is built from** (completion spec §5.3), and the conditional items are gated on it (completion spec §5.4).
3. **attributes across tiers 2 and 3.** verified attributes with their confirmation state; the mandatory tier-3 dealbreaker set with **no "prefer not to say"**: pets and which, smoking and where, languages actually spoken at home, gender composition, kosher kitchen, step-free access.
4. **open capacity and fill preference.** how many slots, and for two or more: together or separately, either is fine / prefer a pair / one at a time (§9.2).
5. **availability calendar**, published in advance (§9.1).

- **tier 1 runs underneath all of it and is never a step.** walking times, transit, supermarket, neighbourhood assignment: computed, uneditable, absent from the wizard's field list entirely.
- the mandatory video walkthrough (§8.3), with the recorder handing back to step 2.

**copy.**

the tier-3 why-line, host-side mirror _(bible-given, §9.2)_:

> "she has a cat allergy and you have a cat. i need to know before i send anyone over."

the absent-proximity-field explanation, if one is needed at all _(new)_:

> "i work out the walk to the beach myself, from the address. nobody gets to describe their own street here, including you."

the fill preference _(new)_:

> "two rooms open. want them filled together, one at a time, or don't you mind?"

**never.**

- **never provide a free-text field in which proximity to anything can be claimed.** §9.2, §5.3, §21. this is an anti-realtor mechanism, not a copy preference.
- never let a host edit a derived number. §9.2, §18.10.
- never offer "prefer not to say" on a tier-3 dealbreaker. §9.2.
- never collect habit or personality data here. §9.1.
- never publish a finder-facing dealbreaker with no mandatory wizard field behind it. §9.2, the mirror rule.

**answers to.** §9.2, §8.3, §18.10, §5.3, §21, completion spec §5.3, §5.4.

**paired.** the finder-side counterpart is f9, the listing detail's derived block.

---

### h5 - the verification failure state

**fires.** during the wizard, when a tier-2 claim is not visible in the walkthrough or the labeled photos.

**carries.**

- which claim failed, named specifically.
- that the attribute is off the listing until the footage shows it.
- the path back: refilm that room, and it returns.
- the listing publishes without the attribute if the host does not refilm.

**copy.**

_(bible-given, §9.2)_:

> "i didn't see the balcony in the walkthrough. film it and i'll put it back on."

publish-anyway _(new)_:

> "going live without it. no harm, it just isn't on the listing until i've seen it."

**never.**

- never make the failure public, and never label the host. §9.2: private and honest, never public and never silent. §12.3: no negative public labels.
- never fail silently. §9.2.
- never phrase it as an accusation of lying. §18.8, fact not verdict, applied to a listing instead of a person.
- never block publication over a tier-2 attribute. the attribute drops; the listing ships.

**answers to.** §9.2, §12.3, §18.8.

**paired.** none.

---

### h6 - the listing goes live

**fires.** the wizard completes and the listing publishes. **this is the moment the hosting tab appears** (§8.2, §19.48).

**carries.**

- confirmation that it is live, with what is live: the flat, the number of open slots, the fill preference.
- what happens next, stated so no false expectation forms: candidates arrive one at a time, matched, not browsing.
- the fourth tab, appearing.
- **no numbers except true ones.** at this instant the only true numbers are slots open and, if any, matched finders already waiting.

**copy.**

_(new)_:

> "it's live. one room in {florentin}, and you've got a hosting tab now. i'll bring you people one at a time and only the ones who actually fit. nobody is browsing you."

when finders are already waiting _(new)_:

> "{4} people already match it. first one's below."

**never.**

- **never show views, saves, impressions, or interest counts.** §8.2 removed browsing entirely, so these numbers do not exist and inventing them would be manufacturing a metric §21 bans. this is the single most likely place for a marketplace habit to smuggle one in.
- never promise a timeframe for the first candidate. §18.2.
- never celebrate with a score, a completeness percentage, or a listing-quality grade. §21.

**answers to.** §8.2, §9.1, §21, §18.2, §19.48.

**paired.** none.

---

### h7 - the host dashboard, and the honest thin state

**fires.** the hosting tab, whenever opened.

**carries.**

- listing status and slots open.
- **true pipeline depth**: matched finders waiting, viewings scheduled (§9.1).
- the shared calendar (§10.1).
- the verdicts tray entry point (p6).
- the review gate, when armed (h8).
- **the honest thin state**: a host with nobody waiting is told so plainly, with what kasa is doing about it (§9.1).

**copy.**

pipeline, when real _(new)_:

> "{4} matched and waiting. {2} viewings this week."

the thin state _(new)_:

> "nobody waiting on you right now. that's the week, not the room. i'm still matching against it and i'd rather bring you three right people than thirty."

the thin state, when the cause is the host's own requirements _(new, and the host-side coach is out of scope)_:

> **do not write this line.** coach spec §11.4 defers the host-side coach deliberately.

**never.**

- never show a vanity number. §21, §8.2.
- never imply the host is failing when supply of _demand_ is thin. §18.8, and the finder-side precedent at §8.1's honest empty state.
- never nudge the host to lower their requirements. **the host-side coach does not exist yet** and coach spec §11.4 parks it on purpose, because host-side demand data is thinner to reason over. see **§7.10**.
- never show the host a ranking of their candidates. §12.3, no visible scores, no elo-similarity display.

**answers to.** §9.1, §10.1, §8.1, §21, §12.3, coach spec §11.4.

**paired.** the finder-side counterpart is the honest empty state (f6, surface 2).

---

### h8 - the host review gate

**fires.** a confirmed viewing has happened (p5) and the host's review sheet is outstanding. **the next candidate does not surface until it is done** (§9.1).

**carries.**

- the gate itself, holding new candidates only.
- **what it does not hold:** the verdicts tray, the calendar, chats, and existing scheduled viewings. this is the mirror of §12.1's finder rule, where the queue will not refill past a review-pending card but the rest of the app stays fully usable.
- one route out: do the sheet.

**copy.**

_(bible-given, §9.1)_:

> "first tell me how yesterday went, then i'll show you who's next."

**never.**

- never lock the whole app. §12.1, no full-app lockouts, and §21.
- never hold the verdicts tray. the candidates already viewed are owed an answer, and holding the tray would manufacture the hanging silence §12.3 penalises.
- never present the gate as punishment. §18.7: mandatory has to earn itself, and what is behind the gate is the thing the host wants.

**answers to.** §9.1, §12.1, §12.2, §18.7, §21.

**paired.** the finder's queue lock (§12.1), which holds the reveal, not the app.

---

### h9 - the host review sheet

**fires.** immediately behind h8, or on next open after a confirmed viewing.

**carries.**

- three structured, neutral-worded, equal-weight taps plus one optional short line, matching the finder's sheet in shape (§12.1).
- ten seconds, with a "later" escape (§12.1).
- sealed. it feeds the elo and the finder's habit profile (§8.7) and nothing else.
- **the sheet's final beat is not the verdict here.** the host's verdict lives in the tray, side by side, because the host's job is choosing (§9.1). the sheet ends.

**copy.**

the sealing line _(existing in the workspace and correct, working_state §4.1)_:

> "stays between us · they never see this."

**never.**

- never show the review to the finder. §12.1.
- never use stars or a colour gradient. §12.1.
- never end this sheet on a verdict. §9.1 puts the host's verdict in the tray so candidates are compared honestly, side by side.

**answers to.** §12.1, §8.7, §9.1.

**paired.** the finder's review sheet, which does end on the verdict (p6). **flags §7.6** (the bible specifies the finder's three rows; the host's row 2 cannot be "matched the listing" and is unwritten).

---

### h10 - the listing close flow, per-slot

**fires.** the host closes a slot. reachable from the dashboard and from the verdicts tray.

**carries.**

- the question, opening directly onto the verdict tray: **one tap on a face confirms that slot** (§11.5).
- for two or more open slots: **the listing stays live at decremented capacity** and keeps surfacing candidates for the rest. only the last slot closes the listing.
- **"filled elsewhere"** present as quiet text, never a competing action. the honest path must be the lazy path (§18.16).
- the tripwire: a finder holding a confirmed _let's do it_ while the host taps elsewhere flags quietly for pattern review (§11.5). invisible to both parties.
- fresh invites generated (§5.1).

**copy.**

_(bible-given, §11.5)_:

> "filled! who's moving in?"

decremented capacity _(new)_:

> "one down. the other room's still live and i'm still bringing you people."

**never.**

- never close the whole listing on the first slot. §11.5, and working_state §2 records this as a straight defect from v2.2.
- never make "filled elsewhere" prominent, and never make it a styled action. §11.5, §18.16.
- never show the tripwire to anyone. §11.5, §12.3.
- never charge here. §11.5, free forever in this vertical.

**answers to.** §11.5, §18.16, §5.1, §12.3.

**paired.** the finder's exit door is the pipeline itself: their card sitting in _pending their answer_ (p6).

---

### h11 - the post-close confirmed moment

**fires.** match-confirmed (p7). the host's half of the completion package, delivered at the same event as the finder's (completion spec §5.6, §19.55).

**carries.** four items, and only four.

1. add them to the lease this week, and why it matters to both sides.
2. whose name each bill is in, and what the new share works out to.
3. what the vaad is and what to tell them.
4. get them a key copy, do not change the lock.

**copy.**

the opener _(spec-given, completion spec §7.2)_:

> "filled. one thing before you both get on with it: get their name onto the lease this week. israeli leases list every tenant and if theirs isn't on it, they've got no standing and you've got a problem later."

keys _(spec-given, completion spec §7.2)_:

> "get a key copy before friday. don't change the lock, three other people have keys to it."

**never.**

- never carry a commercial item, a code, a partner name, or a discount. the host's mirror is the four facts. completion spec §5.6, §6.1.
- never carry a logo or brand mark. §21, completion spec §7.3.
- never place the invite ask on the same beat. completion spec §7.3.
- never measure it. §21: no revenue target, forecast line, or click metric on the package, ever.
- never advise on the lease as a legal matter. completion spec §5.5: state the risk, name the action, do not advise.

**answers to.** §11.5, §12.4, §21, completion spec §5.6, §6.1, §7.2, §7.3.

**paired.** the finder's closing moment (s12). **same event, same instant, different content** - and the lease-name warning only works because the host gets it, since the host is the one who has to act.

---

## 5. the screens stage 1 created

ten briefs. these did not exist as concepts when the design was built, so there is nothing to fix and everything to write.

### f1 - the reveal

**fires.** a candidate is in the invisible queue and there is room to show it. after payment, reveals fire in sequence (f4). thereafter, supply-driven: a strong fresh listing reveals the moment it exists (§8.1).

**carries.**

- **one candidate. a single full-bleed card**: photo, the essentials, the friend's line.
- two verdicts and only two: **interested** / **pass**.
- swipe-left-to-pass and swipe-right-to-interested as **gesture equivalents of the same two buttons** (§8.1).
- _interested_ moves it to the shortlist and opens the intro composer (p1). _pass_ opens the pass prompt (f2).
- the friend's line, drawn from the scout logic (§8.4): why it fits, in the member's own onboarding words.

**copy.**

the friend's line, shape _(new)_:

> "quiet mornings like yours, and it's {6} minutes from the beach you asked about."

when the shortlist is entirely locked _(bible-given, §8.1)_:

> "you've got three viewings this week. i'm holding two good ones for when you surface."

**never.**

- **never allow a second card to be visible, reachable, or skipped to.** §8.1, §21. the moment it is a stack, kasa is a browse surface with extra steps.
- never show queue depth, position, or a remaining count. §8.1: the member never learns how many are behind it.
- never allow back. §8.1.
- never ration by clock. §8.1: delivery is supply-driven. a live match is never withheld to respect a schedule, including to protect a full shortlist.
- never show a score, percentage, or match grade. §8.4, §21.
- never assume duo behaviour. **coach spec §11.3 parks duo handling and §10.2's dual-tap rule applies to verdicts.** see §7.9.

**answers to.** §8.1, §8.4, §10.2, §21, §18.3, §18.4.

**paired.** none. the host's one-at-a-time counterpart is p1.

---

### f2 - the pass prompt

**fires.** every pass, without exception. a pass is the highest-value signal in the product (§8.1).

**carries.**

- one question.
- **reason chips assembled from what the listing actually differs on** (§8.1). not a generic list: too far, too pricey, not my people, wrong size, wrong timing, chosen against the specific card.
- an optional free-text line (§7.2: optional and escapable in one tap).
- **the escape, always present and never buried**: "i just didn't like it."
- where a reason names a stated constraint, the offer to update the preference itself.

**copy.**

_(bible-given, §8.1)_:

> "why didn't you like it? should i update your preferences?"

the escape _(bible-given, §8.1)_:

> "i just didn't like it."

the preference-update offer _(new)_:

> "want me to move the ceiling down to {₪3,600} and stop showing you these?"

**never.**

- never require an answer. §7.2: forcing articulation on a gut reaction is interrogation.
- never bury or restyle the escape as the lesser option. §8.1 names it explicitly.
- never chain a coach offer directly onto a single pass. coach spec §4, surface 3, requires **3 passes within the last 5 reveals citing the same chip**.
- never make the free-text line feel expected. §7.2, the pace law.

**answers to.** §8.1, §7.2, §8.7, coach spec §4.

**paired.** none.

---

### f3 - the swap prompt

**fires.** the reveal fired, all four shortlist slots are taken, and the member tapped _interested_ (§8.1).

**carries.**

- the incoming listing.
- **only unlocked cards offered as candidates to drop.** locked cards are never shown as options (§8.1).
- one comparison against the weakest held card, not a tournament.
- a way out that keeps the shortlist as it is.
- if every slot is locked, this prompt does not appear at all: the reveal holds and the friend says so (f1).

**copy.**

_(new)_:

> "you're holding four. want this instead of one of them? i'm leaving the ones with viewings booked alone."

**never.**

- **never offer a locked card.** §8.1: kasa never proposes cancelling a scheduled viewing, dropping a pending review, or abandoning a verdict to make room. a friend does not tell you to blow off plans for something shinier.
- never withhold the reveal because the list is full. §8.1, §21: that is the rationing the bible forbids.
- never force expiry on the dropped card as a consequence. §21, no forced slot expiry.
- never present the cap as scarcity. §21, no manufactured urgency. the cap is a design choice, stated plainly.

**answers to.** §8.1, §21, §18.5.

**paired.** none.

---

### f4 - the sequenced first session

**fires.** immediately after payment. **no gap, no "we'll be in touch"** (§7.1 act 5).

**carries.**

- reveals firing back to back, each resolved before the next appears.
- sequencing ends when the shortlist fills, or when the honestly-right candidates are spent. **never at a round number** (§8.1).
- **the cadence line**, so no false expectation is set.
- then, and only if real near-misses exist, the flexibility offer (f6, surface 1).

**copy.**

the cadence line _(bible-given, §8.1)_:

> "that's everything i'd saved up for you. from here it's as they come. i'll text you the second something's right, and quiet days are real days, not me sleeping."

**never.**

- never stop at a round number. §8.1. a session that ends at exactly five teaches the member that five is the ration.
- never pad the sequence to make the first session feel richer. §18.2, and coach spec §9's kill criterion is built to catch exactly this behaviour downstream.
- never fire the coach before the cadence line. coach spec §4, surface 1: after supply is spent, so it reads as generosity rather than backfill.
- never let the burst imply a cadence. this is the objection that produced the cadence line (working_state §2).

**answers to.** §8.1, §7.1, §18.2, coach spec §4.

**paired.** none.

---

### f5 - the shortlist lifecycle

**not in working_state's lists. argued at §1.3.1.**

**fires.** the shortlist, whenever open. the surface exists in flow b in five pre-split states; this brief is the six-state lifecycle stage 1 and stage 4 produced.

**carries.**

- **at most four active listings**, holding only listings the member said yes to. nothing below the fourth card, ever (§8.1).
- the six states of §2.1, with the locked/unlocked distinction legible without being labelled as machinery.
- **waiting states showing fact, not verdict**: "waiting on the household · {2} days", with the friend's aside carrying the attribution.
- the one-tap _move on_, releasing the slot only if the finder chooses.
- _pending their answer_ carrying the stage-4 waiting line (p6).
- the morning digest as a summary of what already happened, not a ration (§8.1).

**copy.**

the waiting aside _(bible-given, §8.1)_:

> "they're taking their time on this one - want me to keep it warm, or move on? your call."

the honest empty state _(bible-given, §8.1)_:

> "nothing worth your time today - i'd rather send you nothing than junk. here's what i'm watching for you."

**never.**

- **never say five.** working_state §4.3.5: the existing copy "the ceiling is five, four earned a place" is stale. the cap is four.
- **never reuse the onboarding true count as persistent chrome.** working_state §4.3.6: a static "3 look really right" is a claim the app repeats whether or not it is true, which §18.2 forbids. recompute or replace.
- never dim a waiting card. working_state §4.1 records full saturation as correct; the friend's aside carries the attribution, not the styling.
- never expire a slot automatically. §21, §8.1: kasa informs and suggests, never confiscates.
- never let a listing enter without the member choosing it. §18.4, §21.

**answers to.** §8.1, §18.2, §18.4, §18.5, §21, working_state §4.3.

**paired.** none.

---

### f6 - the flexibility coach, three surfaces

**full mechanism lives in the flexibility coach spec.** this brief is the placement constraint set only.

**fires.** exactly three surfaces and no others (§8.8, coach spec §4).

1. the end of the first session, after real supply is spent (f4).
2. the honest empty state, on **repeated** thinness, not first thinness.
3. after 3 passes within the last 5 reveals citing the same chip (f2).

**carries.**

- **one named constraint**, chosen by elimination analysis, spoken about alone.
- the real count, computed at render, never cached, never rounded (coach spec §3.3).
- the trade stated honestly, in the member's own onboarding words where possible.
- the release valve.
- **the downward direction**, which is the credibility anchor: a coach that only ever asks members to spend more is a revenue mechanism wearing a friend's voice.

**copy.** _(spec-given, coach spec §5)_

> "any flexibility on rent? there are {3} more that fit you if you raise the ceiling by {₪500}. no pressure though."

> "you've passed on three for price. want me to bring the ceiling down to {₪3,600}? i'll stop showing you the ones that make you wince."

> "i've got nothing today, and loosening anything wouldn't help much either. this is a quiet week in your range, not a you problem. i'm still watching."

**never.**

- **never a push notification.** coach spec §4: pushing "consider lowering your standards" to a lock screen is the single most realtor thing this product could do.
- never a persistent banner, badge, or home-screen module. coach spec §4.
- never inside onboarding, and onboarding never hints the coach exists. coach spec §7.2, the anchoring problem.
- never during a courtship moment: not on mutual match, not in the review sheet, not at the handoff. coach spec §4.
- never touch a firewall constraint. coach spec §2: language, allergies, accessibility, kosher, gender, smoking, city, listing type.
- never name two constraints in one offer, and never repeat a declined one. coach spec §5, §7.1.

**answers to.** §8.8, §8.1, coach spec §2, §3, §4, §5, §7.

**paired.** none. **the host-side coach does not exist** and is parked at coach spec §11.4. see h7.

---

### f7 - the map view on home

**not in working_state's lists. argued at §1.3.2.**

**fires.** a toggle on home. **not a tab, not a destination** (§8.2).

**carries.**

- **the member's own shortlist, positioned against the member's own anchors.** nothing else.
- the honest answer to curiosity: tapping an area with nothing in it returns a fact.

**copy.**

_(bible-given, §8.2)_:

> "nothing in your range there right now - i'm watching it."

**never.**

- **never render inventory the member has not been matched to.** §8.2, §21, and working_state §5: explore option b was considered and rejected because it gives the finder a route around curation.
- never appear in the tab bar. §8.2: a browse destination in the tab bar teaches members there is something to browse, and there isn't.
- never show density, heat, listing counts, or price ranges by area. all of these are inventory the member was not matched to, expressed as aggregate.
- never become the primary way spatial fact is delivered. §8.2 puts computed walking times on the card, which is more useful to a newcomer than a map they must interpret.

**answers to.** §8.2, §21, §18.3, working_state §4.2, §5.

**paired.** none.

---

### f8 - anchor management in profile

**not in working_state's lists. argued at §1.3.2.**

**fires.** from profile, at any time. anchors are collected in onboarding (§7.3) and this is the same object, editable.

**carries.**

- the member's real places: the beach, a square, a light-rail stop, a café, a campus, a workplace.
- the plain statement that these are what every distance is measured from.
- editing as a plain fact, not a request. coach spec §7.2 relies on this: a member who wants to widen can simply do it without waiting to be asked.

**copy.**

_(new)_:

> "the places you actually care about. everything i measure, i measure from here. change them whenever."

**never.**

- never present anchor editing as a way to "get more results". coach spec §7.2, the anchoring problem: onboarding and profile never say anything resembling "you can always change this later" as an inducement.
- never hint that the coach exists. coach spec §7.2.
- never let an anchor be a marketing landmark rather than a member's real place. §7.3.

**answers to.** §7.3, §8.2, §9.2, coach spec §7.2.

**paired.** h4's tier 1, which computes against these.

---

### f9 - the listing detail's derived block and open capacity

**not in working_state's lists. argued at §1.3.** the listing detail exists in flow b 4.6; the derived block and open capacity are stage-1 additions to it.

**fires.** listing detail, always. the finder-side render of h4's tier 1.

**carries.**

- **walking time to each of the viewer's own anchors**, per viewer (§8.3, §8.4).
- walking time to the nearest light-rail stop, bus stop, and supermarket.
- **real routing, walking mode, door to door.** exact.
- **open capacity stated plainly**, with the household's fill preference where relevant (§8.3, §9.2).
- the rent breakdown including bills, never a bare number.
- the "kasa verified · we've been here" badge where the team has physically visited (§8.3, §13).
- **the listing answers everything**, because chat opens only at viewing-set (§8.3, §11.1).

**copy.**

the derived frame, if framed at all _(new)_:

> "{7} minutes to the beach, {4} to the light rail. i measured it, nobody typed it."

**never.**

- never render a host-written proximity claim, because none can exist. §9.2, §21.
- **never round a derived number generously.** §3, §18.2: a generous computed number is a worse lie than a host's exaggeration, because it carries kasa's authority.
- never show a compatibility score, percentage, or grade alongside it. §8.4, §21.
- never render the household section on the public preview page. §5.2.

**answers to.** §8.3, §8.4, §9.2, §3, §18.2, §18.10, §13.

**paired.** h4.

---

### f10 - the hanging-verdict nudge

**fires.** a grace window is about to close and the elo is about to fire on a hanging verdict (§12.3). **kasa asks first.**

**carries.**

- the named person left waiting. this is the whole mechanism: **silence toward a person costs standing; silence toward the app costs nothing.**
- two taps. _tell them i need time_ holds it with honest copy to the counterparty. _let this one go_ resolves it as a pass with honest copy in the other direction.
- **either answer prevents the penalty.** the elo fires only on someone who was asked directly and still said nothing.
- it replaces any notion of a pause-my-search state (§8.6, §21).

**copy.**

_(bible-given, §12.3)_:

> "the {florentin} household is still waiting on you. want me to tell them you need time, or should i let this one go?"

**never.**

- **never mention the completion package, on any surface, ever.** §21, and completion spec §3.4: adding a reward weakens the person and strengthens the reward, on the one surface where kasa asks someone to be decent rather than compensated. **this was held in review in the companion and is now ratified in bible §21.**
- never show or imply the elo number or the penalty size. §12.3: the number is never shown.
- never guilt. §18.16: exit doors are plumbing, not policing.
- never fire on app-silence. §12.3, §21: no punishing app-silence.

**answers to.** §12.3, §8.6, §11.3, §18.16, §21, completion spec §3.4.

**paired.** the counterparty's honest copy in both directions (p6).

---

## 6. safety, entry, and edge states

fourteen briefs. four of these are the beats stage 4 created (s11 to s13 plus the host's mirror at h11). the rest are the screens that never existed in any version, and one of them is the most serious omission in the set.

### s1 - onboarding act 3, the contract stated once

**fires.** at the hinge into personal territory, between act 2's credential drop and act 4's sensitive fields (§7.1). **a designed screen, not a note.**

**carries.** four things named in one warm message, and nothing else: **price, payoff, length, and the reason for the asking.**

**copy.** _(bible-given, §7.1)_

> "okay - now the real questions. i ask everything because i promise everything: the right place, the right people, first try. two minutes of honesty, i handle the rest."

**never.**

- never state the contract twice. §7.1: stated once. repeating it turns a promise into a defence.
- never name a price here that the door will contradict. §18.2, and §16.2 places the number after the read and the true count.
- never soften the mandatory nature of what follows. §7.1: everything is mandatory, and §18.7 pairs each mandatory step with the mechanism that makes it painless. the mechanism here is that payment comes after the demo, not that the questions are optional.
- never mention the flexibility coach or hint that constraints can be relaxed later. coach spec §7.2.

**answers to.** §7.1, §7.2, §18.6, §18.7, coach spec §7.2.

**paired.** the host-shaped act 3 in h1.

---

### s2 - the read, and the "not quite" correction

**fires.** the close of onboarding, before the true count and the door (§7.1 act 5). **the read is delivered as a question, never a verdict** (§8.7).

**carries.**

- the read itself: one warm line of prose in the friend's voice, never a type, never a label.
- two answers: **that's me** / **not quite**.
- **"not quite" opens a one-line correction field.** this is the designed state the current design annotates and never renders.
- the correction is high-value matching signal and is treated as one (§8.7).

**copy.**

the read's shape _(bible-given, §8.7)_:

> "got it - quiet mornings, people over plans, florentin more than the tayelet. did i get you right?"

the correction prompt _(new)_:

> "then fix me. one line."

after the correction _(new)_:

> "better. that's what i'll match on."

**never.**

- never show a personality type, label, score, or category. §8.7, §21: traits are never named, scored, or shown.
- never assert the read as a verdict. §8.7, the confidence rule: a friend explains, a salesman scores.
- never require the correction to be long, or refuse a short one. §7.2.
- never treat "not quite" as an error state. it is the highest-value answer on the screen.

**answers to.** §7.1, §8.7, §7.2, §21.

**paired.** the host-shaped read in h1.

---

### s3 - the 48-hour "need a day" nudge

**fires.** 48 hours after a finder chose _need a day_ at the verdict (§11.3). **a designed state**; the chip exists in the current design and the nudge does not.

**carries.**

- the named listing and the named household.
- the honest fact that they are waiting.
- the same two-tap resolution shape as the hanging-verdict nudge, so the member is never cornered into a yes.
- the card is still locked and the slot is still theirs.

**copy.** _(new)_

> "you said you needed a day on {old north}, and it's been two. they're waiting on you. want it, or should i tell them you're out?"

**never.**

- never state that the household is holding the room for them unless it is true. §18.2. the household can fill another slot at any time (§11.5), so the honest claim is that they are waiting on an answer, not that the room is reserved.
- never use urgency, countdown, or scarcity. §21.
- never penalise here. this is the nudge that precedes the penalty, and the penalty belongs to f10's mechanism. §12.3.
- never mention the completion package. §21, completion spec §3.4.

**answers to.** §11.3, §12.3, §18.2, §21.

**paired.** the household's side is the honest waiting fact; if the finder resolves it as a pass, §11.3's honest pass copy fires.

---

### s4 - the multi-viewing combined sheet

**fires.** more than one confirmed viewing on the same day. **one combined sixty-second flow the next day, not three sequential gates** (§12.1).

**carries.**

- all of that day's viewings in one flow.
- three structured rows each, sealed, same neutral wording.
- the "later" escape applying to the whole flow.
- **each verdict remains its own decision**, because a verdict is per-listing and per-slot.

**copy.** _(new)_

> "three yesterday. let's do all of it in one go, it's a minute."

**never.**

- never present the day's viewings as a comparison or a ranking. §12.1: reviews are sealed and feed the elo and habit profiles, not a leaderboard. the host gets a side-by-side tray because choosing is their job; the finder does not.
- never collapse the verdicts into one choice. see **§7.13**.
- never lock the app while it is outstanding. §12.1, §21.

**answers to.** §12.1, §11.3, §21.

**paired.** the host's equivalent is a single review gate per viewing (h8). **flags §7.13.**

---

### s5 - report and block

**the most serious omission in the set. its absence from a housing product is not defensible** (working_state §4.5, §13).

**fires.** from **every profile, household, listing, and chat** (§5.2, §13). quiet, never prominent, never absent.

**carries.**

- a category, a free-text line, and a send.
- **block as a separate, immediate action** that does not require a report.
- the honest statement of where it goes: a person here, never public, never to the subject.
- the block's effect stated plainly: no further contact, and any live courtship state resolving with the honest pass copy of §11.3 so the other party is not left deducing.

**copy.**

the entry _(new)_:

> "something wrong here?"

the report screen _(new)_:

> "tell me what happened. a person here reads this. it never goes to them and it never goes public."

after sending _(new)_:

> "read and logged. i won't tell you what happens next, because i don't tell anyone what happens to anyone. but it's with a person."

blocking _(new)_:

> "blocked. they can't reach you and they won't be told why."

**never.**

- never surface a report to the reported party. §13.
- never make it public. §13.
- never make it prominent. §5.2: never prominent and never absent.
- never require a report in order to block. safety actions cannot be gated on paperwork.
- never tell the reporter what was done about it. §12.3: the number is never shown, and outcome feedback lets a reporter deduce another member's standing. **see §7.14.**

**answers to.** §13, §5.2, §12.3, §11.3, §19.29.

**paired.** none, by design. the reported party is never a party to it.

---

### s6 - the appeal path

**fires.** an account-level consequence has landed: quiet suspension or revocation (§12.3, §5.2). **§12.3 promises this surface and the bible never describes it.**

**carries.**

- what happened, in plain language, without the number.
- the transparency doctrine in practice: **the inputs are explainable on request** (§12.3), even though the number never shows.
- one free-text field and a send.
- a human on the other end, stated as fact.

**copy.** _(new)_

> "your membership is on hold. what i can tell you: {two viewings you didn't show up to, and a report}. what i can't: anything anyone wrote about you, because that's sealed and it stays sealed.
>
> if i've got it wrong, tell me and a person reads it."

**never.**

- **never show the elo number.** §12.3.
- **never quote or paraphrase a sealed review.** §12.1: never shown to the reviewed party, or to anyone. this is the constraint that makes the appeal hard to write and it does not bend.
- never name a reporter. §13.
- never write a rejection message at the application stage and call it an appeal. §5.1: no hard rejection exists.
- never turn the appeal into a negotiation about the score. §12.3: the number is never shown, so there is nothing to negotiate about.

**answers to.** §12.3, §12.1, §13, §5.2, §19.30.

**paired.** none. **flags §7.11** (the bible does not say what is appealable; this brief assumes account-level consequences only, and says so rather than assuming it silently).

---

### s7 - the application pending state

**fires.** an application has not resolved. **a designed screen, not a void** (§5.1).

**carries.**

- the fact, stated warmly: someone is looking at this today.
- **during the transition period, the roomly pointer** (§5.1, §17).
- no queue position, no estimate dressed as a promise.
- **no rejection, ever.** unapproved applications remain softly pending (§5.1).

**copy.**

_(new, from the bible's own phrasing at §5.1)_:

> "i'm looking at this today. that's not a queue, it's me reading it."

the roomly pointer, transition only _(new)_:

> "while you wait: roomly. smaller, older, and ours. plenty of rooms move through it."

**never.**

- never write a rejection message. §5.1: no rejection message is ever written.
- never show a queue position, a number ahead, or a countdown. §21, §5.1: the felt exclusivity comes from being asked and vetted, not from being blocked.
- never hold longer than a day without the copy acknowledging it. §5.4.4: any queue that holds someone longer than a day defeats the product, and §4.1 requires the friend to land blame where it belongs.
- never leave the roomly pointer in place after the absorption completes. §17.

**answers to.** §5.1, §5.4.4, §17, §4.1, §21.

**paired.** none. **flags §7.12** (whether the copy ages, and roomly's end of life on this screen).

---

### s8 - partner entry

**fires.** an applicant arrives through a partner channel: an olim organisation, an ulpan, a birthright cohort, nefesh b'nefesh, an olim community account (§5.4.2). **a designed surface, not a policy note.**

**carries.**

- the channel, named, as the reason no vouch is needed.
- fast-tracked human review.
- **neutral entry standing**, stated: nobody starts in a basement (§5.1).
- the same application flow otherwise. this is a route in, not a lesser tier.

**copy.** _(new)_

> "you came in through {ulpan gordon}. that's enough for me, no vouch needed. same questions as everyone else and the same standing when you're in."

**never.**

- **never derive the fast-track from origin, nationality, or status.** §13: no vetting or ranking signal may derive from origin, ethnicity, religion, or protected status. **the signal is the channel the applicant used, not who they are.** see **§7.7**, which flags the tension in §5.4.2's own wording.
- never mark the member as a partner-entry member anywhere afterwards. §5.1: new members enter at neutral standing, and a visible provenance tag is a standing signal.
- never present it as charity or as a lesser door. §3: exclusive without being exclusionary.

**answers to.** §5.4.2, §5.1, §13, §17, §19.3.

**paired.** none. **flags §7.7.**

---

### s9 - payment failure at the membership door

**fires.** the card fails at §16.2's door, after the read and the true count.

**carries.**

- the fact.
- **the member's onboarding work, preserved and visibly intact** (§16.2).
- retry, or another card.
- nothing moralised.

**copy.** _(new)_

> "that didn't go through. nothing's lost, everything you told me is exactly where you left it. try again, or use a different card."

**never.**

- never moralise, apologise excessively, or imply the member did something wrong. §16.2: warm, and it does not moralise.
- never lose the onboarding work. §16.2, and §7.1: twenty-four beats of mandatory disclosure cannot be made to happen twice.
- never offer a cheaper tier or a payment plan as a rescue. §16.2, §21: no tiers, no premium, ever.
- never re-pitch the package here. completion spec §3.2: the door clause is the whole mention.

**answers to.** §16.2, §7.1, §21, §19.9.

**paired.** none. **flags §7.19** (retry limit unwritten; the recommendation is none).

---

### s10 - duo dissolution

**fires.** a duo splits mid-search. **a designed flow, not an edge case** (§10.2).

**carries.**

- clean unlink, on mutual or single action.
- **each member re-enters solo with profile, history, and elo intact** (§10.2).
- the shared shortlist dissolves.
- **pending verdicts resolve as passes with honest copy to the counterparty** (§10.2).
- what happens to a **locked** card is not written. see **§7.9**.

**copy.**

to each member _(new)_:

> "you and {noa} are unlinked. everything of yours stays: your profile, your history, your standing. the shared list is gone and i've told the households you had open, plainly."

to the counterparty household _(new, consistent with §11.3's honest pass copy)_:

> "they went another way - nothing wrong with the room."

**never.**

- never penalise either member for dissolving. §10.2: intra-duo compatibility is not kasa's problem, and §12.3 fires only on someone left hanging.
- never let a household deduce the split from silence. §11.3.
- never carry one member's data into the other's profile. §10.2: reviews stay individual.
- never assume the coach knows what to do here. coach spec §11.3 parks duo handling entirely.

**answers to.** §10.2, §11.3, §12.3, coach spec §11.3, §19.12.

**paired.** the counterparty households. **flags §7.9.**

---

### s11 - the membership door's package clause

**stage 4 beat.** the door itself exists in the workspace; the clause is new.

**fires.** §16.2's door, after onboarding, after the read, after the true count.

**carries.** the framing stack in order: the promise naming two weeks, the daily-equivalent framing as copy only, the anchors, and **the package clause as one appended line and the whole mention**.

**copy.** _(spec-given, completion spec §7.2)_

> "₪140 for your search. most members are home within two weeks. and when you land, i'll sort out your first week here - the arnona, the vaad, the things nobody explains."

**never.**

- **never make the clause a bullet, a second line, an icon, or a screen of its own.** §16.2, completion spec §3.2. the under-promise rule governs this absolutely.
- never name more than two categories, and only by illustration. completion spec §3.2.
- never name a number, a partner, a code, or a discount at the door. completion spec §3.2, §7.3.
- **never let a member be able to say they paid ₪140 for the package.** §16.2: a member who believes that will judge kasa by the weakest item in it.
- never render the daily-equivalent as a meter, a per-day charge, or a clock. §16.2, §21.
- never show tiers, boosts, or an upsell. §16.2, §21.

**answers to.** §16.2, §7.1, §11.5, §21, completion spec §3.1, §3.2, §7.2, §7.3.

**paired.** none. **flags §7.16** (§22.5's fee-framing work is entangled with this exact sentence, and its revisit trigger has fired).

---

### s12 - the closing moment

**stage 4 beat.** the screen exists in the workspace; the order and the package do not.

**fires.** the final review and the match-confirmed handoff (§12.4). the finder's side.

**carries.** **the order is fixed and it is deliberate** (§12.4, completion spec §8.2):

1. **the goodbye.** the friend's line, the read, welcome home.
2. **fresh invites.** the ask, made before the member has been given anything.
3. **the package.** last, unconditional, and **this is the only place it is itemised.**

the package's four core items, always: arnona and the roommate-specific detail about whose name the account is in · the lease-name problem · the vaad bayit · this flat's own bill split, rendered from the wizard and dated. conditional items appear only when the flat's own data says they are needed.

**copy.** _(spec-given, completion spec §7.2)_

the package opener:

> "you're home. before you close this: a few things nobody tells you in your first week here."

the referral line _(bible-given, §17)_:

> "you're home. know someone still searching? you've got 3 invites - they'd be lucky."

the money line:

> "nobody on this page paid to be here."

the close:

> "that's it. i'm around if something goes sideways in the first month. otherwise, welcome home."

**never.**

- **never place the package before the invites.** §12.4: a gift placed before an ask reliably raises compliance with the ask, which converts a social exchange into a priced one. **if invite conversion measures worse in this order, that is the price of the position and it is paid.**
- never carry a logo or brand mark. §21, completion spec §7.3.
- never show a code without a name it belongs to, and never lead with a code. completion spec §6.2, §7.3.
- never put an expiry, countdown, or stock count on anything. §21, completion spec §6.2.
- never show a category the flat's data said was not needed. completion spec §5.4.
- never show more than two names in any category. completion spec §6.4.
- never carry an insurance product. §21, completion spec §5.5.
- never measure it. §21: no revenue target, forecast line, or click metric, ever.
- never apologise for it, explain it, or thank the member for reading it. completion spec §7.3.

**answers to.** §12.4, §11.5, §17, §21, completion spec §5.3, §5.4, §7.2, §7.3, §8.2.

**paired.** h11, the host's post-close confirmed moment. same event, different content.

---

### s13 - the package's 90-day return state and the members'-list ask

**not in working_state's lists. argued at §1.3.4.**

**fires.** the member returns to the package from their own profile, within 90 days of match-confirmed (completion spec §8.1).

**carries.**

- the package, still there. **no badge, no dot, no card, no reminder. simply still there.**
- **the members'-list ask, on this surface and nowhere else** (completion spec §6.4).
- one optional line.

**copy.** _(spec-given, completion spec §7.2)_

> "did you end up using anyone? tell me and i'll pass it on."

**never.**

- never push, badge, remind, or reappear uninvited. completion spec §7.3.
- **never move the ask onto the whatsapp check-in.** completion spec §6.4: that channel carries two messages a year and one more question is the difference between a friend checking in and a survey.
- never re-engage the member for any other reason. §18.11, §21: the member is designed to be deleted and engagement is never a metric.
- never let it expire loudly. after 90 days it is simply gone.

**answers to.** §12.6, §18.11, §21, completion spec §6.4, §8.1, §7.3.

**paired.** none.

---

### s14 - the screenshot prompt

**not in working_state's lists. argued at §1.3.5.**

**fires.** a screenshot of a **listing** is detected (§5.2).

**carries.**

- the friendly offer of the real thing.
- the share card: watermarked, privacy-stripped, deep-linking to the preview page.
- **listings only.** profile screenshots get no technical response and no prompt at launch (§5.2).

**copy.** _(bible-given, §5.2)_

> "want a proper share card instead? looks better and your friend can peek inside."

**never.**

- **never block, blackout, or warn.** §5.2: no technical screenshot blocking anywhere, hostile blackouts are bank energy, not friend energy.
- never fire on a profile screenshot. §5.2.
- never include household member details, faces, or names on the card or the preview page. §5.2: the preview shows the apartment, never the humans.
- never include the address. §11.1.

**answers to.** §5.2, §11.1, §19.27.

**paired.** none.

---

## 7. flagged: where the bible is silent, contradicts itself, or has just been triggered

nineteen items. **none of these is resolved in this document.** each states the gap, the recommendation where one is defensible, and what it blocks. a recommendation here is an argument, not a decision.

### 7.1 the shortlist card has no state for a host pass at the consent gate

**the gap.** §8.1's lifecycle runs interested → considering → viewing scheduled → review pending → pending their answer → resolved. a host who passes at the pre-viewing consent gate (§9.1) ends the courtship before any of the locked states are reached, and the bible never says what happens to the finder's card.

**recommendation.** it resolves and the slot opens, immediately, with §11.3's honest-copy doctrine applied at pre-viewing scale. this is the only reading consistent with §18.5, deciding refills.

**blocks.** p1, f5. **amendment candidate: §8.1.**

### 7.2 the disputed viewing's card is unwritten

**the contradiction.** §11.2 makes a disputed viewing elo-neutral and voids **both reviews**. §12.1 makes the review mandatory and holds the shortlist slot with a review-pending card until it is done. if the review does not count, the sheet presumably does not fire, and then nothing resolves the card and the slot stays locked forever.

**recommendation.** the card returns to _considering_, unlocked, and no review sheet fires. one side believes the viewing happened, so the courtship is not dead, but nothing kasa records about it can be trusted. **the finder can still book again or move on.**

**blocks.** p5, f5. **amendment candidate: §11.2 or §12.1.**

### 7.3 what a member sees when a phone number fails to send

**the gap.** §11.1 requires phone numbers blocked in chat by input validation, **silently, with no hostile UI**. it does not say what the member experiences. a message that silently fails to send is a system lying by omission, which §18.2 forbids; a banner explaining the policy is the hostile UI §11.1 forbids.

**recommendation.** the send is refused with one plain line, in the friend's voice, shown once and never as persistent chrome. that is honest without being a policy notice.

**blocks.** p4. **amendment candidate: §11.1.**

### 7.4 does the verdicts tray show the host that a candidate already said _let's do it_

**the gap.** §11.5's tripwire proves kasa **knows** when a finder is holding a confirmed yes while the host taps elsewhere. the bible never says whether the host is shown it.

**the argument for showing it.** a host who invites someone who then says _keep looking_ has burned a slot and a week. showing it is efficient.

**the argument against, which this document finds stronger.** §9.1 designs the tray as an honest side-by-side comparison. a host who sees one yes is no longer choosing between two people, they are choosing between a certainty and an unknown. and it silently punishes _need a day_, which §11.3 explicitly permits as honest.

**recommendation.** do not show it. **needs ratification either way, because the tray cannot be designed without knowing.**

**blocks.** p6, h10. **amendment candidate: §9.1 or §11.3.**

### 7.5 host onboarding's beat list

**the gap.** §9.1 fixes the act structure and the approximate count (fourteen) but not the beats. this document specifies domains, not beats, and says so.

**recommendation.** leave it. the beat list is a copy exercise for the design brief, not a doctrine question, and inventing fourteen named beats here would freeze something that should be written against the household card as it assembles.

**blocks.** nothing. h1 is written to accommodate it.

### 7.6 the host review sheet's second row

**the gap.** §12.1 gives the finder three rows: on time / a bit late / didn't show · matched the listing / small surprises / not as described · pleasant / fine / difficult. **row 2 is about a listing and cannot be asked of a host about a person.** the host's rows are unwritten.

**recommendation.** row 1 identical. row 2 becomes the mirror: **matched their profile / small surprises / not as described**, which feeds §8.7's correction of the finder's habit profile exactly as the finder's row 2 corrects the household's. row 3 identical.

**blocks.** h9. **amendment candidate: §12.1.**

### 7.7 partner entry versus behavioural-only gatekeeping

**the tension.** §5.4.2 fast-tracks "a no-vouch application from an identifiable oleh." §13 forbids any vetting or ranking signal derived from origin. identifying someone as an oleh in order to advantage them is still an origin-derived signal, even though it confers a benefit rather than withholding one.

**recommendation.** **the signal is the channel, not the person.** an applicant who arrives through an ulpan's invite pool, a birthright cohort, or a partner organisation's code is fast-tracked because of the channel they used, which anyone can use and which is behavioural. this preserves §5.4.2's intent, satisfies §13 exactly, and is also more robust: a channel can be audited and an inference cannot.

**blocks.** s8. **amendment candidate: §5.4.2's wording, "an identifiable oleh."**

### 7.8 whether an unconfirmed roommate renders to finders

**the gap.** §10.1 requires join-confirmation for admin-created profiles and makes the pending state visible on the household card. it does not say whether that person appears in the household section a finder sees (§8.3).

**recommendation.** they do not render. a finder seeing an unconfirmed person is being shown someone who has not consented to be shown, which §13's display-minimisation doctrine and the consent architecture both refuse. the listing publishes; the person appears when they confirm.

**blocks.** h3, h2. **amendment candidate: §10.1 or §8.3.**

### 7.9 duo handling, twice

**gap a, the coach.** coach spec §11.3 parks duo handling: a duo shares one shortlist and one reveal stream, an offer needs both taps under §10.2's dual-tap rule, and the constraint being loosened may belong to only one of them.

**gap b, dissolution with a locked card.** §10.2 says pending verdicts resolve as passes with honest copy. it does not say what happens to a **scheduled viewing** booked by a duo that has since split. a household expecting a pair is owed better than a silent single arrival.

**recommendation on b only.** the viewing cancels with honest copy and an immediate reschedule offer to whichever member still wants it, because a viewing is a stronger commitment than a verdict and §11.4 makes cancellation attributable. **whether the cancellation is elo-neutral in this specific case is exactly the kind of thing that should be decided, not assumed.**

**blocks.** f1, f6, s10. **amendment candidate: §10.2.**

### 7.10 the host-side coach does not exist and must not be improvised

coach spec §11.4 parks it deliberately: the symmetric problem is real (a host whose slot is not filling because their requirements are too narrow) but the host side has thinner demand data to reason over. **h7's thin state therefore states the fact and offers nothing.** any line suggesting a host loosen their requirements is out of scope for stage 5 and stage 7.

### 7.11 the appeal path's scope

**the gap.** §12.3 promises an appeal path and never says what is appealable. every individual elo event is sourced from a sealed review, and §12.1 forbids showing it, so event-level appeal is structurally impossible without breaking sealing.

**recommendation.** appeals are limited to **account-level consequences**: quiet suspension and revocation. the transparency doctrine's "inputs are explainable on request" is satisfied by naming categories of input, never contents.

**blocks.** s6. **amendment candidate: §12.3.**

### 7.12 the application pending state's ageing, and roomly's end of life

**the gap.** §5.1 forbids rejection and leaves applications softly pending forever. §5.4.4 says any queue longer than a day defeats the product. so the screen has to handle a state the bible says should not exist.

**recommendation.** the copy ages **once**, at roughly 24 hours, with honest attribution in the friend's voice, and never again. a screen that keeps apologising on a schedule becomes a countdown, which §21 bans. and the roomly pointer needs an explicit removal trigger tied to the absorption's completion (§17), or it will outlive roomly.

**blocks.** s7. **amendment candidate: §5.1.**

### 7.13 whether verdicts collapse in the multi-viewing sheet

**the gap.** §12.1 collapses three viewings into one sixty-second flow. §12.1 also makes the verdict the sheet's final beat. three verdicts in one flow is either three decisions in a row or one comparison, and the bible does not say which.

**recommendation.** the **reviews collapse, the verdicts do not.** a verdict is per-listing and per-slot, and presenting three side by side turns the finder's pipeline into the host's tray, which §9.1 makes asymmetric on purpose: the finder's scarce resource is attention, the host's job is choosing.

**blocks.** s4. **amendment candidate: §12.1.**

### 7.14 whether a reporter hears an outcome

**the gap.** §13 routes reports to human review, never public, never to the subject. it does not say what the reporter is told afterwards.

**recommendation.** the reporter is told a person read it and nothing else. outcome feedback lets a reporter deduce another member's standing, which §12.3's "the number is never shown" exists to prevent, and it would create a reporting incentive shaped like a scoreboard.

**blocks.** s5. **amendment candidate: §13.**

### 7.15 §22.2 has been triggered by this stage

full names at the handoff. the revisit trigger is **"before the handoff screen is finalized for build."** p7 is that screen. **the recommendation is that it stays parked through stage 5** and is decided at stage 7 with the handoff's actual copy in front of the decision, because the argument in §22.2 (surnames arrive via whatsapp contact cards seconds later anyway) is a ceremony argument, not a screen-content argument, and it reads differently next to finished copy. p7 is written to accept either answer.

### 7.16 §22.5 has been triggered by this stage

membership fee framing and packaging. trigger: **"before the paywall screen is finalized for build."** s11 is that screen, and completion spec §12.6 already asks whether the door clause survives the fee-framing work, **because the clause and the price live in the same sentence.**

**recommendation.** stage 5 writes the clause's constraints and does not write the price sentence. the two must be decided together, in one pass, and that pass is its own piece of work rather than a paragraph inside a screen brief.

### 7.17 §22.10's capture point is named and its mechanics are parked

whatsapp opt-in for the check-in and the annual household ping. §22.10 names the handoff ceremony as the natural capture point. p7 therefore reserves space for it and does not fill it. **an opt-in written badly here breaks §7.3's copy prohibition against adding a step to the ceremony**, so this needs a mechanism, not a checkbox improvised at design time.

### 7.18 the coach's repeated-thinness definition is a placeholder

coach spec §11.1: how many consecutive quiet days before surface 2 speaks. placeholder is three, pending real supply data. f6 is written against the surfaces, not the threshold.

### 7.19 payment failure retry limit

§16.2 does not set one. **recommendation: none.** a retry ceiling on a housing search is a lockout, and §21 bans full-app lockouts. the work is preserved either way.

---

## 8. bible amendments this document requires

**mechanical, no judgement calls:**

1. **§8.1, the card lifecycle.** add the terminal state for a host pass at the pre-viewing consent gate (§7.1).
2. **§19.** the screen inventory currently lists fifty-nine screens and does not include the map toggle's honest empty-area answer as distinct from screen 21, nor the listing-goes-live moment as distinct from screen 48's parenthetical. minor, and worth one pass for consistency once stage 7 has the final set.

**require a decision first, listed in §7:**

3. **§11.2 or §12.1** - the disputed card (§7.2).
4. **§11.1** - what a blocked number send shows (§7.3).
5. **§9.1 or §11.3** - verdict visibility in the tray (§7.4).
6. **§12.1** - the host review sheet's second row (§7.6).
7. **§5.4.2** - "an identifiable oleh" becomes channel-derived (§7.7). **this one has legal weight under §13 and should not wait for stage 7.**
8. **§10.1 or §8.3** - unconfirmed roommates do not render (§7.8).
9. **§10.2** - duo dissolution with a locked card (§7.9).
10. **§12.3** - the appeal path's scope (§7.11).
11. **§5.1** - whether the pending state ages, and roomly's removal trigger (§7.12).
12. **§13** - what the reporter is told (§7.14).

**already resolved and worth recording as such:**

13. **completion spec §3.4's held line is ratified.** the hanging-verdict nudge never mentions the package now appears in bible §21 as an explicit ban. the companion's "held in review and not explicitly ratified" flag can be cleared.

---

## 9. what stage 7 inherits

the design master prompt has to carry, from this document:

1. **the six-field structure as the acceptance test.** a screen that renders without its load-bearing content, or that violates a _never_, is a defect regardless of how it looks.
2. **the paired-panel obligation.** seven moments, designed on one timeline, both sides at once. a handshake designed from one side is how marketplaces ship asymmetries nobody notices until beta.
3. **the host-first ordering.** r2 is a supply-side design risk, and the history of the vertical says the supply side is the side that gets under-designed.
4. **two foundation-level edits that are not screens:** the tab bar change, which propagates to every screen in every flow, and dark mode for flows d and e.
5. **the mechanical fix batch** at working_state §4.3, unchanged: the stale foundation sheet, old north's contradictory viewing time, 103 em dashes, the surviving ✓ glyph, "five" in the shortlist copy, the reused true count as chrome, the visible placeholder on 5.4, and the unsplash credits.
6. **the flag register at §7**, as open questions the brief must not silently close.
7. **the two triggered parked items**, §22.2 and §22.5, which stage 7 either decides or explicitly carries forward.

---

## 10. open items

1. **the beat list for host onboarding** (§7.5). a copy exercise, deliberately left to the design brief.
2. **the seven paired panels' shared timeline representation.** this document specifies what each side carries; how the two are held in one view is a design question and stays one.
3. **the shortlist cap's tuning** (§22.12). four at launch. the swap prompt's copy assumes four and would need one word changed.
4. **the rails and homeowner screens** (§1.2), deferred to the rails design stage with §22.11 as the blocking dependency.
5. **whether the honest thin state on the host dashboard needs a supply-side equivalent of the coach's frequency alarm** (coach spec §7.3). the alarm already measures where supply is failing on the finder side; the host side's equivalent measures where _demand_ is failing, which is a different instrument and is not specced anywhere.
