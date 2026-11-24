# the mvp screens spec

**companion to bible v3.1.** for the mvp, this supersedes `missing_screens_spec`. it briefs every screen bible §19 tags [mvp], and nothing tagged [traffic]. the bible holds the decisions; this holds what each mvp screen must do, the states it must handle, and the direction of its copy. how anything looks is stage 6's job.

**v3.1 status.** the four session decisions (§1), the bible amendments (§11) and every open register item (§10) are decided and applied in bible v3.1. the briefs below carry the answers.

**what it replaces.** the old stage 5 (missing-screens spec) and stage 6 (journey map v2), for the mvp only. its sibling is `claude/mvp_journey_map`, which walks three people through these screens a to z.

**what it does not do.** it does not design a [traffic] screen (bible §21, §23). the open register (§10) held what the bible left open; all of it is now resolved, with the answer recorded there.

---

## 0. how to read a brief

every brief carries four fields.

| field           | what it holds                                                                                                                                                    |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **purpose**     | what the screen is for, and when it appears                                                                                                                      |
| **states**      | every state the screen must render: default, plus empty, thin, error and waiting where they exist. a state not listed here is a state the design must not invent |
| **copy**        | direction in the friend's voice. lowercase, no em dashes, true                                                                                                   |
| **governed by** | the bible sections the screen answers to                                                                                                                         |

handshake moments carry a fifth field, **paired**, and are written as one brief with two halves (§3).

**braces are computed slots.** `{florentin}`, `{3}`, `{wed 19:00}`. every braced number is real at render (§18.2). if a slot can't be computed, the line doesn't appear.

**copy marks.** _(bible)_ is quoted from the bible and locked. _(new)_ is proposed wording: the tone is the constraint, the words are a proposal.

**whatsapp is a surface.** in mvp, whatsapp carries pings, the host link, the stayer links, the host review, the abroad service, the scout report and the outcome loop (§17). where a screen's mvp form is a whatsapp message, the brief says so and gives the message.

---

## 1. decided in this session

four contradictions or silences in v3 were put to shalev before writing. his answers apply throughout this spec. **all four are applied in bible v3.1.**

1. **"you're in" lands once, on acceptance.** §5 rule 4 allows belonging language once. acceptance (screen 10) keeps _"you're in"_. the door (screen 8) drops it and becomes _"it's on me while this area fills up."_, after the true count.
2. **the hosting tab appears when the host link goes live**, not when the listing goes live. for an account with no search of its own, the tab bar is **hosting · chats · profile**, with hosting first, and the finder home is hidden. screen 48 becomes the moment the listing enters kasa's own matching.
3. **a link applicant finishes onboarding before chat and booking open.** the host's _invite to view_ is recorded as mutual match, and the applicant is asked to finish the full conversation. chat and the calendar open the moment they do. finishing makes them a member (§5.1).
4. **the poster applies like anyone; the link vouches for the stayers.** the poster goes through the same-day application (hand-recruited hosts get an invite code, so they're instant). host onboarding runs while the application is read, and the link goes live on approval. stayers joining through the poster's link are approved by it, with the poster's name on them.

---

## 2. what's stale in `missing_screens_spec`

checked against bible v3. the old spec was written against v2.4, before the [mvp] and [traffic] layers existed.

### 2.1 structure

- it calls itself a companion to bible v2.4, and its stage numbers (stage 7 as the design brief) are the old plan's.
- it briefs every screen regardless of layer. v3 freezes [traffic] work (§21, §23).
- **seven paired panels are now six.** chat opens at mutual match (§11.1), so "chat opening" is no longer its own moment (§19, paired rendering).
- its "not briefed because unchanged" list (§1.2) is wrong for v3: the invite screen, acceptance, chat list, calendar, notifications, own profile and settings all changed.
- it uses an uppercase acronym in places ("hostile ui"), against house style.

### 2.2 briefs now [traffic], frozen

f6 the flexibility coach (§23.7) · f7 the map toggle (§23.8) · h3 join-confirmation (§23.22) · h11 the host's package mirror (§23.6) · s4 the multi-viewing sheet (§23.17) · s6 the appeal path (§23.1) · s8 partner entry (§23.21) · s9 payment failure (§23.4) · s10 duo dissolution (§23.2) · s11 the door's package clause (§23.4, §23.6) · s12's package step (§23.6) · s13 the 90-day package return (§23.6) · s14 the screenshot prompt (§23.14).

### 2.3 briefs that contradict v3

- **f1 the reveal:** "never allow back" (the undo exists, §8.1); "pass opens the pass prompt" (it's a toast); "after payment" (after the free welcome); duo flags.
- **f2 the pass prompt:** retired (§21).
- **f4 the first session:** "immediately after payment"; the coach offer; no abroad parking exception.
- **f5 the shortlist:** no _matched_ state (v3 adds it, unlocked); the digest isn't on whatsapp; dropping a matched card sending pass copy is missing.
- **f9 listing detail:** "chat opens only at viewing-set"; missing the shelter distance, the protected space, the landlord's ask with the guarantee line, kitchen allergens; the household section shows stayers only.
- **f10 the hanging-verdict nudge:** "the elo is about to fire". in mvp it's a courtesy with no penalty (§12.3).
- **p1 interest:** no poster, leaver or stayer roles; no stayer passes, link applicants, remote marker or free-text allergy question; duo flags.
- **p2 mutual match:** "never open a message thread"; "chat unlocks at viewing-set". chat now opens here.
- **p3 booking:** missing the in-chat call unlock.
- **p4 chat opening:** the whole brief rests on the silent number block, which is removed (§11.1, §21). its flag (§7.3) is moot.
- **p5 post-viewing:** elo events are now strikes; "elo-neutral" is now "not a strike"; no strike attribution step; no scout visit variant.
- **p6 the verdict:** "keep looking asks the one-tap why" (no question follows a pass in v3); the waiting line _"i've got your first week ready"_ points at the package, now [traffic]; the tray is decided by the stayers.
- **p7 the handoff:** no leaver leaving the household; whatsapp opt-in is now a before-v0 item (§22.10), not a slot reserved in the ceremony.
- **h1 host onboarding:** "the admin host pays" (hosts never pay); no leaver and stayer split; no last-fill tap; habits are now answered by each stayer through their own link.
- **h2 household setup:** "one of you pays, all of you are in"; admin-created profiles are [traffic].
- **h4 the wizard:** tier 3 lacks kitchen allergens, the protected space and the landlord's ask; tier 1 lacks the shelter; the bills-feed-the-package reference is [traffic].
- **h6 listing goes live:** the hosting tab moved to link live (§1.2 above).
- **h7 the dashboard:** "do not write" the host coach line. v3 ships the host preference prompt (49b).
- **h8 the review gate:** "the next candidate doesn't surface until it's done". now asked on whatsapp, and locks only after two unreviewed viewings; copy changed to "the last two".
- **h9 the host review sheet:** feeds "the elo". now it feeds the habit profile and the strike rules, and opens from a whatsapp link.
- **s1 act 3:** _"i promise everything: the right place, the right people, first try"_ is retired (§7.1, §21).
- **s3 need a day:** "the penalty belongs to f10". no penalty in mvp.
- **s5 report:** "the number is never shown" (no number in mvp); one report now sends the account to the founder (§12.3).
- **s7 pending:** the roomly pointer is removed (§17); "softly pending forever, no rejection" is replaced by same-day approval and the honest decline (§5.1).
- **s12 closing:** _"they'd be lucky"_ is retired (§5 rule 4); the money line belongs to the package.

### 2.4 mvp screens the old spec never had

2b the honest decline · 6b the leaver's path · 6c the stayer's link · 8 as the free welcome · 8c the abroad parking line · 14b the pass toast · 15b the cluster ask · 26b the passed list · 30b the review notice · 32b the in-chat call · 33b viewing type at booking · 48b the host link · 48c the link intake · 49b the host preference prompt · 52 and 53 in their whatsapp form.

### 2.5 its flag register (§7), against v3

| flag                                          | status                                                                 |
| --------------------------------------------- | ---------------------------------------------------------------------- |
| 7.1 no card state for a host pass pre-viewing | **resolved** → §10.1                                                   |
| 7.2 the disputed card's fate                  | **resolved** → §10.2                                                   |
| 7.3 what a blocked number shows               | moot, no block                                                         |
| 7.4 does the tray show a candidate's yes      | **resolved** → §10.3                                                   |
| 7.5 host onboarding beat list                 | still a copy exercise for stage 6                                      |
| 7.6 the host review sheet's row 2             | **resolved** → §10.4                                                   |
| 7.7 partner entry vs behavioral gates         | resolved: mvp partners use plain invite codes, which are channel-based |
| 7.8 unconfirmed roommates rendering           | resolved for mvp: nobody is listed without joining themselves (§10.1)  |
| 7.9, 7.11, 7.13, 7.16, 7.18, 7.19             | [traffic]                                                              |
| 7.10 the host-side coach                      | superseded by 49b                                                      |
| 7.12 pending ageing, roomly's removal         | resolved: same-day approval, no roomly                                 |
| 7.14 what a reporter hears                    | **resolved** → §10.5                                                   |
| 7.15 full names at the handoff (§22.2)        | **resolved** → §10.6                                                   |
| 7.17 whatsapp opt-in (§22.10)                 | **capture points resolved** → §10.7; legal mechanics before v0         |

---

## 3. the vocabulary every brief assumes

### 3.1 navigation

**home · chats · profile**, with **hosting** as a fourth tab from the moment the host link goes live (§1.2). an account with no search of its own sees **hosting · chats · profile**. no explore tab, no map (§8.2).

### 3.2 the shortlist card lifecycle (§8.1)

| state                | locked  | what it means                                          |
| -------------------- | ------- | ------------------------------------------------------ |
| interested           | no      | tapped interested at the reveal; intro sent or skipped |
| considering          | no      | held, nothing scheduled                                |
| matched              | no      | the household invited them; chat is open               |
| viewing scheduled    | **yes** | a named person expects them at a time                  |
| review pending       | **yes** | a confirmed viewing awaits the sheet                   |
| pending their answer | **yes** | the finder said _let's do it_                          |
| resolved             | n/a     | the slot opens                                         |

locked cards are never offered in a swap and kasa never suggests cancelling one. the member can always cancel. dropping a _matched_ card sends the household the honest finder-pass copy (§11.3). **a household pass before any viewing resolves the card** (§10.1). **a disputed viewing returns the card to _matched_** (§10.2).

### 3.3 household roles (§6.1, §9.1)

- **the poster** - the leaver, or a stayer when nobody is leaving. runs acts 1-3, the tier-3 set and the wizard; sorts the queue.
- **the leaver** - posts and sorts; sees the tray, can't decide it; never shown to finders as a future roommate; leaves the household at match-confirmed for their slot.
- **the stayers** - up to 3. each answers their own habit taps through a whatsapp link. any stayer can pass on someone in the queue. **the final "invite them in" is theirs**: one stayer's yes is enough, any stayer's no stops it.

### 3.4 the strike rules (§12.3)

a strike is a no-show or a cancellation under 3 hours before a viewing, attributed by both sides to the same person. a dispute is not a strike. two strikes or one report and the founder looks. no score, no number, nothing visible.

---

## 4. the six paired handshake panels

per §19, the six moments where both sides are live at once are designed as paired panels, finder and host on one timeline. each brief carries both halves. the screens they absorb are noted so their own sections can point here.

### p1 - interest, and the host's consent gate

_absorbs: 14 (the interested half), 24, 49, 50._

**purpose.** a finder says yes to a listing, and the household decides whether to meet them. the intro rides with the interest (§9.1). two entry routes reach the same host queue: a finder tapping _interested_ at the reveal, and a link applicant finishing the link intake (48c).

**states.**

- _finder:_ the intro composer (24), empty by design and skippable in one tap (§7.2). the card enters the shortlist as _interested_. if the shortlist is full, the swap prompt (16) comes first.
- _host:_ one finder at a time, best fit first (§9.4), scout-report slice: why it fits, then worth knowing, equal weight (§8.4). the intro, or its honest absence. invite to view / pass. markers on the card: **remote request** (§11.1), **a verified free-text allergy as a question** (§7.3), **link applicant** (§9.4). a stayer's pass is visible to the poster.
- _host passes:_ the finder's card resolves, the slot opens, and the finder hears the honest pass copy (§10.1).
- _host, the link applicant invited:_ recorded as mutual match; the card shows the applicant finishing their profile (§1.3).
- _host, thin:_ nobody in the queue (see 51).
- _host, held:_ two viewings unreviewed (see 52).

**copy.**

- finder, composer _(new)_: "say something if you want to. plenty of people don't, and it costs them nothing."
- host, no intro _(new)_: "no message. that's normal, i make it optional."
- host, allergy question _(bible)_: "severe latex allergy · ok at yours?"
- host, pass confirmation, screen 50 _(new)_: "passed. i'll tell them plainly. next one's ready when you are."
- finder, hearing a pre-viewing pass _(new, in §11.3's voice)_: "the {florentin} household went another way on this one. happens to everyone. your slot's open again and i'm still looking."
- link applicant, invited _(new)_: "the {florentin} flat wants to meet you. finish the rest of what i ask everyone and i'll open the chat with them."
- host, while the applicant finishes _(new)_: "invited. {lena}'s finishing their profile. the chat opens the second they're done."

**paired.** the finder's interest and the host's sort are one handshake. a host pass resolves the finder's card and opens the slot (§10.1).

**governed by.** §7.2, §7.3, §8.1, §8.4, §9.1, §9.4, §11.1, §11.3, §18.8.

---

### p2 - mutual match, and chat opens

_absorbs: 34, the opening of 32._

**purpose.** the household invites a finder who is already _interested_. both are in. chat opens and the household's slots appear inline, so one more tap books the viewing (§9.1, §11.1).

**states.**

- _both:_ a modest moment, no score, no streak. the card moves to _matched_, unlocked.
- _finder:_ slots inline, from the household's published availability. no slots published: the friend says so and the chat is the way to agree a time.
- _host:_ the finder leaves the queue and joins the household's chats. every household member, the leaver included, sees the thread (§10.1).
- _link applicant:_ the panel fires only once they've finished onboarding (§1.3).
- _error:_ a slot taken between render and tap. the slot disappears with one line, the rest stay.

**copy.**

- finder _(new)_: "you're both in. here's when they're free, pick one and it's booked. or just say hi first."
- host _(new)_: "you're both in. they can see your slots and the chat's open."
- chat, top of the thread, once _(new, stating the §5.2 norm)_: "numbers swap when you both say yes. until then, everything's here."
- slot gone _(new)_: "someone just took that one. the others are still free."

**paired.** both halves above.

**governed by.** §5.2, §9.1, §10.1, §11.1, §21.

---

### p3 - booking: the address and the call unlock

_absorbs: 33, 33b, 32b's unlock._

**purpose.** a slot is tapped and the viewing exists as a scheduled object. the card locks. the formal address appears, and a voice or video call unlocks in the thread (§11.1).

**states.**

- _viewing type at booking (33b):_ **in person** or **live video with the household**, chosen by the member. live video is offered by default to a member in the abroad state (§6.2). a **scout visit** is booked by the team, never by the member (§16.4). the household always sees which type it's agreeing to.
- _both:_ the viewing on the household-shared calendar (33). the address, revealed here and not before. the call button in the thread.
- _cancel:_ available to both sides from the card and the thread. a cancellation under 3 hours is a strike (§11.4), and nothing at booking warns about it.
- _error:_ the calendar write fails. the slot isn't shown as booked until it is.

**copy.**

- finder _(new)_: "booked. {wed 19:00} at {vitruv 4, florentin}. you can call them from here now if you want to talk first."
- host _(new)_: "{lena}'s coming {wed 19:00}. everyone in the flat can see it."
- host, live video _(new)_: "{lena}'s joining by video {wed 19:00}. she's still abroad. one of you walks her through on the call."
- host, scout visit _(new)_: "a kasa scout is coming {thu 18:00} for {lena}, who's still abroad. they'll film and check the listing."

**paired.** both halves above.

**governed by.** §8.1, §10.1, §11.1, §11.4, §16.4.

---

### p4 - post-viewing: it happened, it didn't, the dispute

_absorbs: 35, 36._

**purpose.** a few hours after the viewing, both sides get one tap: it happened / it didn't (§11.2). agreement opens the review and verdict; a miss gets a reschedule and, where one side is to blame, a strike.

**states.**

- _both agree it happened:_ the finder's card moves to _review pending_ (locked); the review sheet opens (37). the host's review goes to whoever attended, on whatsapp (53).
- _both agree it didn't:_ one-tap reschedule. a second tap asks who couldn't make it; when both name the same side, it's a strike (§3.4). the card returns to _matched_.
- _the dispute (36):_ one says happened, one says didn't. neither review counts, no strike, logged for the founder (§11.2). its own copy, never a silent branch. **the card returns to _matched_, unlocked: no sheet fires and the queue lock doesn't arm. the finder can rebook or move on** (§10.2).
- _one side never answers:_ the other side's answer stands alone. no strike without both sides.
- _scout visit:_ the scout and the household confirm. the scout fills the household-facing review rows. the finder's verdict opens when the team marks the scout report sent (§11.2).

**copy.**

- both, the prompt _(new)_: "did {wednesday} happen?"
- who missed it _(new)_: "who couldn't make it?" - me / them / we moved it together
- reschedule _(new)_: "want another go? here's what's free."
- the dispute _(new)_: "you two remember {wednesday} differently. i'm not going to guess, so it counts for nobody. a person here has a note of it."

**never.** name who said what in a dispute. warn about strikes at this moment (§18.16).

**paired.** both halves above.

**governed by.** §11.2, §11.4, §12.1, §12.3, §18.8.

---

### p5 - the verdict

_absorbs: 37's final beat, the tray in 51._

**purpose.** both sides decide. the finder's verdict is the review sheet's last beat; the household's is the verdict tray, side by side, decided by the stayers (§9.1, §11.3). mutual yes fires match-confirmed.

**states.**

- _finder:_ **let's do it** → _pending their answer_ (locked). **keep looking** → resolved, slot opens, no question follows. **need a day** → allowed; the 48-hour nudge (39) follows.
- _finder, scout visit:_ the sheet is the verdict only. the scout's report stands in for their impression (§11.2).
- _household:_ viewed candidates side by side, each awaiting **invite them in / went another way**. stayers decide; the leaver sees the tray and can't decide it. one stayer's yes is enough, any stayer's no stops it.
- _household, each candidate's answer:_ **the tray shows it on every card: _let's do it_, _need a day_, or not answered yet** (§10.3). every true state is shown, so nothing is worked out by elimination.
- _household, one candidate:_ the tray still shows the one card. no comparison is invented.
- _waiting:_ finder's card reads "waiting on the household · {2} days" with the friend's aside (§8.1).
- _hanging:_ past the grace window, the nudge (40) fires on whichever side is silent: the finder 72 hours after the viewing, the household 72 hours after the finder's _let's do it_ (§10.9).

**copy.**

- finder, the final beat _(bible)_: "and the big question - you want it?"
- finder, after let's do it _(new, replacing the package line)_: "sent. you're in their tray now. i'll tell you the second they answer."
- household pass, to the finder _(bible)_: "they went with someone else for the room - happens to everyone. your slot's open, i've got more."
- finder pass, to the household _(bible)_: "they went another way - nothing wrong with the room."
- leaver, in the tray _(new)_: "this one's {maya} and {omer}'s call. they'll be living with them."
- tray labels _(new)_: "wants it" / "needs a day" / "hasn't answered yet"

**never.** show any review to anyone (§12.1). mention the package (§23.6). let either side deduce a no from silence (§11.3). show one answer while hiding another.

**paired.** both halves above.

**governed by.** §3, §9.1, §11.3, §12.1, §12.3.

---

### p6 - match-confirmed: the handoff

_absorbs: 41, the confirming tap in 54, 55's mvp half._

**purpose.** both said yes. kasa exchanges contact details and full names ceremonially: this is the first moment numbers and surnames move (§5.2, §11.5). free forever in this vertical.

**states.**

- _both:_ each member gives their full name here, as they want it shown. it is never labelled as a verified legal name (§10.6).
- _finder:_ the household's full names and contacts on one clean screen, then the closing moment (42).
- _household:_ the new roommate's full name and contact. that slot closes; the listing stays live at decremented capacity if slots remain (§11.5). the leaver leaves the household (§10.1). the post-close moment (55).
- _guarantee:_ where the landlord wants a guarantor and the finder has none, the guarantee hand-off starts here, once the partner is signed (§7.3, §10.11).
- _whatsapp opt-in:_ captured here if it wasn't before (§10.7).
- _the outcome clock starts:_ whatsapp check-ins at 30 and 90 days (§12.6).

**copy.**

- finder _(new)_: "that's a yes from both of you. here's {maya cohen} and {omer levi}. the room is yours."
- household _(new)_: "that's a yes. here's {lena petrova}. i'll get out of the way."
- the name ask _(new)_: "your full name, the way you want them to see it. the landlord will need it for the lease."
- finder, guarantee path _(new, ships only once the partner is signed, §10.11)_: "the landlord will want a guarantor from you. i'm setting up the digital one now, you'll hear from me today."
- leaver _(new)_: "you're off the hook. once the landlord swaps your name for {lena}'s on the lease, you're done."

**never.** a fee, a payment surface, an upsell (§11.5, §16.1). an extra confirmation tap. guilt about off-platform contact. a surname anywhere before this screen.

**paired.** both halves above.

**governed by.** §5.2, §7.3, §10.1, §11.5, §12.4, §12.6, §13, §16.1, §17.

---

## 5. entry and onboarding

### 1 - welcome / apply

**purpose.** the front door. three paths: an invite code, naming a member who can vouch, or a plain application (§5.1). the trust promise leads (§3). the first whatsapp opt-in capture point (§10.7).

**states.** default · invite code valid → instant approval, straight to acceptance (10) · code invalid or used · vouch named → instant once the voucher confirms · plain application → pending (2) · phone verification, and its failure · whatsapp opt-in · closed neighbourhood: a fact, not a rope (§15).

**copy.**

- the lead _(bible)_: "every flat is real. every person is real."
- finder pitch _(bible)_: "the search you can run before you land."
- host pitch _(bible)_: "תמלאו את החדר בלי 40 הודעות" / "fill the room without 40 messages."
- bad code _(new)_: "that code's been used or doesn't exist. got another, or want to apply straight?"
- closed area _(bible)_: "not open in jaffa yet - i'll tell you the day it is."

**never.** "exclusive", "elite", "vip", "lucky", "chosen" (§5 rule 4). a waitlist position (§21).

**governed by.** §3, §4.2, §5, §5.1, §15, §17.

---

### 2 - application pending

**purpose.** a plain applicant waits for a person to read them. short, and never indefinite (§5.1). a finder does not start onboarding until accepted (§10.12).

**states.** default · approved (→ 10, plus a whatsapp ping) · declined as realtor or spam (→ 2b) · past a day: the friend says so once and owns it. for a poster, host onboarding runs while pending (§1.4), so this appears as a line on the household card rather than a wall.

**copy.**

- _(bible)_ "a person reads every application. usually within a few hours."
- poster, while pending _(new)_: "you can keep going. your link goes live the moment you're approved."
- past a day _(new)_: "this one's taking me longer than it should. that's on me, not you."

**never.** a queue number, a countdown, a roomly pointer (§17, §21).

**governed by.** §5, §5.1, §5.4.4, §17.

---

### 2b - the honest decline

**purpose.** realtors and spam get one honest line, which is also the mvp appeal path (§5.1).

**states.** default · reply sent → "a person will look" · reversed → acceptance (10).

**copy.** _(bible)_ "kasa's for people looking for a home or a roommate. this account looks like it's here for something else. if i got that wrong, reply here and a person will look."

**never.** a reason beyond that line. a policy page. "we're selective" (§5 rule 6).

**governed by.** §5.1, §12.3.

---

### 4 - the invite screen

**purpose.** named, counted invites, shared on whatsapp (§5.1). fixed at 3 in mvp, more on request.

**states.** default with count · all used · asking for more → given · asking for more → not yet, with the honest reason · an invitee joined (the vouch shows as theirs) · fresh invites after match-confirmed (§11.5).

**copy.**

- the weight, once _(bible)_: "your name goes on this one."
- not yet _(bible)_: "you've got two out that haven't joined yet. once they're in, i'll give you more."
- the share message _(new)_: "{shalev} vouched for you on kasa. it's how i found my place."

**never.** quantify what a bad vouch costs (§5 rule 8). an invite ladder (§23.1).

**governed by.** §5, §5.1, §11.5.

---

### 10 - acceptance

**purpose.** the one moment belonging language lands (§1.1). member-since, and the one-screen community guidelines accepted with one tap (§5 rule 5).

**states.** default · guidelines expanded · accepted → onboarding (5 or 6), or back into host onboarding for a poster · a stayer's version inside 6c.

**copy.**

- _(bible)_ "you're in." plus "member since {november 2026}".
- the guidelines, the lines that matter _(new, from §5.2)_: "profiles stay inside. numbers swap at the handoff, not before. show up, or say so early. be someone who'd make a viewing pleasant."

**never.** repeat "you're in" anywhere after this (§5 rule 4).

**governed by.** §5, §5.2, §1.1 of this spec.

---

### 5 - onboarding conversation, finder

**purpose.** the five acts (§7.1). long on purpose, enjoyed rather than endured (§7.2). completion per act is measured against the 60% kill line (§7).

**states, by act.**

- **act 1, the dream:** the city, where you are right now (in israel / abroad, with the landing date), roommates or alone, the pair tap with its honest line, desire questions. the home-spec assembles on screen.
- **act 2, the credential drop:** curated fact-base lines only (§4.1). a neighbourhood with no fact-base line gets no credential drop rather than an invented one.
- **act 3, the contract:** a designed screen. precision, never outcome.
- **act 4, sensitive fields:** kosher, severe allergies (taps, then the checked free-text line), accessibility, gender preferences, the language chain, the guarantee answer, the protected space, the opt-in background fields. every one carries "why do you ask?".
- **act 5:** the read with _that's me / not quite_, the "not quite" correction field, the true count, then the door (8).
- _error, allergy free text not a medical allergy:_ one line, nothing stored.
- _error, connection lost:_ answers are saved per tap; the member resumes where they were.
- _thin, no supply:_ the true count's honest variant.
- _link applicant arriving from 48c:_ the answers they gave are kept, and the conversation skips them.

**copy.**

- pair tap _(bible)_: "pairs are coming. for now you each search solo and i'll flag flats with two open rooms."
- act 3 _(bible)_: "okay - now the real questions. i ask everything so i never waste your evening on the wrong flat. a few minutes of honesty, i handle the rest."
- before the habit taps _(bible)_: "no wrong answers here - i'm not judging, i'm matching. lie to me and you get roommates you hate."
- guarantee _(bible)_: "an israeli guarantor for the lease:" - i have one / i don't. its why-line's "i'll sort it" ships only once the partner is signed (§10.11).
- allergy taps _(bible)_: "anything you're seriously allergic to?"
- allergy rejected _(bible)_: "i can only use real allergies here."
- background why _(bible)_: "if you share something with someone, i'll tell you. it never hides anyone from you."
- the read _(bible)_: "got it - quiet mornings, people over plans, florentin more than the tayelet. did i get you right?"
- not quite _(new)_: "then fix me. one line."
- true count _(bible)_: "i've got 14 places you'd like - 3 look really right." / thin: "give me until tonight - i don't show junk."

**never.** ask an oleh about army or a sabra which country they came from (§6.2). hint that constraints can be loosened later (coach spec §7.2). two typed answers in a row (§7.2). a personality label (§8.7).

**governed by.** §4.1, §6.2, §7, §7.1, §7.2, §7.3, §8.7, §13.

---

### 6 - onboarding conversation, roommate-host (the poster)

**purpose.** the poster's conversation: acts 1-3 pointed at the people, the household card assembling, the last-fill tap, then the tier-3 set (§9.1). no door: hosts never pay.

**states.** the fork: _are you leaving, or filling a room?_ (leaving → 6b) · act 1 builds the household card · act 2 aimed at their own street · act 3, host-shaped, with the last-fill tap · the tier-3 dealbreaker set (see 45, step 3) · application still pending (§1.4) · done → the host link (48b) goes live on approval.

**copy.**

- act 1 _(new)_: "different question than the one i ask renters. who do you want to come home to?"
- act 3 _(new, host-shaped precision)_: "i ask your flat everything so i only send people who'd actually fit. a few minutes now saves you the forty messages."
- last fill _(bible)_: "last time a room opened here, how long did it take to fill?"

**never.** the finder's desire questions (§9.1). the leaver's habits. a payment surface.

**governed by.** §1, §5.1, §9.1, §9.2, §9.4, §16.2.

---

### 6b - the leaver's path

**purpose.** the same conversation for the roommate moving out, who needs a replacement to get off the joint lease (§6.1). they post, sort and fill the dealbreakers. they don't set the habits.

**states.** who's staying (names, up to 3) · when you're out · send the stayers their links (whatsapp share, one per stayer; a whatsapp opt-in capture point, §10.7) · stayers' progress on the household card · no stayers left (everyone's leaving): out of scope for a roommate listing, said plainly.

**copy.**

- _(new)_ "you're the one leaving, so i won't ask about your habits. they're not who they'll live with. who's staying?"
- the send _(new)_: "send {maya} and {omer} their links. they answer for themselves, takes them a few minutes."
- the leaver's value _(bible, §9.1)_: "someone to take your place on the lease, fast."

**never.** collect the leaver's habit taps (§9.1). show the leaver to finders as a roommate (§8.3).

**governed by.** §6.1, §9.1, §10.1, §17.

---

### 6c - the stayer's link

**purpose.** opened from whatsapp. the stayer joins the household, is approved by the poster's link (§1.4), answers their own habit taps and confirms the household read (§9.1). a whatsapp opt-in capture point (§10.7).

**states.** opened · acceptance and guidelines (10's stayer version) · whatsapp opt-in · the habit taps and language chain · the household read with _that's me / not quite_ · done → they see the queue and can pass · link expired or already used · a stayer who never finishes: the household card shows them pending; the link sorts on dealbreakers until the first stayer finishes (§9.4).

**copy.**

- the opener _(new)_: "{yuval}'s finding someone for the open room. you'll be living with them, so a few questions about you. none of it is shown as yours."
- read _(new)_: "so the flat is {quiet weeknights, someone cooking friday}. right?"
- poster, nudging a slow stayer _(new)_: "{omer} hasn't done theirs yet. i'm sorting on the dealbreakers until they do."

**never.** list a stayer before they've joined themselves (§10.1). show one stayer's answers to another.

**governed by.** §5.1, §8.7, §9.1, §9.4, §10.1, §17.

---

### 8 - the door: the free welcome

**purpose.** act 5's last beat. no price, no countdown. reveals begin immediately (§7.1, §16.1).

**states.** default → the first session (17) · abroad and more than 30 days out → the parking line (8c), with any fitting listing still revealing · abroad, the abroad service mentioned once · thin supply → the honest variant of the count, then the empty state (19).

**copy.**

- _(bible)_ "it's on me while this area fills up."
- abroad service, once _(new)_: "one more thing, since you're still abroad: if you want someone there for you, i can send a scout to see flats in person. tell me here and we'll sort it on whatsapp."

**never.** "you're in" (§1.1). a price, a discount, a strikethrough (§16.1). the abroad service twice (§16.4).

**governed by.** §5, §7.1, §16.1, §16.4.

---

### 8c - the abroad parking line

**purpose.** a member whose move-in is more than 30 days out is told honestly when the search starts (§6.2, §8.1). not a clock: anything that already fits their dates reveals.

**states.** parked, nothing fits yet · parked, but a listing fits their dates → it reveals now · the activation day → the first session (17) and a whatsapp ping · dates changed in profile → recomputed.

**copy.**

- _(bible)_ "rooms here go up 2-4 weeks out. i start on the 3rd."
- activation ping _(new)_: "it's the {3rd}. i've started. first ones are in."

**never.** dress the wait as scarcity or as kasa being selective (§5 rule 3).

**governed by.** §6.2, §7.1, §8.1, §16.4.

---

## 6. finding

### 14 - the reveal

**purpose.** one full-bleed candidate: photo, essentials, the friend's line. interested / pass, with swipe as the same two buttons (§8.1). interested opens p1.

**states.** default · last in a sequence → the cadence line (17) · nothing waiting → the empty state (19) · every shortlist slot locked → the reveal holds, said honestly · a card returned by the toast's undo (14b), to be decided again · error: the photo or video fails to load, the card waits rather than show half a listing.

**copy.**

- the friend's line _(new, shape)_: "quiet mornings like yours, and {6} minutes from the beach you asked about."
- all locked _(bible)_: "you've got three viewings this week. i'm holding two good ones for when you surface."

**never.** a second card visible or reachable, a queue count, a score (§8.1, §8.4, §21). withhold a live match for a schedule.

**governed by.** §8.1, §8.4, §18.3, §21.

---

### 14b - the pass toast

**purpose.** a pass is one tap. the toast offers the undo while the thumb is still warm (§8.1).

**states.** shown · undo tapped → the card returns to the reveal, to be decided again · toast gone → the card is in the passed list (26b) for 7 days.

**copy.** _(bible)_ "passed · wait, bring it back."

**never.** ask why (§21).

**governed by.** §8.1, §21.

---

### 15b - the cluster ask

**purpose.** after a run of passes that share one constraint, the friend asks once whether the spec is wrong (§8.1). a line in the chat, never a modal, never mid-sequence. the downward direction is the main case.

**states.** fires when 3 of the last 5 passes share one constraint, after the current reveal resolves (§10.8) · _yes, update it_ → the preference changes in profile, with a one-tap undo · _no, keep going_ → remembered; not raised again for 7 days and 5 new reveals, and a second decline retires it · a restored pass is not counted in the run · not shown inside onboarding, a courtship moment, or the first session (coach spec §4).

**copy.**

- _(bible)_ "you've passed 4 in a row over ₪4,500. is your real ceiling lower than you told me?" - yes, update it / no, keep going
- after yes _(new)_: "done. ₪4,500 is the line now."
- after no: nothing. the friend says nothing further (coach spec §6).

**never.** ask on a single pass. name two constraints. touch a firewall item: language, allergies, accessibility, kosher, gender, smoking inside, the protected space (coach spec §2, §8.8).

**governed by.** §8.1, §8.8, §22.6, coach spec §2, §4, §6, §7.1.

---

### 16 - the swap prompt

**purpose.** the shortlist is full and the member tapped interested. offer only unlocked cards to drop (§8.1).

**states.** unlocked cards offered · member keeps the list as is → the new card goes to the passed list, restorable · a restore from 26b arriving full → the same prompt · every slot locked → no prompt; the reveal holds (14).

**copy.** _(new)_ "you're holding four. want this one instead of one of them? i'm leaving the ones with plans alone."

**never.** offer a locked card or suggest cancelling one (§8.1, §21).

**governed by.** §8.1, §18.5, §21.

---

### 17 - the sequenced first session

**purpose.** right after the door, reveals fire back to back until the shortlist fills or the honestly right ones are spent, never at a round number. then the cadence line (§8.1). the coach's offer after it is [traffic].

**states.** sequence running · ended on a full shortlist · ended on spent supply · zero to show → straight to the empty state · abroad and parked → 8c instead.

**copy.** the cadence line _(bible)_: "that's everything i'd saved up for you. from here it's as they come. i'll text you the second something's right, and quiet days are real days, not me sleeping."

**never.** pad the sequence. stop at a round number (§8.1).

**governed by.** §7.1, §8.1, §18.2.

---

### 18 - the shortlist

**purpose.** up to four listings the member chose, across the lifecycle (§3.2), with waiting facts and the move-on affordance (§8.1).

**states.** empty (nothing chosen yet) · one to four cards in any mix of states · a waiting card with its aside · a _matched_ card with the chat entry · locked cards marked by what's scheduled, not by a lock icon · a resolved card leaving · a household pass before any viewing resolving a card (§10.1) · a disputed viewing returning a card to _matched_ (§10.2).

**copy.**

- waiting _(bible)_: "waiting on the household · {2} days" and "they're taking their time on this one - want me to keep it warm, or move on? your call."
- empty _(new)_: "nothing here until you say yes to something. that's the point."

**never.** "five" anywhere (cap is four). the onboarding true count as permanent chrome (working state §4.3.6). dimmed waiting cards. automatic expiry (§21).

**governed by.** §8.1, §11.2, §18.2, §18.4, §18.5, §21.

---

### 19 - the empty / thin state

**purpose.** nothing worth showing today, said as a fact, with what kasa is watching for (§8.1). the coach's prompt under it is [traffic].

**states.** quiet today · quiet for days (same line, no escalation) · the neighbourhood not open yet (§15).

**copy.** _(bible)_ "nothing worth your time today - i'd rather send you nothing than junk. here's what i'm watching for you." followed by their criteria in their own words.

**never.** suggest loosening anything here in mvp (§8.8, §23.7). a push about it.

**governed by.** §8.1, §8.8, §15.

---

### 22 - anchor management in profile

**purpose.** the member's real places, the same object onboarding collected; every derived distance is measured from them (§7.3, §8.2).

**states.** list · add (search a real place) · remove · a place that can't be geocoded: said, not guessed · after an edit, distances on cards recompute.

**copy.** _(new)_ "the places you actually care about. everything i measure, i measure from here."

**never.** "change this to get more results" (coach spec §7.2).

**governed by.** §7.3, §8.2, §9.2.

---

### 23 - listing detail

**purpose.** the listing answers everything, because finders leave rather than ask (§8.3).

**states.** labeled photos by room · the mandatory video · street view · rent with bills · derived distances: each of the viewer's anchors, light rail, bus, supermarket, **nearest public shelter** · **the protected space** · **what the landlord asks of a new tenant**, with the guarantee line where it doesn't fit · **kitchen allergens** where declared · vibe description (fact base only) · the household section, **stayers only** · open capacity and fill preference · the verified badge · interested cta · _a derived distance that can't be computed doesn't appear_ · _a verification-failed attribute isn't on the listing_ (46) · _the landlord's ask still pending:_ the listing isn't live yet (§9.2).

**copy.**

- guarantee _(bible, ships only once the partner is signed, §10.11)_: "the landlord wants a guarantor. you don't have one - a digital guarantee covers it, and i'll set it up."
- derived frame _(new)_: "{7} min to the beach, {4} to the light rail, {3} to a shelter. i measured it, nobody typed it."
- protected space _(new, structure only)_: "mamad in the flat" / "shelter in the building" / "shelter {3} min away"

**never.** a host-written proximity claim (§9.2). a generously rounded distance (§3). the leaver in the household section. a score.

**governed by.** §3, §7.3, §8.3, §8.4, §9.2, §13, §22.17.

---

### 24 - the intro composer

briefed in p1. empty by design, optional, escapable in one tap (§7.2, §8.3). sends with the interest.

---

### 25 - household / roommate profile view: the scout report

**purpose.** each viewer gets a different slice: why it fits, then worth knowing, same visual weight, everything else folded (§8.4).

**states.** why it fits, including background and vouch callbacks · worth knowing, including the guarantee line (once the partner is signed, §10.11) · expanded details · no background in common: no callback, no filler · a stayer still pending: not shown (§10.1).

**copy.**

- _(bible)_ "quiet mornings like yours · 5 minutes from the beach you asked about · budget lands with room to spare."
- callbacks _(bible)_: "you both did tau engineering." / "noa vouched for both of you."

**never.** a percentage, grade or verdict (§8.4, §21). hometown as anything but a display (§8.7). background as a reason a card is missing.

**governed by.** §5.1, §7.3, §8.4, §8.7, §13.

---

### 26 - own profile

**purpose.** the member's own view: the read, "how others see you", anchors, invites, the hosting entry, the passed list (§19).

**states.** the read, editable through "not quite" · how others see you (their own scout slice, as a household would see it) · anchors (22) · invites (4) · start hosting → 6 · passed list (26b) · constraints as plain editable facts.

**copy.** how others see you _(new)_: "this is roughly what a flat sees about you. no score, just the fit."

**never.** a completeness bar or profile score (§21).

**governed by.** §8.4, §8.7, §19.

---

### 26b - the passed list

**purpose.** the last 7 days of passes, each restorable. reached from profile only, never from home (§8.1).

**states.** empty · list · restore → shortlist as _interested_, through the swap prompt if full (16) · a passed listing that's since filled: shown as gone, not restorable · entries age out at 7 days · a card from a declined swap sits here like any pass.

**copy.**

- _(new)_ "your last week of passes. bring any of them back."
- gone _(new)_: "this one's filled."

**never.** a badge on profile pointing at it. a nudge to revisit passes.

**governed by.** §8.1, §21.

---

### 28 - notifications (whatsapp in mvp)

**purpose.** every ping in mvp is a whatsapp message (§17). one line, no badge count, no digest of weak ones. opt-in is captured at the application, 6b, 6c, 48c and the handoff (§10.7).

**states and messages** _(new)_:

- fresh reveal: "something just came in that fits. have a look."
- morning digest _(bible shape)_: "2 new since last night, one's interesting."
- viewing reminder: "{noa}'s flat, today {19:00}. address is in the app."
- verdict answered: "{florentin} answered. open it."
- host, strong applicant _(§9.4)_: "a strong one just applied for your room."
- stayer link, sent by the poster: see 6c.
- opt-in failed or withdrawn: the app is the fallback, and the friend says once that pings are off.

**never.** a ping about the coach, an engagement nudge, a "we miss you" (§18.11, §21).

**governed by.** §8.1, §9.4, §17, §18.11, §22.10.

---

### 29 - report and block

**purpose.** quiet, never prominent, never absent, from every profile, household, listing and chat (§5.2, §13). one report sends the account to the founder (§12.3).

**states.** entry · category and a free-text line · sent · block, separate and immediate, no report needed · a block mid-courtship resolves the card with the honest pass copy (§11.3) · **later: nothing.** the reporter hears that a person read it, and nothing more (§10.5).

**copy.**

- entry _(new)_: "something wrong here?"
- report _(new)_: "tell me what happened. a person here reads this. it never goes to them and never goes public."
- sent _(new)_: "a person has it."
- block _(new)_: "blocked. they can't reach you and won't be told why."

**never.** surface a report to its subject. tell the reporter the outcome. gate blocking on a report.

**governed by.** §5.2, §11.3, §12.3, §13.

---

### 30b - the review notice

**purpose.** a strike or report outcome, in fact form, ending on the reply path. the mvp appeal (§12.3).

**states.** a first strike (said plainly, no threat) · under review after two strikes or one report · warning · suspension · revocation · reply sent.

**copy.** _(new, with the bible's ending)_ "two viewings this month didn't happen on your side: {tue} and {sun}. a person's looking at your account. if i got this wrong, reply here."

**never.** quote a sealed review (§12.1). name a reporter (§13). a number.

**governed by.** §12.1, §12.3, §13.

---

## 7. transacting

### 31 - chat list

**purpose.** all conversations, the friend pinned on top (§19).

**states.** the friend's thread only (new member) · household threads from mutual match on · a thread after a pass: closed with the honest line, kept for reference · a hosting account sees each finder's thread under its listing.

**copy.** none beyond names and the latest line.

**never.** unread counts as a lure. threads that existed before mutual match (§21).

**governed by.** §11.1, §19.

---

### 32 - chat thread

**purpose.** opens at mutual match (p2), or for a link applicant once they finish onboarding. inline scheduling, the numbers norm stated once at the top, nothing ever blocked (§11.1).

**states.** open, before booking · booked (the call unlocks, 32b) · after the viewing · after a pass, read-only with the honest line · after match-confirmed: contacts exchanged, the thread stays · a typed phone number sends like any text.

**copy.** the norm, once _(new)_: "numbers swap when you both say yes. until then, everything's here."

**never.** swallow, mask or warn on a typed number (§11.1, §21). summarize the thread to anyone.

**governed by.** §5.2, §9.4, §11.1, §21.

---

### 32b - the in-chat call

**purpose.** voice or video, unlocked once a viewing is booked, so the israeli five-minute call happens inside kasa. the same infrastructure as live video viewings (§11.1).

**states.** locked before booking (the button isn't there, rather than shown and disabled) · available · ringing · in call · missed · failed connection: one line, try again · a live video viewing runs through the same call.

**copy.**

- missed _(new)_: "{maya} tried you. call back?"
- failed _(new)_: "the call dropped. try again, or just message."

**never.** record or transcribe a call.

**governed by.** §11.1.

---

### 33 and 33b - the viewing schedule, and viewing type at booking

**purpose.** upcoming and past viewings, shared with the whole household (§10.1); the type chosen at booking (p3).

**states.** upcoming · past awaiting confirmation · confirmed · didn't happen · disputed · cancelled · scout visits shown to the finder as "booked by kasa".

**copy.** scout visit, finder side _(new)_: "{thu 18:00}: a kasa scout's seeing {vitruv 4} for you. report the same evening."

**governed by.** §10.1, §11.1, §16.4. see p3.

---

### 34, 35, 36

briefed in p2 (mutual match), p4 (viewing confirmation and the dispute state).

---

### 37 - review and verdict sheet

**purpose.** three sealed rows, ten seconds, a "later" escape, ending on the verdict (§12.1, §11.3). opened in-app or from the whatsapp link.

**states.** rows · optional line · the verdict beat (p5) · later → the card holds as _review pending_, the queue won't refill past it, the rest of the app works · scout visit: verdict only · several sheets queued one after another (the combined sheet is [traffic]) · a disputed viewing: no sheet (§10.2).

**copy.**

- the sealing line _(existing, correct)_: "stays between us · they never see this."
- rows _(bible)_: "on time / a bit late / didn't show" · "matched the listing / small surprises / not as described" · "pleasant / fine / difficult"

**never.** stars, colour gradients, or showing any review to anyone (§12.1).

**governed by.** §11.3, §12.1, §12.2.

---

### 39 - the 48-hour "need a day" nudge

**purpose.** 48 hours after _need a day_, the friend checks in, naming the household that's waiting (§11.3).

**states.** sent · _want it_ → _pending their answer_ · _tell them i'm out_ → resolved, honest copy to the household · ignored → the hanging-verdict nudge (40) after the grace window.

**copy.** _(new)_ "you said you needed a day on {vitruv}, and it's been two. they're waiting on you. want it, or should i tell them you're out?"

**never.** claim the room is held for them (§11.5). urgency. a penalty (§12.3).

**governed by.** §11.3, §12.3, §18.2.

---

### 40 - the hanging-verdict nudge

**purpose.** a courtesy to the side that's waiting. two taps, no penalty in mvp (§12.3). fires on either side.

**states.** finder version, 72 hours after the viewing with no verdict · household version (to the stayers), 72 hours after the finder's _let's do it_ (§10.9) · _tell them_ → held, honest copy to the counterparty · _let it go_ → resolved as a pass, honest copy the other way · no answer → nothing happens to the silent side in mvp; the waiting side keeps their _move on_ option.

**copy.**

- _(bible)_ "the florentin household is still waiting on you. want me to tell them you need time, or should i let this one go?"
- household version _(new)_: "{lena} is still waiting on your answer. want me to tell her you need time, or that you went another way?"
- to the counterparty after _tell them_ _(new)_: "they need a little longer. they told me so, which counts."

**never.** mention the package (§21). a penalty (§12.3).

**governed by.** §8.6, §11.3, §12.3, §21.

---

### 41

briefed in p6.

---

### 42 - the closing moment

**purpose.** the finder's goodbye. in mvp: the goodbye, then fresh invites, with the referral line. the package step is [traffic] (§12.4).

**states.** default · invites already spent → fresh ones · the deal fell through later: the 30-day check-in reactivates quietly (§12.6), not this screen.

**copy.**

- goodbye _(new)_: "you're home. go unpack."
- referral _(bible, §17)_: "you're home. know someone still searching? you've got 3 invites. your name goes on them."
- close _(new)_: "i'll check in on whatsapp in a month. otherwise, welcome home."

**never.** "they'd be lucky" (§5 rule 4). a placeholder where the package will go.

**governed by.** §5.1, §12.4, §12.6, §17.

---

## 8. hosting

### 43 - household setup

**purpose.** the apartment, the stayers (up to 3) joining by link, the leaver while they're still there, the open slot(s) (§10.1).

**states.** the household card building · stayers pending · stayers joined · a stayer who declines the link: removed, nobody told why · the leaver shown as leaving · no subscription anywhere.

**copy.** pending stayer _(new)_: "{omer} hasn't joined yet. the link sorts on dealbreakers until they do."

**never.** a payer, a subscription, "one of you pays" (§10.1, §16.2). a stayer created by someone else (§23.22).

**governed by.** §9.1, §10.1, §16.2.

---

### 45 - listing wizard, five steps

**purpose.** filled by the poster. three trust tiers made legible (§9.2).

**states, by step.**

1. **labeled photos by room**, per-room validation. error: wrong room or unusable photo, named.
2. **rent-and-bills builder.** full breakdown, never one number.
3. **attributes.** tier 2, verified against the video (46 on failure). tier 3, the mandatory dealbreaker set, no "prefer not to say": pets and which, smoking and where, languages spoken at home, gender composition, kosher kitchen, step-free access, **kitchen allergens**, **the protected space**, **what the landlord asks of a new tenant**. "i'll ask the landlord" holds the listing as a pending answer.
4. **open capacity and fill preference.**
5. **availability.**

- **tier 1 is never a step.** walking times, transit, supermarket, shelter, neighbourhood are computed and absent from the field list.
- the dealbreaker set is reachable before the wizard, at 6, because the link needs it (§9.4).
- concierge assist: the founder can fill photos and video on a visit (§9.2).

**copy.**

- tier-3 why _(bible)_: "she has a cat allergy and you have a cat. i need to know before i send anyone over."
- guarantee why _(bible)_: "a lot of the people looking are new here and have no israeli guarantor. i need to know if your landlord will want one."
- allergens why _(bible)_: "someone looking has a severe allergy. i need to know what's in the kitchen before i send them over."
- pending landlord _(new)_: "no rush. the listing waits for that one answer, the link keeps sorting."
- no proximity field _(new, only if asked)_: "i work out the walk to the beach myself, from the address."

**never.** a free-text proximity field. editing a derived number. habit questions (§9.1, §9.2).

**governed by.** §5.3, §8.3, §9.2, §9.4, §18.10.

---

### 46 - verification failure state

**purpose.** a tier-2 claim isn't in the walkthrough. private, honest, never public, never silent (§9.2).

**states.** named failure · refilm → restored · publish without it.

**copy.** _(bible)_ "i didn't see the balcony in the walkthrough. film it and i'll put it back on." / _(new)_ "going live without it. it's just not on the listing until i've seen it."

**never.** block publishing over a tier-2 item. accuse.

**governed by.** §9.2, §18.8.

---

### 47 - video walkthrough recorder

**purpose.** the guided in-app recorder with a room checklist (§9.2). live-guided filming is [traffic].

**states.** checklist · recording a room · room done · upload progress · upload failed: kept on the phone, retry · a claimed mamad prompt: "film the mamad door" · done → back to step 3.

**copy.** _(new)_ "kitchen next. open the fridge, they'll ask."

**never.** a ✓ glyph (working state §4.3.4).

**governed by.** §8.3, §9.2.

---

### 48 - the listing enters kasa's own matching

**purpose.** per §1.2, this is no longer where the tab appears. it's the moment the finished listing, video included, starts revealing to kasa's own members (§9.4).

**states.** live · live with slots open and the fill preference · finders already matched (a real count) · nobody yet.

**copy.**

- _(new)_ "your flat's in kasa's own matching now, not just your link. i'll bring you people one at a time, only the ones who fit. nobody's browsing you."
- with matches _(new)_: "{4} people already fit it. first one's waiting."

**never.** views, saves, impressions, a quality score, a timeframe (§8.2, §21).

**governed by.** §8.2, §9.4, §21.

---

### 48b - the host link

**purpose.** the one line to paste into the host's own facebook post. live after acts 1-3 and the dealbreaker set, on approval (§9.4, §1.4). the hosting tab appears here (§1.2).

**states.** not live yet (what's missing, named, including approval) · live · copy line · applicants so far (a real count) · stayers' progress · sorting on dealbreakers only (no stayer done yet) · sorting on habits too · paused (room filled).

**copy.**

- going live _(new)_: "your link's live. paste this into your post: apply here {kasa.co/r/vitruv}. i'll sort everyone who comes through it."
- the paste line _(new)_: "apply here: {link}"
- thin _(new)_: "nobody through the link yet. that's normal the first day."

**never.** post for the host, scrape the group, or automate anything (§9.4, §21).

**governed by.** §2, §5.1, §8.2, §9.4, §17, §21.

---

### 48c - the link intake, applicant side

**purpose.** the only partial intake in kasa: dealbreakers including severe allergies, the habit taps, the language chain, the move-in date, the guarantee answer, phone verification. it unlocks only this host's sorting (§9.4). a whatsapp opt-in capture point (§10.7).

**states.** opened from the post · the intake · phone verification and its failure · whatsapp opt-in · submitted → "the household will see you" · invited → finish onboarding (§1.3), then chat · passed → the honest pass copy · offered to finish onboarding for other flats, once.

**copy.**

- opener _(new)_: "this is {yuval}'s room in {florentin}. a few quick questions so they see you properly instead of in a pile of forty messages."
- submitted _(new)_: "done. they'll see you, one at a time, in order of fit. i'll tell you either way."
- invited: see p1.

**never.** show the applicant a listing kasa hasn't finished (§9.4). imply they're a member yet.

**governed by.** §5.1, §7.3, §9.4, §17.

---

### 49 - host match screen

briefed in p1: one finder at a time, intro attached, the scout slice, invite / pass, free-text allergy questions on the card, remote requests marked, link applicants in the same flow, stayers' passes visible.

**states not covered in p1.** a stayer passes on someone the poster already invited (§10.10):

- **before a viewing is booked:** the invite ends. the finder's card resolves and they hear the honest pass copy.
- **after a viewing is booked:** the invite stands, the viewing goes ahead, and the stayer's no waits in the tray, where it stops the final yes.

**copy.** stayer's pass ending an invite, to the poster _(new)_: "{omer} passed on {lena}, so i've let her know. nothing was booked yet."

**governed by.** §7.1, §9.1, §11.3.

---

### 49b - the host preference prompt

**purpose.** one hard restriction keeps blocking strong applicants. the friend asks the host once (§9.1). the scarce side losing applicants.

**states.** fires at 3 strong applicants in 7 days blocked by the same restriction (§10.8) · _keep it_ → remembered for 7 days; a second _keep it_ retires the prompt for that restriction · _open it up_ → the tier-3 field updates, the queue widens · never in the tray or at a handshake.

**copy.** _(bible)_ "3 strong applicants this week smoke on the balcony. still a hard no?" - keep it / open it up

**never.** on gender composition, kosher, step-free access, allergens or the protected space (§13, coach spec §2). twice on the same restriction inside its interval.

**governed by.** §9.1, §13, §22.6, coach spec §2, §7.1.

---

### 50

briefed in p1.

---

### 51 - host dashboard

**purpose.** listing status, true pipeline depth, the honest thin state, the shared calendar, the verdict tray decided by the stayers (§9.1).

**states.** link live, listing not finished · fully live · pipeline: matched finders waiting, viewings scheduled, slots open · **thin: nobody waiting** · the tray (p5), each candidate showing their own answer · the review gate (52) · a slot filled, one still open.

**copy.**

- pipeline _(new)_: "{4} matched and waiting. {2} viewings this week."
- thin _(new)_: "nobody waiting right now. that's the week, not the room. i'm still matching and i'd rather bring you three right people than thirty."

**never.** a vanity number, a ranking of candidates (§21).

**governed by.** §9.1, §10.1, §21.

---

### 52 - host review gate

**purpose.** the candidate queue holds only after two unreviewed viewings, so the scarce side is never gated on one (§9.1).

**states.** not armed (0-1 unreviewed) · armed (2) · cleared by reviewing on whatsapp or in-app · what it never holds: the tray, chats, the calendar, booked viewings.

**copy.** _(bible)_ "first tell me how the last two went, then i'll show you who's next."

**never.** lock the app (§21).

**governed by.** §9.1, §12.1, §12.2.

---

### 53 - host review sheet

**purpose.** sent on whatsapp to the person who attended, as a link to the ten-second sheet (§9.1, §12.1). sealed. feeds the finder's habit profile and the strike rules.

**states.** whatsapp message sent · opened · done · later · a viewing several stayers attended: sent to the first who confirmed it happened.

**copy.**

- the message _(new)_: "how was {lena} on {wednesday}? ten seconds: {link}"
- rows _(bible, v3.1)_: "on time / a bit late / didn't show" · **"matched their profile / small surprises / not as described"** (§10.4) · "pleasant / fine / difficult"

**never.** end on a verdict; the household's verdict lives in the tray (§9.1).

**governed by.** §9.1, §12.1.

---

### 54 - listing close flow, per-slot

**purpose.** the host's exit door. "filled! who's moving in?" opens onto the tray; one tap on a face confirms that slot (§11.5).

**states.** a face tapped on a finder who said _let's do it_ → match-confirmed (p6) · a face tapped on a finder still deciding → it's the household's yes, the finder's card moves forward · "filled elsewhere" as quiet text · more slots open → live at decremented capacity · the tripwire: a held yes plus "elsewhere" flags quietly for review.

**copy.**

- _(bible)_ "filled! who's moving in?"
- decremented _(new)_: "one down. the other room's still live."

**never.** close the whole listing on the first slot. style "elsewhere" as a button. a fee (§11.5).

**governed by.** §11.5, §18.16.

---

### 55 - post-close confirmed moment

**purpose.** the household's goodbye to the search, and the leaver leaving the household (§19). the package mirror is [traffic].

**states.** last slot filled → the listing closes, the household persists · the leaver removed · the hosting tab stays while the household exists, quiet.

**copy.** _(new)_ "that's the room. the three of you are set. if anyone moves out down the line, tell me and i'll start from here."

**never.** a placeholder for the package. a retention prompt (§18.11).

**governed by.** §10.1, §12.6, §18.11, §19.

---

## 9. system

### 59 - settings

**purpose.** language, city, privacy and consent review, community guidelines (§19). membership is [traffic].

**states.** language (hebrew / english), full rtl mirroring · city change re-scopes (§15) · consent review: each sensitive field with its why-line, withdrawable · whatsapp opt-in state (§22.10) · guidelines.

**copy.** consent _(new)_: "everything sensitive you told me, and why i asked. take any of it back."

**never.** a membership or billing row.

**governed by.** §4.3, §13, §14, §15, §22.10.

---

## 10. the open register - resolved

every item was decided by shalev on 23 november 2026 and is applied in bible v3.1.

1. **the card after a pre-viewing host pass.** **resolved:** the card resolves, the slot opens, and the finder hears the honest pass copy. _applied: bible §8.1._ unblocks p1, 18.
2. **the disputed card.** **resolved:** back to _matched_, unlocked. no sheet fires, the queue lock doesn't arm, and the finder can rebook or move on. _applied: bible §8.1, §11.2, §12.1._ unblocks p4, 18.
3. **does the tray show that a candidate said _let's do it_?** **resolved: yes.** the tray shows each candidate's own answer: _let's do it_, _need a day_, or not answered yet. the tray already showed _need a day_, so hiding the yes would have leaked it by elimination, and hiding a true fact from the side choosing costs days to fill. the case against (it favours the sure yes and punishes deliberation) is recorded in bible §21. _applied: bible §3, §9.1, §11.3, §20, §21._ unblocks p5, 54.
4. **the host review's row 2.** **resolved:** "matched their profile / small surprises / not as described". _applied: bible §12.1, §19 screen 53, §20._ unblocks 53.
5. **what a reporter hears.** **resolved:** that a person read it, nothing more. _applied: bible §5.2, §13, §19 screen 29, §20, §21._ unblocks 29.
6. **full names at the handoff (§22.2).** **resolved: full names are exchanged at the handoff**, as each member gives them, never labelled as verified legal names, shown on the handoff screen only. the precedent is airbnb's first-name-then-full-name reveal; the lease needs the name, and it would arrive on whatsapp seconds later anyway. _applied: bible §5.2, §11.5, §13, §19 screen 41, §20, §21, §22.2._ unblocks p6, 41.
7. **whatsapp opt-in (§22.10).** **resolved for capture points:** the application (1), the leaver's link send (6b), the stayer's link (6c), the link intake (48c) and the handoff (41). the legal wording, templates and business-account mechanics stay parked in bible §22.10, before v0. _applied: bible §17, §19, §20, §22.10._ unblocks 28.
8. **cluster ask and host prompt thresholds.** **resolved as starting dials:** the cluster ask fires at 3 of the last 5 passes sharing one constraint, cooldown 7 days and 5 new reveals, a second decline retires it. the host prompt fires at 3 strong applicants in 7 days blocked by the same restriction, cooldown 7 days, a second _keep it_ retires it. tuned with the matcher's weights before v0 (bible §22.6). _applied: bible §8.1, §9.1, §20, §22.6._
9. **grace windows.** **resolved, split by side:** the finder is nudged 72 hours after the viewing; the household 72 hours after the finder's _let's do it_, because before that the household may still be meeting people. _need a day_ keeps its 48 hours. _applied: bible §12.3, §19 screen 40, §20._
10. **a stayer's pass after the poster's invite.** **resolved, split by booking:** before a viewing is booked, the stayer's pass ends the invite and the finder hears the honest pass copy, so nobody's evening is wasted on a known no. after booking, the invite stands and the stayer's no counts in the tray. _applied: bible §8.1, §9.1, §19 screen 49, §20._ unblocks 49.
11. **the guarantee hand-off copy (§22.17).** **resolved as a rule, terms parked:** "i'll set it up", "i'll sort it" and the handoff's guarantee line ship only once a partner is signed; the final wording is set with the terms. the partner conversation stays parked in bible §22.17, before v0. _applied: bible §7.3, §8.3, §16.4, §18.20, §20, §21, §22.17._ unblocks 23, 25, p6 once the partner signs.
12. **finder onboarding while pending.** **resolved: kept.** the finder order is apply, pending, acceptance, onboarding. most finders arrive vouched or with a code and are instant. _applied: bible §5.1._

---

## 11. bible amendments this spec needs

**all applied in bible v3.1.**

1. **§5 rule 4, §7.1 act 5, §16.1, §19 screens 8 and 10:** the door line drops "you're in" (§1.1). _applied._
2. **§8.2, §19 screen 48:** the hosting tab appears at host link live; host-only accounts see hosting · chats · profile; screen 48 is the listing entering kasa's matching (§1.2). _applied, also in §9.4 and screen 48b._
3. **§9.4, §11.1:** a link applicant invited to view finishes onboarding before chat and booking open (§1.3). _applied._
4. **§5.1, §9.1, §10.1:** the poster applies like anyone and onboards while pending; the link goes live on approval; the poster's link approves the stayers (§1.4). _applied._
5. **§8.1:** the toast's undo returns the card to the reveal; the passed list restores it as _interested_. a declined swap sends the new card to the passed list. _applied._
6. the open register's amendment candidates, once decided. _applied (§10)._
