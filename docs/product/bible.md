# kasa - the product bible, v3.1

**status: final and reconciled, v3.1.** every item in this document is a decision, not an option. the only exceptions live in §22, the deferred-decisions ledger, and §23, the traffic ledger. both list items that are parked on purpose, each with a revisit trigger, so nothing silently vanishes. this document is the full product vision and the single source of truth for designing kasa's interface.

**how to read v3: one bible, two layers.** every section, mechanic and screen carries a tag.

- **[mvp]** - designed and built now.
- **[traffic · §23.n]** - the ideal future, kept in full and frozen until its trigger fires. the number points to its entry in §23, which holds the trigger. triggers live only in §23, so they cannot drift.

a tag on a section heading covers everything inside it, unless an item carries its own tag. no design or build work happens on a [traffic] item before its trigger fires (§21). an mvp build brief is derived from this file at the design-prompt stage. it is never a second bible.

**what v1 is, plainly:** a free host tool, a free finder conversation, and one paid human service (the abroad service, §16.4). everything else in this document waits for traffic.

**what changed in v3.1, from v3.** the mvp screens pass (november 2026, `claude/mvp_screens_spec`) found four gaps and twelve open questions. all are now decided and applied here.

- "you're in" lands once, at acceptance. the door now says "it's on me while this area fills up" (§5, §7.1, §16.1).
- the hosting tab appears when the host link goes live. an account with no search of its own sees hosting · chats · profile (§8.2).
- the poster applies like anyone and onboards while the application is read. the link goes live on approval, and it approves the stayers (§5.1, §9.1, §9.4, §10.1).
- an invited link applicant finishes onboarding before chat and booking open (§9.4, §11.1).
- the undo returns a card to the reveal. a declined swap sends the new card to the passed list (§8.1).
- a household pass before a viewing resolves the card. a disputed viewing returns it to matched (§8.1, §11.2).
- the verdict tray shows each candidate's own answer, including _let's do it_ and _need a day_ (§9.1).
- a stayer's no before booking ends the invite. after booking, it waits for the tray (§9.1).
- the host's review asks about the person's profile, not the listing (§12.1).
- a reporter hears only that a person read the report (§13).
- full names are exchanged at the handoff (§11.5, §22.2 resolved).
- the grace windows are set (§12.3).
- the cluster ask and the host preference prompt get starting thresholds (§8.1, §9.1, §22.6).
- whatsapp opt-in has its capture points (§22.10).
- the guarantee line waits for a signed partner (§7.3, §22.17).

**what changed in v3, from v2.5.** the final showdown (november 2026, `claude/showdown_decisions` and `claude/showdown_critique`) checked the bible against one part-time founder with zero supply. the bible now has two layers (above). the north star is days to fill a room, measured against the host's last fill (§1). the elo is frozen, and mvp runs two strike rules plus human review (§12.3). the paid door is frozen and mvp ships the free welcome only (§16.1). the guarantee answer is no longer a filter: it is a worth-knowing line, and a guarantee partner works behind the scenes (§7.3, §16.4). the pass is one tap with an undo and a 7-day passed list. the per-pass question is retired, and one cluster ask replaces it (§8.1). chat opens at mutual match. the silent number block is gone, and numbers wait for the handoff by stated norm. an in-chat call unlocks at booking (§11.1). act 3 promises precision, never outcome (§7.1). the two-weeks claim is gone until it is measured (§16.2). every real person is approved the same day, and realtors and spam get one honest line (§5.1). the club stays serious and gets its rules for not being annoying (§5). the leaver is a new host role, and the household profile comes from the stayers only (§9.1). the host review is asked on whatsapp, and the host's queue locks only after two unreviewed viewings (§9.1). the abroad search starts 30 days before landing, with up to 3 scout visits (§16.4). background matching (army, university, hometown) is kept as opt-in callbacks (§8.7). allergies get a hard filter for common severe allergens, plus free text checked by an llm (§7.3, §9.2). the hebrew face is frank ruhl libre, and russian replaces french in the tagline stack (§4). hosts and finders get two pitches under one brand (§4.2). the [traffic] triggers live in the new §23.

**what changed in v2.5, from v2.4.** a market research pass (november 2026, the `market_research` doc) checked the bible against the real market. roomly is a possible partner, not an asset being absorbed (§2, §5.1, §17). roommate-hosts are free, because rooms are the scarce side (§10.1, §16.2). the membership door stays designed but opens free, and switches to paid per neighbourhood only once supply is real (§7.1, §16.1). services that never touch the matcher can be sold, and the first one is the abroad service (§16.4, new principle §18.19). the beachhead widens to newcomers who don't run on hebrew facebook, and russian moves ahead of french (§2, §14). the protected space (mamad and shelter) becomes a listing fact (§9.2). what the landlord asks of a new tenant becomes a listing fact and a finder answer (§7.3, §9.2). remote viewing is a viewing type (§11.1). the host link is the first supply surface (§9.4). sublets are parked (§22.14). revenue estimates stay in the research doc, not here, because they are estimates.

**what changed in v2.4, from v2.3.** the completion package is resolved (§11.5, §12.4, §16.2, §22.4): it is named at the membership door as one clause and delivered only at match-confirmed, with no commercial commission in the roommate vertical at launch. carrot 1 is reframed from convenience to closure. a new principle §18.18 governs money kasa lets anyone else pay. the whole-apartment package is parked (§22.13). full mechanism: the completion package spec, a companion document.

**what changed in v2.3, from v2.2.** the shortlist was split into two stages (§8.1): the reveal is where kasa recommends, the shortlist is where the member commits, and nothing enters the shortlist without the member choosing it. explore is no longer a tab (§8.2). typography is single-face fraunces (§4.3). host onboarding forks by host type (§9.1). the listing wizard now carries three trust tiers, and location facts are derived rather than declared (§9.2). the close flow is per-slot (§11.5). the flexibility coach is new (§8.8). the hanging-verdict nudge is new (§12.3). em dashes are banned product-wide (§4.1).

a note on capitalization: kasa never uses uppercase letters in its brand, ui copy, marketing or internal documents. not in the logo, not in headlines, not at the start of sentences, not in acronyms. we're chill like that. this document refers to the product as "kasa" accordingly.

---

## 1. what kasa is [mvp]

kasa is a members-only apartment and roommate matching platform for tel aviv (expanding city by city), built around one idea: **your knowledgeable tel aviv insider friend who happens to have incredible apartment connections.**

the founding manifesto: _people today crave intimacy and personal attention. in a world of sterile, cold apps, we decided to make kasa a friend._

kasa's core is **roommate matching and shared living**. whole-apartment rentals are a designed expansion vertical, not the heart. that vertical carries its own structural weapon: kasa replaces israel's ancient cheque-and-guarantor rental machinery with digital contracts and rent rails (§16.3, [traffic · §23.3]). the strategy is unchanged: infiltrate the market through roommates and newcomers, the two segments where incumbents are weakest and pain is sharpest, and expand outward only once kasa is already everyone's preferred option.

kasa is a **transactional tool with a warm personality**. success is a member using kasa intensely for a short search, finding home, and happily closing the app, while the friend keeps in touch the way friends do (§12.6).

**the member is designed to be deleted; the household is designed to persist.** this distinction is doctrine. a finder who finds home owes kasa nothing and is never pursued for attention. a household living in a kasa apartment is standing supply, a listing waiting to happen the day a roommate announces they're leaving, and kasa keeps a light, honest line open to it (§12.6). retention as an engagement metric is banned (§21); household continuity as a supply asset is deliberate.

the aim that governs everything internally: **100% success rate, first try** - the right apartment, the right roommates, the right renter, matched correctly the first time. this is a direction, not a dashboard metric, and **never member-facing copy** (§7.1, §18.20). it is why kasa asks everything and cuts no corners on data.

**north star metric: days to fill a room, measured against the host's last fill.** supply is the constraint, and an empty room is the host's real pain (a joint lease makes it expensive for everyone still living there). the baseline is one tap in host onboarding: _"last time a room opened here, how long did it take to fill?"_ (§9.1). **secondary: confirmed matches per week.** both are honest by construction: neither can be moved by showing a member something, only by a room actually filling.

---

## 2. the problem and the market [mvp]

finding shared housing in tel aviv is chaotic, low-trust, and hostile to newcomers. the incumbents:

- **yad2 / madlan** - classified sections. functional for whole apartments, useless for roommate compatibility, zero human context, realtor-saturated.
- **keyz** - launched in 2026 by yad2's former deputy ceo. free listings plus paid promotion, built around whatsapp, funded, and fighting yad2 for supply.
- **facebook groups** - where roommate search actually happens today: unstructured, spammy, scam-prone, and brutal for anyone who doesn't read hebrew fluently.
- **roomly** - a small direct competitor (300-500 daily users, about 100 active listings, run by its founder as a social venture). kasa has no deal with it. it is the obvious partner, and that question is open (§17). its core flaw, which kasa explicitly corrects: everyone sees everything, producing spam and visual overhead instead of matches.
- **the rental machinery itself** - twelve post-dated cheques, bank guarantees that freeze a tenant's cash for a year, and the guarantor requirement that walls out anyone without an israeli co-signer. this hits olim hardest, the exact people kasa is built for.

what's missing across all of them is **meaningful context**: who are these roommates, what is this street actually like, is this listing honest, is this person reliable. that context is kasa's product.

**the newcomer beachhead.** recent immigrants are the core of the entry wedge, and the wedge is wider than olim: **everyone who doesn't run on hebrew facebook.** olim, international students, masa interns, lone soldiers. acute pain (no hebrew, no network, no local knowledge, no guarantor), higher willingness to pay, dense word-of-mouth communities, reachable through channels that already exist (§17), and structurally underserved by every incumbent. roughly a third of new olim are aged 18-35, and tel aviv takes more olim than any other city. in tel aviv most of them are russian speakers; western olim mostly settle in jerusalem, beit shemesh and ra'anana (§14).

**the sharpest version of the pain is searching from abroad.** no way to view, scam patterns aimed at exactly that person (an owner who is abroad, no live video, pay before viewing), and two to three months of temporary housing while the real search runs. kasa is built to be the first thing a newcomer hears about from another newcomer, and the only search they can run properly before they land (§16.4).

**the supply has to match the demand.** the host link (§9.4) rides the posts hosts already write. hosts on hebrew posts attract hebrew readers, who are exactly who the beachhead isn't. so the first 20 hosts come from english-language apartment groups and from hebrew posts that already welcome english speakers, and the newcomer share of each host's applicants is tracked from day one (§17).

---

## 3. positioning [mvp]

kasa is not "yad2 but prettier." yad2 is a digital classified section; kasa is a knowledgeable local friend with great real-estate connections and a members-only club behind the door.

- **the trust promise leads: "every flat is real. every person is real."** the club is the texture, never the pitch (§5).
- confident local expertise meets international sophistication
- exclusive without being exclusionary; efficient without being cold
- distinctly tel avivian, genuinely welcoming to newcomers
- **one brand, two pitches** (§4.2): hosts hear about the empty room, finders hear about the search they can run before they land.
- **avoid:** corporate speak, real-estate jargon, pushy sales language, corporate-site aesthetics, realtor energy, and club copy that insists on itself
- **embrace:** local references, casual warmth, insider knowledge, restraint

reference models to keep leaning on: **raya** for the club mechanics and its seriousness, **airbnb** for host consent models, the offline-transaction lessons and the first-names-then-full-names reveal, **hinge** for match mechanics (intro-with-interest, one-at-a-time reveal, structuring the awkward moment instead of letting it rot), **coffee meets bagel** for the undo (it started at one match a day, moved to many, and now sells rewinds of passes), **uber and airbnb** for running separate pitches to the two sides of one marketplace, **openrent** for undercutting the broker with rails, **football manager** for the scout-report display of fit (§8.4), **spareroom** for keeping the scarce side free, dating apps for invisible ranking. copy successful existing mechanisms; don't invent where proven patterns exist.

one law that sits above all mechanics: **the friend never lies.** no manufactured urgency, no fake scarcity, no dishonest system copy, no promise of an outcome kasa doesn't control. urgency shown in kasa is always real ("posted 3h ago", "2 viewings scheduled"), because a friend who lies to close a deal is a realtor. this law extends to computed facts (§9.2): a derived number carries the platform's authority, so a subtly generous walking time is a worse lie than a host's exaggeration. it extends to system behavior too: an input that silently swallows what the member typed is the system lying, which is why kasa never silently blocks anything (§11.1). and it extends to what kasa shows the side that is choosing: a true state is either shown or not, never hidden in a way that can be worked out by elimination (§9.1).

---

## 4. brand identity [mvp]

### 4.1 voice

kasa speaks like a tel avivi friend: quick, human, never boring. light language. think of the conversational quality of a great chat assistant, but leaner: short messages, no lectures, no filler. knowledgeable but never condescending, helpful but never pushy.

- **all lowercase, always.** no uppercase letters anywhere in kasa's interface, brand voice or documents.
- **no em dashes, anywhere.** not in ui copy, not in the friend's voice, not in marketing, not in internal documents including this one. use a spaced hyphen or restructure the sentence. this is house style, enforced without exception.
- the kasa conversational persona exists (it runs onboarding and lives in the chat surface) but it is **understated**: no mascot energy, no cutesy self-introductions. it just talks to you like a person who knows the city.
- the persona's job: get to know you fast, make it feel like a coffee conversation, never like a form. onboarding is long on purpose (§7), so the craft is making it an interview the member enjoys.
- the persona also carries bad news honestly and lands blame where it belongs: "they're taking their time on this one" - never vague system-speak that makes kasa look broken, never a lie that protects a host.
- **insider knowledge is curated copy, never free generation.** every credential-drop line (§7.1 act 2), every neighborhood fact, every vibe description in the friend's voice is drawn from a maintained city fact base written and reviewed by the team. the friend never improvises a fact. a hallucinated neighborhood detail is a lie published in the friend's voice, and the friend never lies. **before v0 ships, the fact base holds 3 neighbourhoods × 10 lines, in hebrew and english.** an llm may classify what a member typed (§7.3); it never writes a fact the friend says.

### 4.2 taglines, pitches and language anchors

- **welcome home / לא לדאוג / не переживай** - the trilingual stack anchors the brand across english, hebrew and russian. russian replaces french because in tel aviv the olim are mostly russian speakers (§14). the russian line is fixed as copy now and set in type only at the russian build, when the cyrillic face is chosen (§22.1, [traffic · §23.9]). _t'inquiète pas_ is kept for the french build.
- **one brand, two pitches.** the same friend, pointed at two different pains.
  - **hosts:** "תמלאו את החדר בלי 40 הודעות" - in english for english-speaking hosts: "fill the room without 40 messages."
  - **finders:** "the search you can run before you land."
- insider copy system (used at membership moments, never as banners): "you're in", "one of ours" / "משלנו", member-since dates. belonging language, applied once, at the moment it's earned (§5). "you're in" belongs to acceptance (screen 10) and nowhere else.
- **the name stays.** to russian speakers "kasa" reads as "касса", the cash register. the association is probably mild, close to cute, at medium confidence. one question about it goes into the russian-speaking olim interviews.

### 4.3 visual identity

**typography: fraunces, with frank ruhl libre for hebrew.** fraunces at six sizes carries the latin product: display, headline, title, body, caption, micro. variable axes locked at soft 100, wonk 0, weights 440-560. no secondary ui sans. the coherence of one voice in one face is the intended effect, and buttons, chips and tab labels are set in it deliberately.

**hebrew is set in frank ruhl libre**, decided in v3 because v0 ships hebrew. it is the open-source version of frank rühl, the most familiar hebrew book serif, a serif that sits well next to fraunces. it covers hebrew, latin and latin-ext, with a variable weight axis from 300 to 900, so the same 440-560 range holds. on hebrew screens, latin strings (names, numbers, brand words) stay in fraunces. the six roles and weights carry over unchanged; sizes are tuned at the design stage if hebrew reads small at the same point size.

the type scale:

| role     | size | weight |
| -------- | ---- | ------ |
| display  | 32   | 500    |
| headline | 24   | 500    |
| title    | 17   | medium |
| body     | 15   | 440    |
| caption  | 13   | 440    |
| micro    | 11   | 440    |

**cyrillic is still parked.** neither fraunces nor frank ruhl libre carries cyrillic. the russian build needs a companion face. **revisit: the russian build** (§22.1, [traffic · §23.9]).

**palette - the semantic token table.** every element maps to a token. ad-hoc color is forbidden.

| token                   | light                | dark                  |
| ----------------------- | -------------------- | --------------------- |
| background              | `#fdf8f0` cream      | `#262624` charcoal    |
| surface (cards, sheets) | `#f2e9dc` sand       | `#32302d` warm dark   |
| surface-raised          | `#ffffff`            | `#3b3833`             |
| text-primary            | `#262624`            | `#ede7dc`             |
| text-muted              | `#8a8378`            | `#9c968a`             |
| accent / primary action | `#e07a5f` terracotta | `#e07a5f` terracotta  |
| positive / confirmed    | `#7a8450` olive      | `#8c9663` olive-light |
| hairline                | `#e5dccb`            | `#454138`             |

shadows are warm charcoal-tinted, never hard black. spacing runs on a 4pt grid: screen margins 20, card padding 16, gap between cards 12, section gaps 28. radius: cards 20, sheets 24 on top corners, chips and buttons 12. minimum touch target 44px on every interactive element including small chips.

- **logo:** house-themed.
- **mood:** boutique and curated, not mass-market. mobile-first, designed for people walking neighborhoods and sitting in cafés.
- bilingual-aware by default: every screen works in rtl (hebrew) and ltr (english) with full mirroring, and later russian and french. layouts use flex and logical flow, never hardcoded left/right positioning.

---

## 5. the club - exclusivity, taken seriously [mvp]

**the club is kasa's personality, and it is real.** tel aviv runs on who-knows-who, and a door that means something is tel aviv coded. it is also a **quality-control mechanism**: its purpose is to keep out spam, realtors, bots and idle users "just looking around", so that every profile is real, every listing is honest, and matching can aim at first-try success.

**the balance is raya's: serious, quiet, never annoying.** raya feels serious because it doesn't talk about itself. it has an application, a code of conduct, and rules that are actually enforced. kasa can't borrow raya's rejection, because housing is need-based (§5.4.1). so kasa's seriousness comes from everything else, and from one rule above all: **every scarcity kasa shows is true.** the clubhouse lesson still holds: when exclusivity _is_ the product, opening the doors kills it. kasa's doors guard the value; they aren't the value.

**the rules of serious-not-annoying:**

1. **every gate is real.** a person reads every application. a vouch puts the voucher's name on the person they vouched for, visibly. phone and address are verified. nothing is a gate for show.
2. **every gate is fast.** hours, not weeks (§5.4.4). seriousness never costs the member time.
3. **scarcity is only ever true.** invites are counted because they are limited. a neighbourhood is closed because it isn't ready (§15). nothing is limited to manufacture desire.
4. **the club never describes itself.** no "exclusive", "elite", "vip", "lucky", "chosen". belonging language ("you're in", "one of ours", "member since") appears once, at the moment it's earned, and never repeats. **"you're in" lands once, on acceptance (screen 10).** the door that follows onboarding does not repeat it (§7.1).
5. **the rules are short, firm and accepted at entry.** the community guidelines fit one screen and are accepted with one tap at acceptance, like raya's code of conduct. they are enforced quietly (§5.2, §12.3).
6. **the club never explains a limitation.** "not open in jaffa yet - i'll tell you the day it is" is a fact, not a velvet rope. the friend never says "we're selective."
7. **the trust promise leads.** "every flat is real. every person is real." is the line. the club is the texture under it.
8. **weight is stated once, never quantified.** the invite screen says plainly: "your name goes on this one." that is the whole mention. what a bad vouch costs is never shown (§5.1).

### 5.1 entry, invites, and the referral trio

- **vouched application, not a waitlist.** new users apply through a short conversational flow. entry paths: an invite code from a member, naming members who can vouch, or a plain application. (a host link applicant is not a member; finishing onboarding makes them one, §9.4.)
- **every real person is approved the same day.** a vouched applicant is approved instantly, because the vouch is the vetting. everyone else is read by a person (at launch, the founder) and approved within hours. housing search is urgent and israelis will not tolerate a mystery queue.
- **the finder's order is fixed:** apply, pending (if any), acceptance, then onboarding. most finders arrive vouched or with a code and are instant, so the plain applicant's wait is hours, never days.
- **the poster applies like anyone.** a host who posts a room goes through the same entry. hosts recruited by hand get an invite code, so they are approved instantly. for anyone else, **host onboarding runs while the application is read**, and the host link goes live the moment they're approved (§9.4). for a poster, the pending state is a line on the household card, not a wall.
- **the poster's link approves the stayers.** a stayer joining the household through the poster's link (§9.1) is approved by it, with the poster's name on them, the same way a vouch works. they still accept the community guidelines themselves (screen 10).
- **the pending state is a designed screen, and it is short.** it states the fact: _"a person reads every application. usually within a few hours."_ **there is no indefinite pending** (§21). raya's limbo works because raya is optional; housing isn't, and silence would be rejection by silence, which §11.3 forbids.
- **realtors and spam get one honest line.** _"kasa's for people looking for a home or a roommate. this account looks like it's here for something else. if i got that wrong, reply here and a person will look."_ the reply goes to the founder. this is the mvp appeal path (§12.3). no screen mentions roomly until a deal exists (§17).
- **named, scarce invites.** each member holds 3 invites. an invite is personal and visible: "shalev vouched for you." invites share natively via whatsapp, because that's where israeli word of mouth lives. the vouch graph is recorded and is a foundational trust asset. **more invites are given on request**, by the friend, and when they're not, the reason is honest: _"you've got two out that haven't joined yet. once they're in, i'll give you more."_
- **the vouch graph is the mutual-friends layer kasa can see.** where two people were vouched by the same member, the scout report says so: _"noa vouched for both of you."_ this is the strongest friends-opinion signal available, and it needs no contact upload (§8.4).
- **the referral trio.** rewards for good vouching are social currency and remembered standing, never tokens:
  1. **successful vouches expand your invite allowance** (3 → 4 → 5). good judgment earns more of the scarce thing, the raya mechanic. this needs vouch outcomes to be scored, so it waits for the elo. [traffic · §23.1]. in mvp, the allowance is fixed and more are given on request (above).
  2. **kasa remembers.** a member whose vouches turned out well, and who completed their own match inside kasa (§11.5), returns to a discounted membership, stated warmly at re-entry: "you brought good people - this one's on friendlier terms." it is the friend expressing gratitude, never a points ledger. it discounts a fee that doesn't exist in mvp. [traffic · §23.5]
  3. **the liability stays hidden.** vouching has skin in the game: an invitee who turns out to be a spammer or a realtor costs the voucher standing in the elo. the weight is stated once ("your name goes on this one") and never advertised, quantified, or surfaced beyond that. [traffic · §23.1]. in mvp, a bad invitee is a fact the founder sees in review.
- **invites refresh at the closing moment** (§11.5): the member receives fresh invites exactly when they're happiest with kasa and most likely to hand them to someone who deserves one.
- **new members enter at neutral standing.** nobody starts in a basement. an oleh with no vouch history and no reviews is not deprioritized against a connected sabra. among new members the playing field is level, and standing moves people _down_ from neutral for misconduct, never up from a pit. in mvp this holds trivially, because the only marks are the strike rules (§12.3). matching actively encourages olim to find each other.

### 5.2 conduct and sharing

- **membership is revocable, and this is stated plainly** in the community guidelines: kasa reserves the right to remove any membership that no longer strengthens the community. the standard, adapted from raya's dinner-party test: would this person make a viewing pleasant, honest, and on time?
- **profiles stay inside.** the community norm, stated in the guidelines: profiles are someone's home search, not content. no technical screenshot blocking anywhere: hostile blackouts are bank energy, not friend energy. profile screenshots get no technical response.
- **numbers wait for the handoff.** the guidelines say it once: phone numbers are exchanged at match-confirmed, not before. this is a norm, never a block: nothing a member types ever vanishes (§11.1). the call israelis make before letting a stranger in happens inside the chat (§11.1).
- **listings are shareable through the front door.** [traffic · §23.14] home search is a co-decision (your mom, your best friend, your partner get a vote), so kasa gives the sharing instinct a sanctioned path: when a screenshot of a listing is detected, a friendly prompt offers the real thing: "want a proper share card instead? looks better and your friend can peek inside." the **share card** is watermarked, beautiful and privacy-stripped (photos, rent, neighborhood, vibe, never household member details), and deep-links to the **kasa preview page**.
- **the preview page shows the apartment, never the humans.** [traffic · §23.14] the listing in read-only form behind a soft door ("this is inside kasa - apply to see more like it"): photos, rent breakdown, neighborhood, vibe description. the household section does not render: no faces, no names, no roommate profiles. the leak becomes the ad; the ad becomes the invite funnel; the people stay behind the door.
- **first names only** across the product, until the handoff moment, where full names are exchanged (§11.5).
- **constrained consumption:** matches arrive through the reveal and are held in a capped shortlist (§8.1), never as an infinite scroll and never as a deck.
- **reporting is always available.** every profile, household, listing and chat carries a quiet report path. it is never prominent and never absent. the reporter hears that a person read it, and nothing more (§13).

### 5.3 anti-realtor design

realtors are excluded by structure, not just by rule:

- **one apartment per account, period.** a fee does not repel realtors (₪140 is nothing next to a broker's month), so roommate-hosts pay nothing (§16.2) and structure does the work. on the homeowner side the rails model (§16.3) deletes the broker's fee entirely, which offers a realtor nothing to farm.
- personal profiles and phone verification are required for every account.
- listing limits, community reporting, and a realtor blacklist backstop the structural defenses.
- **relist pattern detection** [traffic · §23.19]: the same apartment cycling on and off unnaturally is an anti-fraud signal watched by the trust system. it is strictly a realtor/fraud detector, never an inference about match quality (§12.6). **the detector's definition of healthy churn:** same household, new open slot, normal tenure between listings is the shared-living market working. the detector targets the farming pattern: rapid cycling, no completed matches, shifting contact profiles. (full heuristics: §22.7.) in mvp, the founder watches for this by hand.
- **derived location data is itself an anti-realtor mechanism** (§9.2). there is no free-text field in which anyone can write "steps from the sea." distance claims are computed or absent.
- expected adaptation: realtors posing as private owners. countermeasures: the one-apartment ceiling, phone verification, listing-address verification (§13), the vouch graph, the honest decline line (§5.1), and revocability.

### 5.4 risks of exclusivity in kasa's vertical and clientele - and mitigations

housing is not dating; exclusivity mechanics need adaptation, not blind copying:

1. **housing is need-based.** being excluded from an apartment platform stings more than being excluded from a dating app, and carries fairness optics and legal exposure: israeli anti-discrimination law applies to services. therefore: **vetting criteria are strictly behavioral** (honesty, reliability, realness, conduct), never demographic. the bible bans any gatekeeping signal derived from origin, religion, ethnicity or status. and kasa never rejects a real person who wants a home (§5.1).
2. **newcomers lack local networks, and vouching requires one.** correction: **partner entry channels.** olim community organizations, ulpanim, masa program providers, the lone soldier center and nefesh b'nefesh's lone soldiers program, tau international, secret tel aviv, and olim instagram and whatsapp communities receive invite pools. in mvp these are plain invite codes, which make approval instant. the dedicated partner entry screen waits for traffic [traffic · §23.21]. combined with same-day approval for everyone, the beachhead is never structurally disadvantaged by the club it was built for.
3. **scarcity can throttle liquidity.** a marketplace needs density; invites must scale with supply-side needs. rule: gate _quality_, never _quantity_. invite allowances expand when listing supply grows and on request; they tighten when spam pressure rises.
4. **urgency mismatch.** apartment hunting runs on a clock. every gate in kasa resolves in hours. any queue that holds someone longer than a day defeats the product.
5. **small-market anonymity limits.** tel aviv is a village. reviews are sealed (§12.1), never shown to the reviewed party or anyone else, so there is nothing to guess the author of.

---

## 6. users and archetypes [mvp]

### 6.1 roles

- **finders** - searching for a room with roommates, or (expansion vertical) a whole apartment. a finder searches solo in mvp. searching as half of a **duo** (§10.2) waits for traffic [traffic · §23.2].
- **roommate-hosts** - the people of an apartment with an open slot. they never pay (§16.2). their consent model is mutual match. the role has three shapes (§9.1):
  - **the leaver** - the roommate moving out, who posts and sifts because they need a replacement to get off the joint lease. in tel aviv this is often who the host actually is.
  - **the stayers** - the roommates who will live with the new person. the household's habit profile comes from them only.
  - **the household filling a room** - nobody is leaving (a room was already empty). one stayer posts and sifts.
- **homeowner-hosts** [traffic · §23.3] - private owners renting a whole apartment. no personality onboarding; their requirements attach to the **listing**, not to a personal profile. their consent model is filter-first availability with an exception veto (§9.3). one apartment per account. multi-property owners are structurally out.
- **households** - the shared-living unit object. see §10.
- **duos** [traffic · §23.2] - two finders searching as a linked unit. see §10.2.

### 6.2 archetypes (drive the adaptive onboarding)

there are no modes. there is one conversation that adapts. archetypes kasa recognizes and tailors for include:

- **oleh / olah** - solo or seeking roommates; language needs, no local network, needs neighborhood guidance ("recommend me"), often needs everything explained, including the rental machinery kasa replaces.
- **post-idf** - just released, often first apartment, budget-tight. army background is an opt-in callback (§8.7).
- **student** - semester rhythms, university proximity, city likely beersheba or tel aviv. includes international and exchange students, who today are sent to facebook groups by their own universities.
- **young professional** - knows the city or doesn't; commute anchors; budget clearer.
- **young couple / young family** [traffic · §23.3] - typically whole-apartment seekers (expansion vertical), different filters, no roommate matching. (a couple seeking one room in a shared flat is handled as a duo, §10.2.)

**the abroad state - a modifier, not an archetype.** it attaches to an oleh, a student, an intern, or an incoming lone soldier who is still outside israel. **dates lead, not neighbourhoods:** the landing date, how long the temporary place lasts, when the real move happens. **the search activates 30 days before the move-in date the member needs**, because rooms here go up 2-4 weeks out (§8.1, §16.4). viewings default to remote (§11.1), and the abroad service is offered once, plainly (§16.4). variants kasa tailors for: the incoming lone soldier (base and leave rhythm matter more than a commute) and the masa intern or exchange student (a fixed end date).

each archetype gets its relevant questions in full; irrelevant questions are never asked. an oleh is never asked about army service; a post-idf sabra is never asked which country they came from.

---

## 7. onboarding - the conversation [mvp]

onboarding is a chat, never a form. it runs in the same chat surface used for everything else in kasa. **everything is mandatory, and the conversation is long and thorough on purpose**, because the promise is precision. the fix for its length is craft, not cutting: a fun interview the member enjoys, with the payment moved to after the demo. (the one partial intake in kasa is the host link's, and it unlocks only that host's sorting, §9.4.)

**the kill line.** completion is measured per act. if fewer than 60% of starters finish, the longest act is cut first. the conversation is never replaced by a short intake (§21).

### 7.1 the five acts

**act 1 - the dream.** the first questions cost nothing emotionally and are genuinely fun to answer: which city, what does home look like, beach person or city-center person, is a balcony worth paying for, who do you want to come home to. desire first: the member states what they _want_ before kasa asks anything about _them_. as answers land, **the member's home-spec visibly assembles on screen**, piece by piece. that is the progress mechanism (no points, no bars, no gamification: what grows is _their home_).

**act 2 - the credential drop.** before questions get personal, kasa proves it's worth talking to. the member says florentin; kasa reacts like someone who's lived there: "florentin's great but thursday nights are loud, that a problem?" every credential line is **curated copy from the maintained city fact base (§4.1)**. a neighbourhood with no fact-base line gets no credential drop rather than an invented one.

**act 3 - the contract, stated once.** at the hinge into personal territory, one warm message names the deal. **it promises precision, never outcome**, because kasa can't promise the outcome: the host and the finder decide. the direction: _"okay - now the real questions. i ask everything so i never waste your evening on the wrong flat. a few minutes of honesty, i handle the rest."_ price named, payoff named, length named. **this beat is a designed screen, not a note.** the old line ("i promise everything: the right place, the right people, first try") is retired (§21).

**act 4 - sensitive fields, batched late, each with a why.** kosher, allergies, accessibility, gender preferences, language preferences, the guarantee answer, and the opt-in background fields (army, university, hometown). asked last, when trust is highest. every sensitive question carries a one-tap "why do you ask?" that answers in one honest line. the why-line is also the plain-language consent mechanism required under israeli privacy law (§13). **only real dealbreakers are collected as sensitive data** (§13); the background fields are opt-in, one by one.

**act 5 - land on the payoff, then the door.** the conversation ends on three beats.

1. **the read** (§8.7): the friend reflects the member back in one warm line and asks for confirmation. "not quite" opens a one-line correction field, which is a designed state.
2. **the true count.** the friend states what the understanding found, in real numbers only: "i've got 14 places you'd like - 3 look really right." this count describes the **invisible queue** (§8.1), not the shortlist, which is empty until the member chooses something. never inflated, never rounded up; if supply is thin, the honest variant: "give me until tonight - i don't show junk."
3. **the door.** in mvp the door is the free welcome: _"it's on me while this area fills up."_ it does not say "you're in": that landed once, at acceptance (§5 rule 4). the paid door (§16.2) is frozen [traffic · §23.4]. **the first sequenced reveals begin immediately**: no gap, no "we'll be in touch."
   - **the abroad exception:** a member whose move-in date is more than 30 days out gets the honest parking line instead of an empty reveal: _"rooms here go up 2-4 weeks out. i start on the 3rd."_ anything that already fits their dates still reveals immediately (§8.1). the abroad service is mentioned here once (§16.4).

### 7.2 the pace law

**typing is the exception.** the median answer is a tap; the median question is one short line; two consecutive typed answers is a design failure. tap-based choices, smart defaults, progressive disclosure. every question is ruthlessly budgeted. where free text exists at all (the read's correction, the allergy line, the intro composer), it is always optional and always escapable in one tap.

### 7.3 question domains (assembled per archetype)

city (tel aviv; beersheba later, §15) · **where you are right now (in israel / abroad, with the landing date)** · roommates or alone · **searching solo or with someone** (in mvp, a pair answer gets an honest line: _"pairs are coming. for now you each search solo and i'll flag flats with two open rooms."_ the answer is the duo trigger's measure, §23.2) · know-the-city vs. "recommend me" · budget (rent understood as total including bills) · rooms, balcony/roof, view · **the protected space** (must have a mamad in the flat / a shelter close by is enough / don't mind) · **anchors: the real places that matter** (the beach, dizengoff, florentin, the light rail, a specific café, a university, a workplace) · move-in timing and urgency · lifestyle rhythm (work/study, hours, home habits) · household-habit taps · **the language chain (below)** · smoking · pets · kosher · gender and roommate-gender preferences · **severe allergies (below)** · accessibility needs · **the guarantee answer (below)** · **background, opt-in (below)**.

anchors collected here are the same object edited later in profile (§8.2) and are what every derived distance is computed against (§9.2).

**the guarantee answer - the guarantor wall, made passable.** most landlords want guarantors or a promissory note from every name on the lease, and a new roommate is added to that lease (§11.5). a newcomer without an israeli guarantor hits this wall at the worst moment: after they've chosen. a hard filter would wipe out the beachhead's inventory, so it isn't one. kasa asks early: _"an israeli guarantor for the lease:"_ - i have one / i don't. the why-line: _"most landlords want one from everyone on the lease. if you don't have one, i'll sort it through a digital guarantee instead."_

- the answer matches against the listing's tier-3 field for what the landlord asks of a new tenant (§9.2). **it is never a filter and never lowers a card's rank.** where the two don't fit, the card carries one worth-knowing line: _"the landlord wants a guarantor. you don't have one - a digital guarantee covers it, and i'll set it up."_
- **behind the scenes, kasa partners with a digital guarantee provider** (wecheck or similar) to make that path easy for the member. the member gets help, never a sales pitch. kasa takes no commission in the roommate vertical (§16.4, §18.18). the partner's terms: §22.17.
- **the promise waits for the partner.** the worth-knowing line's _"i'll set it up"_, the why-line's _"i'll sort it"_ and the handoff's guarantee line (§11.5) ship only once a guarantee partner is signed. until then they are a promise kasa can't keep, which §18.20 forbids. the line's final wording is set with the partner's terms (§22.17).

**severe allergies - structured first, free text checked.** an allergy is a dealbreaker only where something at home can trigger it.

- **taps first:** _"anything you're seriously allergic to?"_ - cats / dogs / peanuts / tree nuts / sesame / fish or shellfish / something else / nothing. the tapped ones are **hard filters** against the listing's pets field and its kitchen-allergens field (§9.2).
- **"something else" opens one optional free-text line.** an llm checks that it is a real medical allergy and maps it to a structured entry. anything that isn't a medical allergy is not stored, and the friend says so in one line: _"i can only use real allergies here."_ this is what stops prejudice being smuggled into a health field (§13).
- a verified free-text allergy that no listing field covers rides with the finder's interest to the host as a question: _"severe latex allergy · ok at yours?"_, answered at the invite/pass step (§9.1).
- the why-line: _"if someone's allergic to something in the flat, i need to know before i send them over."_

**background - opt-in callbacks, never filters.** in israel, shared background is a real connector: it's how people find mutual friends and gauge a roommate through friends' opinions. so kasa asks, opt-in per field, with a why-line:

- **army** (where archetype-relevant): unit or role, in the member's own words or skipped.
- **university**: institution and field, or skipped.
- **hometown**: asked as a city name, or skipped.
- why-line: _"if you share something with someone, i'll tell you. it never hides anyone from you."_
- how it is used: §8.7. hometown is never used to infer origin, religion or ethnicity, never ranks anything, and never reaches a homeowner's tenancy slice (§8.4, §13).

**the language chain - conditional, per the pace law.** language is a matching input, never a translation layer (§8.7).

- **olim always declare languages spoken well** (multi-tap: hebrew / english / russian / french / other), plus:
  - functional hebrew, measured in context, never as self-assessed fluency: _"a whatsapp group in hebrew for the apartment - bills, plumber, drama. you:"_ - totally fine / i manage, slowly / honestly, prefer not.
  - _"living with fellow olim:"_ - prefer it, honestly / nice but not important / no preference.
- **non-olim get one gate question:** _"a roommate whose hebrew is still ulpan-level:"_ - no problem, i'll practice my english / fine if we share some language / prefer full hebrew at home. only if the answer is anything other than "prefer full hebrew at home" does the languages-spoken multi-tap appear.
- language preferences are the **member's own stated preferences**, exactly like gender preferences. kasa never filters or gates anyone by origin (§13).

### 7.4 the rejoin retrospective [traffic · §23.18]

when a past member returns to search again, the onboarding conversation's **mandatory first stop** is the retrospective: "so how was the florentin place?" - a short structured review of the previous apartment, household and (where applicable) homeowner. it is not a form; it is literally what a friend asks over coffee, and it back-fills the outcome record (§12.6). the returning member re-enters as a known, trusted friend.

---

## 8. the finder experience [mvp]

### 8.1 the reveal and the shortlist - two stages

the heart of the app. **kasa recommends in the reveal; the member commits in the shortlist.** nothing enters the shortlist without the member choosing it. this separation is doctrine: it is what makes the shortlist _theirs_ rather than a feed with a cap on it.

#### stage one - the reveal

- **one candidate at a time. always.** the reveal is a single full-bleed card: photo, the essentials, the friend's line. the member cannot see two at once, cannot skip ahead, and never learns how many are behind it. the only way back is the undo (below).
- **the reveal is not a deck.** the moment a member can flick through a stack of candidates, kasa is a browse surface with extra steps. one card, present, demanding an answer.
- **gesture and buttons are equivalent.** the card supports swipe-left-to-pass and swipe-right-to-interested as gesture shortcuts for the same two buttons. a gesture on a single card is not a deck; it is a faster tap.
- **two verdicts: interested or pass.**
  - _interested_ moves the listing into the shortlist and opens the intro composer (§8.3).
  - _pass_ is **one tap, with no question.** a short toast follows: _"passed · wait, bring it back."_
- **the undo.** with thin supply, one thumb slip can lose one of a member's three real options. coffee meets bagel learned this and sells rewinds; kasa gives it free. the toast's _"wait, bring it back"_ **returns the card to the reveal**, on the spot, to be decided again. after the toast is gone, **passed cards stay recoverable for 7 days** in the passed list, reached from profile and never from home (§19, screen 26b). **a card restored from the passed list goes to the shortlist as _interested_**, through the swap prompt if the shortlist is full. a passed listing that has since filled shows as gone and can't be restored.
- **delivery is supply-driven, never clock-rationed.** a strong fresh listing enters the queue the moment it exists, and reveals the moment there is room. kasa never withholds a live match to respect a schedule.
- **the abroad parking line is not a clock.** for a member whose move-in date is more than 30 days out, the search parks with an honest line (§7.1). a listing whose move-in date already fits theirs reveals immediately. only listings that couldn't fit them anyway wait.
- **sequenced reveals.** when more than one candidate is waiting, reveals run back to back: resolve one, the next appears immediately. this is the normal mechanic, not a special mode; it simply looks different when the queue is deep. it is at its most visible in the first session (below).

#### the cluster ask - replaces the per-pass prompt

a pass is a high-value signal, but a question on every pass interrupts the reveal, and the reveal stays smooth. so kasa asks **once, after a run of passes that cluster on one constraint.** without per-pass reasons, the cluster is read from what the passed listings share against the member's spec (rent above a line, one neighbourhood, more roommates than stated).

- **the starting threshold:** 3 of the member's last 5 passes share one constraint. a restored pass is not counted. this is a launch dial, tuned with the matcher's weights before v0 (§22.6).
- **when:** after the current reveal resolves, never in the middle of a sequence, never as a modal. a line in the friend's chat. never inside onboarding, a courtship moment or the first session.
- **the shape:** _"you've passed 4 in a row over ₪4,500. is your real ceiling lower than you told me?"_ - yes, update it / no, keep going. _yes_ updates the preference in profile, with a one-tap undo.
- **once per cluster.** declining is remembered. the same cluster is not raised again for 7 days and 5 new reveals, and a second decline retires it (coach spec §7.1).
- **never on a firewall item:** language, allergies, accessibility, kosher, gender, smoking inside, the protected space (§8.8).
- this is the standalone mvp version of the flexibility coach's third surface (§8.8). the full coach is [traffic · §23.7].
- the retired per-pass prompt (_"why didn't you like it? should i update your preferences?"_, reason chips, the "i just didn't like it" escape) is recorded in §21 so it is not reintroduced by accident.

#### stage two - the shortlist

- **the shortlist holds at most four active listings** (launch value; a tuning dial, not doctrine). it contains only listings the member said yes to. there is nothing to scroll below the fourth card, ever.
- **the card lifecycle:** interested → considering → matched _(chat open)_ → viewing scheduled _(locked)_ → review pending _(locked)_ → **pending their answer** _(locked)_ → resolved _(slot opens)_.
- **locked versus unlocked.** a card is _locked_ once a named person is committed: a viewing is scheduled, a review is pending, or a verdict is out. _interested_, _considering_ and _matched_ cards are unlocked. this distinction governs the swap rule below. dropping a _matched_ card, where chat is already open, sends the household the honest finder-pass copy (§11.3), so nobody is left talking to silence.
- **a household pass before any viewing resolves the card.** the slot opens and the finder gets the honest pass copy (§11.3). this covers a pass at the consent gate and a stayer's pass that ends an invite (§9.1).
- **a disputed viewing returns the card to _matched_** (§11.2): unlocked, no review sheet, and the queue lock does not arm. the finder can rebook or move on.
- **resolution is the currency.** consuming doesn't refill the shortlist; _deciding_ does.

#### when the shortlist is full

a strong new candidate appears and all four slots are taken.

- **the reveal still fires.** withholding a live match to protect a full list is exactly the rationing §21 forbids.
- **tapping _interested_ opens the swap prompt**, offering only the member's **unlocked** cards as candidates to drop. the judgment is "is this better than the weakest thing i'm holding," which is one comparison against one card, not a tournament.
- **if the member keeps the list as it is**, the new card goes to the passed list, restorable for 7 days like any pass.
- **locked cards are never offered.** kasa never proposes cancelling a scheduled viewing, dropping a pending review, or abandoning a verdict to make room. a friend does not tell you to blow off plans for something shinier. **the member can always cancel a viewing** through the card or the chat, with the household informed and §11.4 applying; kasa simply never suggests it.
- **if every slot is locked, the reveal holds and the friend says so honestly:** "you've got three viewings this week. i'm holding two good ones for when you surface." the pipeline self-throttles on seriousness, and the throttle only applies to members who earned it.

#### the first session

the moment after the door is the demo of the thing the member just joined, and it is the only moment when the friend genuinely has a backlog.

1. reveals fire in sequence, resolved one at a time.
2. sequencing ends when the shortlist fills, or when the honestly-right candidates are spent, whichever comes first. never at a round number.
3. **the cadence line lands, so no false expectation is set:** _"that's everything i'd saved up for you. from here it's as they come. i'll text you the second something's right, and quiet days are real days, not me sleeping."_
4. **then the flexibility offer, if real near-misses exist** (§8.8). [traffic · §23.7]

#### everywhere else

- **no forced expiry, ever.** kasa informs and suggests; it never confiscates a slot.
- **waiting states show fact, not verdict.** a card stuck on a slow host reads "waiting on the household · 2 days," with the friend's aside doing the honest attribution: "they're taking their time on this one - want me to keep it warm, or move on? your call." a one-tap _move on_ releases the slot only if the finder chooses.
- **the morning digest is a summary, not a ration.** "2 new since last night, one's interesting" recaps what already happened. in mvp it arrives on whatsapp (§17).
- **the honest empty state.** "nothing worth your time today - i'd rather send you nothing than junk. here's what i'm watching for you." repeated thinness triggers the flexibility coach (§8.8) once it ships; in mvp, the cluster ask is the only prompt.
- **urgency is always real.** "posted 3h ago," "2 viewings scheduled" - true facts that motivate.

### 8.2 the map, anchors, and navigation

**explore is not a tab.** kasa's bottom navigation is **home, chats, profile**, with **hosting** appearing as a fourth tab **the moment the host link goes live** (§9.4), not when the listing does. **an account with no search of its own sees hosting · chats · profile**, with hosting first and no finder home. a browse destination in the tab bar teaches members there is something to browse, and there isn't.

- **anchors live in onboarding and in profile.** the real places that matter to a member are collected in §7.3 and editable at any time from profile. they are matching inputs and the reference points for every derived distance (§9.2).
- **the map is a view toggle on home**, not a destination. [traffic · §23.8] it shows the member's own shortlist positioned against their own anchors. it never renders inventory the member has not been matched to.
- **the honest answer to curiosity.** [traffic · §23.8] tapping an area with nothing in it returns a fact rather than an empty map: _"nothing in your range there right now - i'm watching it."_
- **spatial understanding lives on the card.** every shortlist card and listing carries computed walking times to that member's own anchors, which is more useful to a newcomer than a map they must interpret. in mvp this is the whole of kasa's spatial design.
- strictly city-scoped: a member sees exactly one city (§15).

### 8.3 listing detail

- guided, labeled photos by room type (living room, kitchen, shower, room), validated at upload.
- **mandatory video walkthrough** on every listing, no exceptions. newcomers are taught that refusing a video tour is a scam sign.
- embedded dynamic google street view.
- **rent shown as a full breakdown including utilities and bills**, never just a number.
- **derived location facts, computed and uneditable** (§9.2): walking time to each of the viewer's anchors, to the nearest light-rail and bus stops, to a supermarket, and to the nearest public shelter. real routing, walking mode, door to door. a distance that can't be computed doesn't appear.
- **the protected space, stated plainly:** mamad in the flat, protected space on the floor, shelter in the building, or none. a claimed mamad is confirmed in the video (§9.2).
- **what the landlord asks of a new tenant:** guarantors, a promissory note, a deposit or bank guarantee, or nothing extra (§9.2 tier 3). where it doesn't fit the viewer's guarantee answer, the worth-knowing line and the partner path (§7.3), once the partner is signed.
- **the kitchen allergens**, where declared (§9.2 tier 3).
- honest neighborhood vibe description in the insider-friend voice, drawn from the curated fact base (§4.1).
- **the household section:** each staying roommate's profile: age, work/student status, smoking, hobbies, photo. the leaver is not shown as a future roommate. a stayer who hasn't joined yet is not shown. (never renders on the public preview page, §5.2.)
- **open capacity, stated plainly:** a listing with two open slots says so, with the household's fill preference where relevant (§9.2).
- **"kasa verified · we've been here"** badge on listings kasa has physically visited (§13).
- **the listing answers everything.** finders don't ask questions before a viewing. they leave. so the listing must resolve every reasonable pre-viewing question by itself, even though chat now opens at mutual match (§11.1). **the mirror rule (§9.2) makes this structural**: no finder question exists without a listing field that answers it. if beta shows finders bouncing over one recurring question, that question becomes a wizard field.
- clear flow: interested (from the reveal) → intro composer → mutual match (chat opens) → calendar → viewing. all in-app.

### 8.4 adaptive per-viewer profiles - the scout report

a profile (person, household or listing card) renders differently for each viewer, in **scout-report format**: the concise view leads with **why it fits**, then **worth knowing**, with everything else folded away but available on demand.

- **why it fits** - the genuine advantages, stated even when obvious, because every "fits" line is a callback to something the member said in onboarding: "quiet mornings like yours · 5 minutes from the beach you asked about · budget lands with room to spare." **background callbacks live here** (§8.7): "you both did tau engineering," "noa vouched for both of you."
- **worth knowing** - the honest mismatches, same visual weight, never buried. the guarantee line lives here, with its partner path (§7.3).
- advantages first, mismatches honest, **no score anywhere**: no percentage, no grade, no verdict. a card that names its own flaws is a card the member trusts.
- full data collected once; relevance-sliced at display. this is both the ux answer and the privacy answer. in the homeowner vertical, the slice a homeowner sees is strictly **tenancy-relevant**, never the personality profile and never the background fields.

### 8.5 listing types never mix

a finder is either looking to live with roommates or not, decided in onboarding. shared-living listings and whole-apartment listings never appear in the same queue. (whole-apartment listings are [traffic · §23.3].)

### 8.6 search lifecycle

a search is an active, time-boxed state. when a member finds home, the **match-confirmed** event fires (§11.5), they get a closure moment (§12.4), and can happily close the app. their membership remains, and the friend keeps lightly in touch (§12.6).

**there is no pause-my-search screen** (§21). nobody opens an app to declare they are busy. the mechanism that does this job is the hanging-verdict nudge (§12.3), which ships in mvp as a courtesy to the side that's waiting.

### 8.7 the compatibility layer

kasa matches roommates on **behavioral compatibility, never personality typology.** typology-based algorithms (eharmony's "29 dimensions," the mbti apps) never demonstrated predictive power: their questionnaires were marketing, not science. roommate compatibility lives in logistics, not chemistry. what predicts shared-living success is similarity in a handful of daily habits: cleanliness standards, sleep/wake rhythm, noise tolerance, guest frequency and general conscientiousness. kasa collects exactly these and weighs them above everything else.

- **the signal is invisible and conversational.** compatibility traits are captured through lifestyle taps inside the onboarding conversation: no quiz, no personality section.
- **questions are engineered against social desirability bias:**
  1. **ask what they want to receive, not what they do.** "are you clean?" invites flattery; "what apartment state makes you comfortable?" doesn't.
  2. **ask what bothers them about others.** people underreport their own flaws but report their irritations truthfully.
  3. **every option is a tribe, never a grade.** no answer reads as the responsible-adult choice.
- **the sample taps** (four to six per member):
  - _"your ideal apartment at 23:00 on a tuesday:"_ - quiet, everyone's in their rooms / someone's cooking, music on / empty, we all have lives
  - _"a roommate's dishes from last night are in the sink. you:"_ - honestly don't notice / notice but whatever / it lowkey stresses me
  - _"the best kind of home is:"_ - the place everyone gathers / calm base, social elsewhere / a bit of both, with warning
  - _"roommates who share groceries:"_ - love it, that's family / some staples, sure / mine is mine, yours is yours
  - _"if something bothers you at home, you want a roommate who:"_ - says it straight, same day / picks the right moment / leaves a note and moves on
  - the language-chain taps of §7.3.
- **one beat before the habit taps:** _"no wrong answers here - i'm not judging, i'm matching. lie to me and you get roommates you hate."_
- **the shared-language hard rule.** no match is ever shown where the two sides share zero functional language. this is physics, not preference. **there is no translation layer for user-generated content, ever.**
- **stated preferences set the match; revealed behavior corrects it.** answers are hypotheses. reviews and outcome data (§12.6) silently re-weight a member's habit profile over time. **the cluster ask (§8.1) and the read's correction are the fastest correcting signals in the system.**
- **the same correction applies to households, where it matters more.** roommate-hosts have a stronger incentive to flatter, because they are filling a slot. the counterweight is the review stream: a household that describes itself as quiet and keeps generating "small surprises" reviews gets matched as what it is, not as what it wrote.
- **habit similarity over type similarity.** two night owls with nothing else in common beat two identical personality types on opposite schedules, every time.
- **background is a callback, and at most a tie-breaker.** a shared army unit, university or hometown (§7.3) lifts the card's "why it fits" line: "you both did tau engineering." **army and university may break a tie between two otherwise equal cards. hometown never ranks anything, it only displays**, because it can stand in for origin (§13). none of the three is ever a filter, a gate, or an elo input, and none ever removes a card.
- **traits are never named, scored or shown.**
- **the read.** at the close of onboarding the friend reflects the member back in one warm line: _"got it - quiet mornings, people over plans, florentin more than the tayelet."_ prose in the friend's voice, never a type, never a label. it appears at the end of onboarding and on the member's own profile, nowhere else.
- **the read is delivered as a question, never a verdict.** _"...did i get you right?"_ - **that's me** / **not quite**, where "not quite" opens a one-line correction. the correction itself is high-value matching signal.
- **the confidence rule.** kasa never asserts a verdict ("great match," "94%"); it shows reasons. a friend explains; a salesman scores.
- **the weights are kasa's own.** published roommate research comes mostly from western dorm-assignment studies; tel aviv shared apartments are self-selected and culturally their own thing. launch weights are hypotheses; the outcome loop (§12.6) is the correcting instrument. (matcher weights: §22.6.)

### 8.8 the flexibility coach [traffic · §23.7]

**full mechanism, copy bank, cooldowns and kill criterion: the flexibility coach spec, a companion document.** in mvp, two lines stand in for it: the cluster ask for finders (§8.1) and the preference prompt for hosts (§9.1).

when supply is thin against a member's stated constraints, kasa does not starve them and does not silently widen their search. it names the specific constraint that is costing them the most, states what loosening it would actually yield, and asks.

- **elimination analysis picks the target.** the coach computes which single constraint eliminates the most otherwise-good listings, and speaks about that one only. never a list of things to loosen, never a general plea to be more realistic.
- **the counts are always real.** "3 more entries" means three, verified at the moment of asking. an inflated number here is the friend lying about inventory, which is the most damaging lie available (§3).
- **the offer names the trade honestly, and closes with no pressure:**
  - _"any flexibility on rent? there are 3 more that fit you if you raise the ceiling by ₪500. no pressure though."_
  - _"if you're cool with a livelier living room, there's one you'd like with four roommates. i know your limit is three, so no pressure."_
  - _"opening the map one neighborhood east adds 2. still a 15 minute walk to the beach."_
- **opt-in only.** accepting widens the queue and updates the stated preference; declining is remembered and the same constraint is not raised again for a meaningful interval.
- **three surfaces, and no others:**
  1. the end of the first session, after real supply is spent (§8.1).
  2. the honest empty state.
  3. after a run of passes that cluster on one constraint, which is the member telling kasa their spec is wrong. (this one ships early, standalone, as the cluster ask.)
- **the coach never nags.** one offer per occasion, no repeats, no badge, no reminder. a friend who keeps telling you to lower your standards is not being helpful.
- **the protected space and severe allergies are never coached.** the friend does not suggest a member accept less safety. (the guarantee answer left this list in v3: it is no longer a filter, so there is nothing to loosen.)

---

## 9. the host experience [mvp]

two host types, two consent models, and two onboarding shapes, because they have opposite jobs. a homeowner rents an asset and wants throughput with minimal ceremony; a roommate household admits a person into their home and needs explicit mutual consent.

### 9.1 roommate-hosts - the mutual match

**the poster applies like anyone** (§5.1). a hand-recruited host's invite code makes it instant; otherwise host onboarding runs while the application is read, and the host link goes live on approval.

**host onboarding is its own conversation, not the finder's.** a person who already lives in florentin does not need to be asked whether a balcony is worth paying for. the structure mirrors the five acts with act 1 pointed at a different object, and **it splits between the person posting and the people staying**:

- **act 1 - the people, not the place.** "who do you want to come home to" replaces "what does home look like." the thing that visibly assembles on screen is **the household card**: the apartment, the people already in it, the open room. _done by the poster (the leaver, or a stayer if nobody is leaving)._
- **act 2 - the credential drop still applies**, pointed at the host's own street: kasa demonstrating it knows what filling a room in this neighborhood actually looks like. _the poster._
- **act 3 - the contract**, same beat, host-shaped: full honesty in exchange for a roommate the household will actually like, without the forty messages. _the poster._ this is also where the baseline is asked: _"last time a room opened here, how long did it take to fill?"_ (§1).
- **act 4 - the habit taps run identically.** rhythm, cleanliness threshold, guests, grocery economy, conflict style. this is the whole reason hosts are onboarded as people. **each stayer answers for themselves**, through their own whatsapp link, which also approves them (§5.1). the leaver's habits are irrelevant and are never asked.
- **act 5 - the read, phrased about the household**, confirmed or corrected by the stayers. there is no door: hosts never pay (§16.2).

the poster also fills the tier-3 dealbreaker set (§9.2). **the household's habit profile comes from the stayers only, never from the leaver and never from the listing wizard.**

then:

- create the **household** (§10) and publish viewing availability in advance. stayers join through their links.
- **the consent gate (pre-viewing):** matched finders appear one at a time with the finder's intro message attached: **the intro rides with the interest**. **the poster sorts**: invite to view or pass. any stayer can see the same queue and pass on someone. a remote viewing request (§11.1) says so on the card. a verified free-text allergy rides on the card as a question (§7.3).
- **a stayer's no after the poster has invited someone.** before a viewing is booked, it ends the invite: the card resolves and the finder gets the honest pass copy, because a known no at the tray would waste their evening, which act 3 promises never happens (§7.1). once a viewing is booked, the invite stands, the viewing goes ahead, and the stayer's no counts at the tray.
- **match opens chat and the calendar, not a negotiation.** mutual match immediately shows open viewing slots and opens the chat; one more tap and the viewing exists. (a link applicant finishes onboarding first, §9.4.)
- **pipeline depth is visible, because it's a true fact.** "4 matched finders waiting." real numbers only, ever. **the honest thin state applies here too**: a host with nobody waiting is told so plainly, with what kasa is doing about it.
- **the verdict tray (post-viewing):** post-viewing candidates sit **side by side**, each awaiting **invite them in / went another way**. **the tray shows each candidate's own answer**: _let's do it_, _need a day_, or not answered yet. every true state is shown, so nothing in the tray can be worked out by elimination (§3). **the final "invite them in" belongs to the stayers**, because they are the ones who will live with this person: one stayer's yes is enough, and any stayer can say no. the leaver sees the tray and can't decide it. a tray with one candidate shows the one card; no comparison is invented. the asymmetry with the finder's one-at-a-time pipeline is deliberate: the finder's scarce resource is attention, so they get a pipeline; the household's job is choosing, so they get an honest comparison.
- **the preference prompt.** when one of the household's hard restrictions keeps blocking strong applicants, the friend asks the host once: _"3 strong applicants this week smoke on the balcony. still a hard no?"_ - keep it / open it up. **the starting threshold:** 3 strong applicants in 7 days blocked by the same restriction. _keep it_ is remembered for 7 days, and a second _keep it_ retires the prompt for that restriction (§22.6). never on gender composition, kosher, step-free access, allergens or the protected space (§13). never in the tray or at a handshake. this is the host-side coach (coach spec §11), shipped early as one line, because it is the scarce side losing applicants.
- **speed is visibility.** host responsiveness will feed the elo, and the positive-only public artifact is the **"responds fast"** badge. [traffic · §23.1] slowness is never publicly labeled.
- **the host review, asked on whatsapp.** after a confirmed viewing, kasa sends the review to the person who attended, on whatsapp, as a link to the ten-second sheet. where several attended, it goes to the first who confirmed the viewing happened. **the candidate queue locks only after two unreviewed viewings**: _"first tell me how the last two went, then i'll show you who's next."_ a host who reviews nothing still sees their next candidate after one viewing, because the scarce side must never be pushed back to facebook by a gate.
- **value proposition, stated honestly:** a roommate you'll actually like, quickly, without fielding forty facebook strangers, and it costs nothing. for the leaver: someone to take your place on the lease, fast.

### 9.2 the listing wizard - three trust tiers

the wizard is not a form the host fills. it is three different kinds of field with three different trust models, and the design makes the difference legible. it is filled by the poster.

**tier 1 - derived. kasa computes it; the host cannot type it or edit it.**

- walking time to each anchor a viewing member has set (§7.3)
- walking time to the nearest light-rail stop, bus stop and supermarket
- **walking time to the nearest public shelter**, from the municipal shelter map
- neighborhood and zone assignment
- **there is no free-text field anywhere in which a host can claim proximity to anything.** the claim either computes or does not appear.
- **derived numbers carry the platform's authority, so they must be exact:** real routing, walking mode, door to door. a generous computed number is a worse lie than a host's exaggeration (§3).

**tier 2 - verified. the host claims it; the video or the labeled photos confirm it.**

- balcony, roof access, elevator, furnished state, aircon, laundry, storage, the state of the kitchen
- **a mamad in the flat**, declared in tier 3 and confirmed in the walkthrough
- **the failure state is private and honest, never public and never silent.** if the walkthrough doesn't show the claimed balcony, the host hears it during the wizard: _"i didn't see the balcony in the walkthrough. film it and i'll put it back on."_ fact, not verdict, applied to a listing instead of a person.
- the concierge visit (below) is the clean path to full verification and the "kasa verified · we've been here" badge.

**tier 3 - declared. only the host can know it, and only the review stream corrects it.**

- **the dealbreaker set, mandatory, with no "prefer not to say":** pets in the apartment and which, smoking and where, languages actually spoken at home, gender composition of the household, kosher kitchen, step-free access, **severe allergens in the shared kitchen** (peanuts / tree nuts / sesame / fish or shellfish / none of these), **the protected space** (mamad in the flat / protected space on the floor / shelter in the building / none), and **what the landlord asks of a new tenant** (guarantors / a promissory note / a deposit or bank guarantee / nothing extra). a host who doesn't know the last one can answer "i'll ask the landlord," which holds the listing until it's answered. it is a pending answer, never an escape.
- lease terms, minimum tenancy, move-in date, deposit terms
- these carry no badge and no ceremony. §8.7's review-stream correction is the only counterweight, and it is sufficient.

**the mirror rule.** no finder question may exist without a listing field that answers it. the finder's question set and the wizard's field set are derived from each other. add a habit tap, a field appears. if a field is optional, the finder question depending on it cannot be a dealbreaker. **every finder dealbreaker maps to exactly one mandatory tier-3 field**, and each carries the host-side mirror of "why do you ask?": _"she has a cat allergy and you have a cat. i need to know before i send anyone over."_ the guarantee field's why: _"a lot of the people looking are new here and have no israeli guarantor. i need to know if your landlord will want one."_ the allergens field's why: _"someone looking has a severe allergy. i need to know what's in the kitchen before i send them over."_

- **two named exceptions, both deliberate.** the guarantee answer maps to a mandatory field but is not a dealbreaker (§7.3). a verified free-text allergy has no field and is answered per applicant at the consent gate (§9.1). the rule is not broken: the free-text allergy is asked of the household the moment it matters.

**the wizard's steps:** labeled photos by room with per-room validation → rent-and-bills breakdown builder → attributes (tiers 2 and 3) → **open capacity and fill preference** → availability calendar. the dealbreaker set is reachable before the wizard, in host onboarding, because the host link needs it (§9.4).

**open capacity and fill preference.** the listing declares how many slots are open. for two or more, the host states a fill preference: **"together or separately - either is fine / prefer a pair / one at a time."** in mvp every finder is solo, so a 2-slot listing runs sequential or parallel single funnels. once duos ship [traffic · §23.2], a listing preferring a pair surfaces primarily to duos, and "either" does both, with duos flagged plainly in the verdict tray.

**the video walkthrough is an in-house kasa feature.** launch version: an in-app guided recorder with a room checklist. vision version: **live-guided filming** [traffic · §23.20], the camera rolling while kasa gives real-time instructions, recognizing footage live, producing a standardized walkthrough with zero editing skill.

**concierge assist:** in early supply-building, kasa (at launch, the founder) helps hosts film, label and write. the heaviest friction becomes a white-glove moment, and the visit doubles as verification. where possible it is the same trip as a scout visit (§16.4).

### 9.3 homeowner-hosts (expansion vertical) - filter-first with a veto [traffic · §23.3]

- **no personality onboarding, and no household card.** a short setup conversation attached to the property: what it is, when it's free, minimum tenancy, tenant requirements, viewing availability. the same three trust tiers apply to the listing itself.
- **availability-first flow:** the homeowner publishes viewing availability in advance. finders who pass the listing's filters book viewings directly into open slots; the homeowner gets pinged, not asked.
- **the veto is the exception path, not the flow.** the homeowner can view a booked finder's tenancy-relevant profile slice (§8.4) and decline, but a veto requires a one-tap reason and is logged as a trust signal. veto patterns that look demographic rather than behavioral get flagged for human review. kasa learned this from airbnb's discrimination crisis so it never has to live it.
- **which tenant filters are legally permissible is an open item** (§22.11).
- **rejection copy never lies.** the declined finder reads: "this one's moving ahead with other viewings for now." never "the apartment is no longer available" while it visibly isn't.
- value proposition: a reliable renter, found quickly, vetted by a reputation system with real teeth, plus the rails (§16.3).

### 9.4 the host link - the first supply surface

roommate-hosts already post on facebook, and their real pain is not reach, it's sifting: dozens of messages, most of them wrong, while a joint lease makes the empty room expensive for everyone still living there. the leaver feels this most, because they can't get off the lease until someone replaces them. the host link fixes the sifting without asking anyone to leave facebook.

- **the host keeps posting where they post.** they add one line: "apply here." kasa never posts for them, never scrapes the group, never automates anything (§13, §21). the host shares the link themselves.
- **where the first hosts come from.** the first 20 are recruited by hand from english-language apartment groups (secret tel aviv and similar) and from hebrew posts that already welcome english speakers, so the supply pulls the demand kasa is built for (§2). they get invite codes, so their approval is instant (§5.1). **the newcomer share of each host's applicants is tracked from day one.**
- **the link works before the listing is finished.** it goes live once the poster is approved (§5.1) and has finished acts 1-3 (§9.1) and the tier-3 dealbreaker set (§9.2). **the hosting tab appears at this moment** (§8.2). applicants are sorted on dealbreakers immediately, and on habits once the first stayer has finished their taps. the listing enters kasa's own reveal only when the wizard is complete, video included (§8.3, screen 48). the link sorts the host's own applicants; it never shows an unfinished listing to anyone else.
- **the applicant runs the link intake:** the dealbreakers (including severe allergies), the habit taps, the language chain, the move-in date and the guarantee answer. the subset the scout report needs, nothing more, with phone verification. this is the only partial intake in kasa. it unlocks only this host's sorting; finishing the rest of onboarding makes the applicant a full member.
- **the host sees applicants one at a time, best fit first**, on the same host match screen (§9.1), in scout-report format: why it fits, worth knowing. invite or pass, same consent gate, same honest pass copy to the applicant.
- **an invited link applicant finishes onboarding before chat and booking open.** the host's _invite to view_ is recorded as mutual match, and the applicant is asked to finish the full conversation, keeping every answer they already gave. chat and the calendar open the moment they finish, and finishing makes them a member (§5.1). the host's card shows them finishing their profile in the meantime.
- **a whatsapp ping when a strong applicant lands.** one line, no badge count, no digest of weak ones.
- **every applicant becomes a finder profile, every host a listing.** this is how kasa builds supply without buying it: come for the tool, stay for the network. airbnb grew supply by riding craigslist; kasa rides facebook the clean way, through the host's own hand.
- **the tool must be worth using on its own**, because a host who gets nothing from it on day one never comes back. this is r2, the host-side risk, in its most testable shape: if hosts don't use the link, the supply thesis has failed, and the launch plan carries a kill line for exactly that (`working state`).

---

## 10. the household - and the duo, its mirror

### 10.1 the household [mvp]

the missing object in every incumbent, first-class in kasa.

- a household = apartment + up to **3 staying roommate profiles** + open slot(s), plus the leaver while they're still there.
- **no subscription.** roommate-hosts never pay (§16.2). the household needs a poster, not a payer.
- **household elo scopes to the listing** [traffic · §23.1]. an individual member's permanent personal elo is moved only by **individually-attributable events**.
- all household members, the leaver included until they move out, have access to the apartment's chats and the viewing schedule.
- **creation:** the poster creates the household; each stayer joins through their own whatsapp link, which approves them with the poster's name on them (§5.1), and answers their own habit taps (§9.1). nobody is listed without having joined themselves. a stayer who declines the link is removed, and nobody is told why.
- **admin-created profiles** [traffic · §23.22]: a single roommate creates the others' profiles, with a **join-confirmation flow** so nobody is listed without knowing, and the pending state visible on the household card.
- **the leaver leaves the household** at match-confirmed for their slot (§11.5). from then on the household is the stayers plus the new roommate.
- **the household persists after the search closes** (§12.6). it is standing supply, and kasa keeps one honest line open to it.

### 10.2 the duo [traffic · §23.2]

two finders searching together is core tel aviv behavior, and the duo is the demand-side mirror of the household. in mvp, the onboarding pair tap (§7.3) measures the demand and the members search solo.

- **formation:** two members link accounts via mutual confirmation. both complete onboarding individually first.
- **one shortlist, one pipeline.** the duo shares a single shortlist and reveal stream, matched as a unit, only against listings whose open capacity fits both.
- **dual-tap verdicts.** every verdict fires when the second of the two taps it. the whatsapp-poll pattern every israeli already knows.
- **reviews stay individual.**
- **intra-duo compatibility is not kasa's problem.**
- **dissolution:** a duo that splits mid-search unlinks cleanly. each member re-enters solo with their own profile, history and elo intact; the shared shortlist dissolves; pending verdicts resolve as passes with honest copy to the counterparty. **this is a designed flow, not an edge case.**

---

## 11. chat, viewings, verdicts, and the handoff [mvp]

### 11.1 keeping it inside

- **chat opens at mutual match.** the sequence is: interested → intro → mutual match → **chat open** → calendar → viewing booked. the host gets to talk to the person before letting a stranger in, which is what israelis do. **for a link applicant, chat and booking open once they finish onboarding** (§9.4).
- **the call happens inside the chat.** once a viewing is booked, a **voice or video call** unlocks in the thread. it is the same call infrastructure the live video viewing uses (below), so it costs one feature, not two.
- **numbers wait for the handoff, by norm, never by block.** the guidelines say phone numbers are exchanged at match-confirmed (§5.2). nothing is filtered: a number typed into chat sends like any other text. **the silent block is removed** (§21), because an input that swallows what you typed is the system lying, and it protected nothing: match-confirmed is free, so leakage costs kasa data, never revenue (§11.5). the in-chat call is what makes the norm easy to keep.
- in-app chat only, as the sanctioned channel.
- the apartment's formal address is revealed when a viewing is scheduled.
- viewing scheduling is handled internally: a viewing is a first-class scheduled object.
- **three viewing types: in person, live video with the household, and a scout visit** (§16.4). the remote types exist for members searching from abroad (§6.2) and are offered to them by default. live video is free to every member and bookable by the member. **a scout visit is booked by the team** for an abroad service member, not by the member (§16.4). the household always sees which type it is agreeing to.

### 11.2 viewing confirmation

- at viewing time plus a few hours, both parties get a one-tap mutual confirmation: it happened / it didn't. **both sides get this prompt**; it is not finder-only.
- **agreement (happened):** the review-and-verdict flow unlocks for both.
- **agreement (didn't happen):** one-tap reschedule offered, and the card returns to _matched_. a no-show or a cancellation less than 3 hours before, attributed by both parties to the same side, is a **strike** against that side (§12.3). once the elo ships, it is an elo event [traffic · §23.1].
- **dispute (one says happened, one says didn't):** **neither review counts, and it is not a strike.** the dispute is logged for the founder. patterns flag for human review. **the card returns to _matched_**, unlocked: no review sheet fires, and the queue lock does not arm. the finder can rebook or move on. **this is a designed state with its own copy**, not a silent branch, and it never names who said what.
- **one side never answers:** the other side's answer stands alone, and there is no strike without both sides.
- **a scout visit runs between the scout and the household.** they confirm it, and the scout fills the household-facing review rows. the scout's **visit report** (the video, each listing claim checked, the friend's honest line) replaces the finder's own impression. the finder's verdict opens when the report lands. **in mvp the report is a video and a message, sent by hand on whatsapp**, and the verdict opens when the team marks it sent. the report screen is [traffic · §23.10].

### 11.3 the verdict - closing the courtship

- **the finder's verdict lives inside the review sheet.** the ten-second review ends on its natural final beat: _"and the big question - you want it?"_ → **let's do it / keep looking / need a day.**
  - _keep looking_ resolves the card and opens the slot. no question follows.
  - _let's do it_ moves the card to **pending their answer**; the slot stays locked.
  - _need a day_ is honest and allowed, with a gentle nudge after 48 hours. **the nudge is a designed state.**
- **the household's verdict lives in the verdicts tray:** viewed candidates side by side, each showing their own answer, each awaiting **invite them in / went another way**, decided by the stayers (§9.1).
- **mutual "let's do it" fires match-confirmed** (§11.5).
- **honest pass copy, both directions, always.** a household pass tells the finder: _"they went with someone else for the room - happens to everyone. your slot's open, i've got more."_ a finder pass tells the household: _"they went another way - nothing wrong with the room."_ nobody deduces rejection from silence.
- **verdicts left hanging get the nudge** (§12.3), on the grace windows set there. once the elo ships, they cost standing.

### 11.4 late-cancellation accountability

late cancellations are visible, attributable events. **in mvp, a cancellation less than 3 hours before the viewing is a strike** (§12.3), and two strikes send the account to the founder. once the elo ships, the responsible side takes the elo hit, and repeat behavior pushes an account toward the fringes quietly and ultimately toward revocation [traffic · §23.1]. **cancelling is always available to both sides**; only kasa's suggestion of it is forbidden (§8.1).

### 11.5 the handoff - match confirmed, and the exit doors

when both sides say "let's do it," the **match-confirmed** event fires: kasa ceremonially exchanges contact details (this is the moment phone numbers move, §5.2), triggers the closing flow (§12.4), and starts the outcome loop clock (§12.6).

**full names are exchanged at the handoff.** this is the first and only place they appear. each member gives their full name at the handoff, and it is shown on the handoff screen only. it is the name the member gives, never labelled as a verified legal name, because kasa verifies phones, not ids (§13). the reasons: airbnb runs exactly this pattern (first names before booking, full name after); the surname would arrive on a whatsapp contact card seconds later anyway; the landlord needs the new name for the lease swap, and so does the guarantee partner; and both sides have already said yes, so a surname can't move the match. (resolved from §22.2.)

**match-confirmed is free forever in the roommate vertical.** doctrine, not pricing detail: the viewing happens face to face, and any fee attached to confirming would train both sides to shake hands at the apartment and never tap the button. with the fee at zero, confirming is a courtesy, and the design's job is to make that courtesy the path of least resistance.

**there is no paper in the roommate vertical at launch.** israeli leases name every tenant, so a new roommate is added to the landlord's existing contract (and the leaver is taken off it) rather than signing anything with the household. the counterparty who holds the pen is not a kasa member. paper waits for the rails vertical, where the landlord is the customer (§16.3). **what the landlord will ask of the new name is known before the match, not discovered after it** (§7.3, §9.2), and the guarantee partner covers a newcomer who has no guarantor (§16.4). where the landlord wants a guarantor and the finder has none, the guarantee hand-off starts at this moment, once the partner is signed (§7.3, §22.17).

**the host's exit door is structural, and it is per-slot.** the close flow asks **"filled! who's moving in?"** and opens directly onto the verdict tray. **one tap on a face confirms that slot.** for a listing with two or more open slots, the listing **stays live at decremented capacity** and continues surfacing candidates for the remaining rooms; only the last slot closes the listing. below the faces, a small text line, _"filled elsewhere"_, is visually present but never a button that stands out: the honest path must be the lazy path. **the tripwire:** if a finder holds a confirmed "let's do it" and the host taps "elsewhere," the mismatch flags quietly for review.

**the finder's exit door is the pipeline itself.** their card sits in _pending their answer_. the household's yes is the moment they've been refreshing for; tapping through _is_ match-confirmed.

**the four carrots:**

1. **the handoff is the answer.** the finder's card sits in _pending their answer_; tapping through is the household's yes arriving. this is closure, not convenience, and closure needs no incentive. (contacts on one clean screen is a real but small convenience.)
2. **completed matches are the only path to standing.** the "trusted member" badge and the kasa-remembers discount both key off confirmed matches. [traffic · §23.1, §23.5]
3. **invites unlock at the closing moment.**
4. **the completion package: named at the door, delivered here.** [traffic · §23.6] the member hears about it once, as a single clause at the paid membership door (§16.2), so it is visible before the tap without ever being a pitch at the tap. it is **described in full only after match-confirmed**, on the closing screen (§12.4). **full mechanism, content, copy bank and money rules: the completion package spec, a companion document.**
   - **the four core items, all free and all kasa's own:** the oleh's arnona discount and the roommate-specific detail that it attaches to whoever's name is on the account · the lease-name problem, which is the honest completion of the no-paper decision above · the vaad bayit · and this household's own bill split, rendered from the listing wizard's fields (§9.2 tier 3, dated, host-declared).
   - **conditional items appear only when the flat's own data says they are needed:** movers, internet and tv, utilities transfer. where the rent-and-bills breakdown shows internet is included, the item stays silent. this is derived-over-declared (§18.10) applied to the package, and it is what keeps the surface reading as a friend who checked rather than a page of offers. a member who asks for something anyway gets it.
   - **the unlock is match-confirmed, which already requires both sides** (§11.3). the finder receives the package; the host receives the mirror on the post-close confirmed moment: add them to the lease this week, whose name each bill is in, what the vaad is, get them a key copy. **both sides receive, so neither is waiting on a favour from the other**, and the lease-name warning only works if the host gets it, because the host is the one who has to act.
   - **no commercial commission at launch and none in year one.** kasa asks providers for a member discount and declines the referral fee. a code that discounts the member and pays kasa nothing is a favour; a code that pays kasa anything is commission, regardless of wording or who processes it. this keeps §18.17 and §18.18 intact. (the conditions under which commission could ever be taken: the companion spec §6.5. the revisit trigger: §22.4.)
   - **the names come from members, not partners.** a provider appears only after three independent clean mentions from members and disappears on one complaint until re-vetted, capped at two names per category. the list is gathered on the package surface itself, never on the whatsapp check-in, which stays thin.
   - **the hanging-verdict nudge (§12.3) never mentions the package**, on any surface, ever. that nudge works because it names a person left waiting.
   - **the package stays separate from the abroad service** (§16.4) **and from the guarantee partner** (§7.3). the package is free and unconditional for every member; the abroad service is bought upfront and does not depend on a match; the guarantee partner works at the card, before any match.

**the posture:** no punishment for off-platform contact, no chat surveillance, no blocking, no guilt copy. two people who met through kasa and clicked are the product _working_. the friend's line is "tell me how it ended so i can celebrate you", never "you owe me the transaction." in mvp nothing is paid at the door, and when the door is paid, the membership is collected upfront, so a handshake-and-delete costs kasa data, never revenue.

---

## 12. reviews and the elo

### 12.1 the review - sealed, structured, mandatory [mvp]

- **reviews are sealed.** a review is never shown to the reviewed party, or to anyone. it feeds the reviewed party's habit profile (§8.7), the strike rules (a "didn't show") and the founder's review in mvp, and the elo once it ships (§12.3). retaliation reviews and mid-courtship flattery both die by construction.
- **finder side: mandatory, enforced by the queue, never by lockout.** after a confirmed viewing, a review-pending card occupies its shortlist slot and **the queue will not refill past it**. chat, scheduled viewings and the rest of the app remain fully usable. a disputed viewing fires no sheet (§11.2).
- **host side: asked on whatsapp, locked only after two.** the review arrives on whatsapp as a link to the sheet. the household's candidate queue holds only once two viewings are unreviewed (§9.1). the scarce side is never gated on one.
- **soft-immediate, hard-inevitable:** a lightweight review sheet on next open (or from the whatsapp link): ten seconds, with a "later" escape.
- **structured, no stars, neutral wording, equal weight.** three taps: "on time / a bit late / didn't show" · "matched the listing / small surprises / not as described" · "pleasant / fine / difficult", plus one optional short line. no star scales, no green-vs-red guilt gradient.
- **the host's review of a finder asks row 2 about the person:** "matched their profile / small surprises / not as described". a person can't match a listing. the other two rows are the same.
- **the finder's sheet ends on the verdict** (§11.3). the host's sheet does not: the household's verdict lives in the tray (§9.1).
- **multi-viewing days collapse.** [traffic · §23.17] three viewings on tuesday means one combined sixty-second flow wednesday, not three sequential gates. **this is a designed screen.** in mvp, sheets queue one after another.

### 12.2 motivation without tokens [mvp]

no points, no tokens, no gamification. the finder's queue lock gates fresh matches, the household's two-viewing lock gates the next prospect, and both parties genuinely want what's behind the gate. that's the entire motivation system.

### 12.3 the elo [traffic · §23.1] and the mvp strike rules [mvp]

**why the elo waits.** a member does about five viewings in a search. a hidden score on five data points is noise, and it can cut a person off from housing. israel's amendment 13 to the privacy protection law (in force since 14 august 2025) treats personality assessment and location data as highly sensitive and lets courts award damages without proof of harm. the elo waits for real volume.

**the mvp rule - two strikes, then a person looks. [mvp]**

- **a strike is** a no-show, or a cancellation less than 3 hours before a viewing, attributed by both sides to the same person (§11.2, §11.4). a dispute is not a strike.
- **two strikes, or one report** (§13), and the founder reviews the account. the founder can warn, suspend or revoke. nothing is automatic.
- **the member hears it plainly and can answer.** a review notice says what happened, in fact form, and ends with _"if i got this wrong, reply here."_ the reply goes to the founder. this is the mvp appeal path; the appeal screen waits for the elo [traffic · §23.1].
- no score, no number, no visible mark. strikes are a fact the founder sees.

**the hanging-verdict nudge - a courtesy in mvp [mvp].** when a verdict has been hanging past its grace window, kasa asks first: _"the florentin household is still waiting on you. want me to tell them you need time, or should i let this one go?"_ two taps. _tell them_ holds it with honest copy to the counterparty; _let it go_ resolves it as a pass with honest copy in the other direction. in mvp there is no penalty behind it: the nudge exists because someone is left waiting. this replaces any notion of a pause-my-search state (§8.6): the friend asks at the one moment it has a reason to, rather than expecting a busy person to volunteer. once the elo ships, the nudge is also what stands before the penalty (below).

**the grace windows. [mvp]**

- **the finder:** 72 hours after the viewing, if they haven't given a verdict.
- **the household:** 72 hours after a finder's _let's do it_. before that, the household may still be meeting other people, which is choosing, not hanging. the nudge belongs to the moment a concrete person is left waiting.
- _need a day_ keeps its own 48-hour nudge (§11.3).
- no answer to the nudge in mvp changes nothing for the silent side; the waiting side keeps its _move on_ option.

**the elo, in full: [traffic · §23.1]**

- every review, confirmation, cancellation, dispute pattern, hanging verdict and vouch outcome feeds a per-member (and per-household, listing-scoped) reputation score.
- **the elo is minor and punitive, not a desirability rank.** matchmaking is fit-first, never elo-similarity pairing.
- **the hanging-silence rule.** elo fires only when someone concrete is left hanging. **silence toward a person costs standing; silence toward the app costs nothing.**
- **the nudge, before the penalty.** either answer to the nudge prevents the penalty. **the elo only fires on someone who was asked directly and still said nothing**, which is much closer to actual ghosting and far easier to defend on appeal.
- **the number is never shown.** its effects: match priority, invite allowance, and in extreme cases quiet suspension or revocation.
- **positive-only display.** the only visible artifacts are earned positives: "trusted member" and "responds fast". nothing negative is ever displayed about anyone, anywhere.
- **transparency doctrine:** the inputs are explainable on request, even though the number never shows.
- **safeguards:** new members enter neutral; reviews decay with time and volume; a single outlier cannot invisibly exile someone; extreme outliers flag for human review; **an appeal path exists and is a designed surface** (§19, screen 30).

### 12.4 the closing moment [mvp]

when a finder finds home, the final review and the match-confirmed handoff unlock a warm completion screen. **the order is fixed: the goodbye, then fresh invites, then the package** (§11.5). in mvp the package step is absent [traffic · §23.6], and the screen is the goodbye and the invites.

the package goes last and the ask goes first, deliberately. a gift placed before an ask reliably raises compliance with the ask, which is exactly the objection: it converts a social exchange into a priced one, and once an exchange is priced it does not go back. the invites are freely given; the package is unconditional. **if invite conversion measures worse in this order, that is the price of the position and it is paid.**

this screen is the only place the package is itemized.

### 12.5 reputation persists - the moat [traffic · §23.1]

the app is transactional; **the reputation graph is permanent.** two years later, moving again, a member re-enters as a trusted member with priority and kasa-remembers standing. combined with the vouch graph and the outcome record, this is kasa's defensible asset. in mvp, the graph is recorded from day one (vouches, reviews, confirmed matches), so the moat starts filling before it is used.

### 12.6 the outcome loop - how kasa knows the match was right

viewings prove etiquette; outcomes prove the promise. kasa closes the gap with reviews and only reviews. **no behavior is ever inferred into an outcome signal.**

- **the whatsapp check-in.** [mvp] at 30 and 90 days after match-confirmed, kasa messages the member on whatsapp: "settled in? how's the apartment treating you?" the reply happens entirely in the whatsapp thread. **the first question doubles as the moved-in check:** if the deal fell through, the member gets quiet reactivation with priority, no drama, no second onboarding.
- **the annual household ping.** [traffic · §23.11] once a year, kasa messages the household on the same channel: _"still all three of you in vitruv? anyone moving?"_ one message, no app surface, no metric attached. **its purpose is supply, not engagement**: it catches the exact moment a room opens, which is the only moment a household is worth anything to the marketplace. a household that stayed reachable posts its open room in thirty seconds; a household that went dark posts on facebook.
- **the rejoin retrospective (§7.4).** [traffic · §23.18] mandatory, conversational, the first stop when a past member returns.
- **rails-vertical outcomes** [traffic · §23.3] arrive on their own: an active rent stream is a living match.

together these make the 100%-first-try star steerable: kasa is the only player in the market that ever finds out whether the match actually worked.

---

## 13. trust, safety, privacy, legal [mvp]

- **posture:** everything is required, because the promise is precision. stated warmly, enforced firmly.
- **consent:** sensitive fields collect with explicit, plain-language consent at the moment of asking (the one-tap "why do you ask?" line _is_ the consent mechanism), per israeli privacy protection law.
- **minimization, per amendment 13.** kasa collects as sensitive data only what is a real dealbreaker: kosher, severe allergies, step-free access, gender preferences, language. the background fields are opt-in, one by one. health data is narrowed to what something at home can trigger (§7.3). no field is collected because it might be interesting. **the full name is collected only at the handoff, and shown only on that screen** (§11.5).
- **display minimization:** the adaptive per-viewer profile (§8.4) is the privacy architecture. sealed reviews (§12.1) extend the same doctrine.
- **behavioral-only gatekeeping:** no vetting or ranking signal may derive from origin, ethnicity, religion or protected status. matching _preferences_ members state for themselves are theirs; kasa's own gates judge conduct only. hometown never ranks (§8.7). background is never a gate. surnames, which can signal origin, appear only after both sides have said yes (§11.5).
- **free text in a dealbreaker is checked.** the allergy line is read by an llm that accepts only real medical allergies and stores nothing else (§7.3). this closes the field to prejudice dressed as a health need. the llm classifies; it never writes a fact the friend says (§4.1).
- **defamation safety:** structured ratings, minimal free text, and sealing.
- **reporting and blocking are first-class.** every profile, household, listing and chat carries a report path. reports route to human review (at launch, the founder), are never public, and never surface to the reported party. one report sends the account to the founder (§12.3). **the reporter hears that a person read it, and nothing more**: telling them the outcome would surface it to someone other than the subject. blocking is separate, immediate and needs no report; a block mid-courtship resolves the card with the honest pass copy (§11.3). **this is a designed surface** (§19), and its absence from a housing product is not defensible.
- **verification at launch:** phone verification for every account, **plus listing-address verification**: the scam vector in this market is the fake listing, not the fake person. paths: the concierge visit or document verification. government-id verification is a designed later layer.
- **derived data is a safety feature**, not only a quality one: it removes the field in which fake proximity claims live (§5.3).
- **the protected space is a safety fact**, held to the same standard: shelter distance is computed from the municipal map, a mamad is verified in the video, and neither is ever free text.
- **nothing is silently blocked.** kasa states norms (§5.2) and enforces them by review, never by swallowing what a member typed (§11.1).
- **kasa explains, it never gives legal advice.** it renders lease facts it holds in structured fields and points to a lawyer for the lease itself, earning nothing from saying so (completion package spec §5.5).
- no scraping of third-party platforms, and no automated posting to them. ever.

---

## 14. languages and i18n

- **two languages at launch: hebrew and english, both native-quality.** [mvp] hosts are mostly hebrew locals; finders are mostly newcomers; the first hosts are recruited from english groups, so both sides need both (§4.2).
- **russian and french are designed, and built later.** [traffic · §23.9] russian-speaking olim function in russian regardless of origin country, and in tel aviv they are most of the olim: in a mid-2025 snapshot, 981 of the city's 1,667 olim came from the former soviet union, 215 from the us and 173 from france. english covers the us, uk, canada, australia, south africa, and every international student and intern. french is a real stream, but western olim mostly settle outside tel aviv. **russian is the next native-quality build; french follows it.**
- **in mvp, russian and french are still matching inputs.** the language chain (§7.3) lets a member declare them as spoken well, so two russian speakers can be matched before the russian build exists.
- **language is a matching input, never a translation layer.** user-generated content is never machine-translated. structured listing data carries the information load precisely so free text is never load-bearing.
- **the persona is copywriting per language, not string translation.**
- **the typographic dependency:** hebrew is set in frank ruhl libre (§4.3). cyrillic needs a companion face, decided at the russian build (§22.1).
- **the contract speaks your language:** in the rails vertical [traffic · §23.3], the digital lease renders in all four languages.
- full rtl support with proper mirroring; language switcher in settings; user-generated content fields carry language metadata; geocoding works in hebrew and english.
- spanish and amharic: deliberate later additions, demand-driven.

---

## 15. markets and city scoping

- **launch city: tel aviv, in 2-3 neighbourhoods where newcomers rent.** [mvp]
- **beersheba** (student neighborhoods) is architected from day one and opens when supply exists there. [traffic · §23.16]
- **supply-gated opening, neighborhood-grade.** [mvp] kasa does not open the doors in an area until a defined threshold of compliant listings exists there. a closed neighbourhood says so as a fact: _"not open in jaffa yet - i'll tell you the day it is."_ (§5). the paid door has its own, higher threshold (§16.1, §23.4).
- **hard city isolation:** [mvp] city is an onboarding answer, and a member's entire experience is scoped to exactly one city. city is changeable in settings, which simply re-scopes the experience.
- multi-city expansion follows the same pattern: per-city partitions, per-neighborhood supply-gated opening.

---

## 16. monetization - two sides, two shapes, and help

### 16.1 launch posture [mvp]

**v1 is a free host tool, a free finder conversation, and one paid human service.** the only money in mvp is the abroad service (§16.4), sold by hand.

- **the door is the free welcome:** _"it's on me while this area fills up."_ no fake price, no fake discount, no countdown, and no "you're in", which landed once at acceptance (§5 rule 4).
- **the paid door is frozen, not deleted.** [traffic · §23.4] it is fully designed (§16.2) and switches on per neighbourhood once supply there crosses a threshold above the opening threshold (§15). it carries a conversion kill line: if paying conversion stays below it, the door goes back to free and the model is rethought (§22.15). no israeli roommate product has ever charged finders, so charging is a hypothesis kasa tests, never a fact it assumes.
- **billing-free ui.** in mvp there are no payment surfaces at all; the abroad service is paid outside the product. once the door is paid, the only payment surfaces are the membership door and the abroad service's one purchase screen. because the demand-side model is membership rather than transactional, the ui stays billing-free after monetization begins.

### 16.2 the demand side - membership

**doctrine that holds at every layer [mvp]:**

- **no paid ranking, ever.** no tiers, no premium, no boosts, no priority. the moment kasa sells order, the matcher's integrity is for sale. selling help that never touches the matcher is a different thing (§16.4, §18.19).
- **match-confirmed is free in this vertical, forever.**
- **roommate-hosts never pay.** rooms are the scarce side of this market: in june 2026 yad2 saw rental inquiries jump by more than 40% while listings grew 6.9%. every flatshare service that grew kept listers free (spareroom's advertisers are overwhelmingly on free ads; flip and keyz list free). charging the scarce side to reach the desperate side is backwards.
- **no time claims until they are measured.** "most members are home within two weeks" may not appear anywhere until 50 confirmed matches are measured, and then only as the measured number.

**the paid door, frozen in full: [traffic · §23.4]**

- **the model: one flat membership fee per search, paid by finders.** no clock, no expiry, no re-billing, no overtime clause. a member who takes longer costs kasa more and pays nothing more, which means kasa's margin depends on matching fast. the absence of a meter _is_ the trust statement.
- **the door's placement:** after onboarding, after the read, after the true inventory count. show the goods, then charge.
- **the framing stack** (copy, never billing mechanics):
  1. **promise copy names the measured time:** "₪140 for your search. most members are home within [measured]." the number is the measured one, from at least 50 confirmed matches.
  2. **daily-equivalent framing:** "comes out to about ₪10 a day over a [measured] search", as copy only. per-day is never a meter.
  3. **the anchors:** the broker's month plus vat and facebook's hidden price in weeks of spam and cattle-calls.
  4. **the package clause, appended and never expanded:** "and when you land, i'll sort out your first week here - the arnona, the vaad, the things nobody explains." this is where the completion package (§11.5) is named, and it is the whole mention.
- **the under-promise rule governs the package clause absolutely.** one clause appended to a sentence about the search. never a bullet, never a second line, never an icon, never a screen of its own. no numbers, no partner names, no code, no discount, and no more than two categories named by illustration. **a member must never be able to say they paid ₪140 for the package**, because a member who believes that will judge kasa by the weakest item in it. the platform is the purchase; the package is the friend throwing something in. the closing screen may exceed the promise freely; that is the only safe direction.
- the paying units: a finder pays their own membership; duo members each hold their own. households and hosts pay nothing.
- **kasa remembers:** returning members with completed matches and good vouch history re-enter discounted. [traffic · §23.5]
- **a payment failure state is a designed screen.** it is warm, it does not moralize, and it does not lose the member's onboarding work.
- deliberately double-duty: revenue and intent filter. it is not a realtor repellent; structure does that (§5.3).
- **the framing and packaging of the fee remain an open refinement area** (§22.5).

### 16.3 the homeowner side - the rails (expansion vertical) [traffic · §23.3]

kasa replaces israel's rental machinery with digital infrastructure. **kasa is the rails and the paper, never the counterparty:** it does not hold tenancy risk, does not collect on defaults, does not evict.

- **layer 1 - the contract, free.** a standardized digital lease compliant with israel's fair rental law, e-signed in-app, rendered in all four languages.
- **layer 2 - the rails, near-free.** monthly rent via standing order or card through a licensed payment-services partner (kasa never becomes the payment provider itself), auto-receipts, payment history both sides can see.
- **layer 3 - the revenue, from three add-ons:**
  1. **success fee at signing** - a fraction of one month's rent, framed against the broker's full month plus vat.
  2. **deposit alternative** - a partnership replaces the bank guarantee; the landlord gets equal-or-better protection; kasa takes commission. this is the feature that makes kasa _the_ platform for renting to olim.
  3. **guarantor-as-a-service** - the same partnership logic for the tenant with no israeli co-signer. in this vertical, unlike the roommate one, it carries commission.
- **partner, never build.** the guarantee market already exists and is contested: wecheck (backed by isracard and yad2), arvuyot yashir, obli, rentsafe. kasa's edge is distribution to its members, not the product. the roommate vertical's guarantee partner (§16.4) is the natural first relationship.

brokers and realtors are excluded as a market, permanently, by structure.

### 16.4 the abroad service - help, sold as help [mvp]

the first and, in mvp, only paid product. for a member still outside israel (§6.2), kasa sells what a handshake can't replace and a facebook group can't give: someone physically there.

- **what it is:** a kasa scout visits flats for the member and files a visit report (§11.2), and kasa runs the search around the move-in date. the listing's lease terms (§9.2 tier 3) render in the member's language.
- **when it runs:** the search activates **30 days before the move-in date** the member needs, because rooms here go up 2-4 weeks out. before that, the honest parking line (§7.1). anything that already fits their dates reveals immediately (§8.1).
- **how much:** **up to 3 scout visits.** after the third, live video viewings continue free (§11.1). no extra visits are sold in mvp, because a second price on sale would be a tier.
- **what it is not:** legal advice, or lease review. kasa explains the structured facts it holds and never advises on a contract it is not party to (§13, completion package spec §5.5).
- **sold by hand in mvp, with no purchase screen.** the free welcome mentions it once for the abroad state, and the conversation moves to whatsapp with the team. the price is set by a pre-sale (₪690 against ₪990) and then fixed. two prices on sale at once would be a tier. the purchase screen (8b) is [traffic · §23.10]. once the paid door ships, the service includes the membership: one service, one price.
- **it never touches the matcher.** an abroad member gets the same queue, the same one-at-a-time reveal, the same cap, the same standing as everyone else. what they buy is a person's hours, not a place in line (§18.19).
- **it fits §18.17.** a member abroad needs someone in the room, and kasa holds that. no handshake can replace it.
- **live video viewings stay free for everyone** (§11.1). the service sells the scout, not the remote option.
- **it is not the completion package.** the package stays free and unconditional at match-confirmed for every member (§11.5). the abroad service is bought upfront and does not depend on a match.
- **who the scout is.** for the first 10 sales, the team (the founder). after 10 sales, **paid student scouts**, working from the same checklist. a scout visit and a concierge visit (§9.2) are the same trip where possible, and a visit on the checklist earns the listing its "kasa verified · we've been here" badge, whoever made it, because the scout is kasa's.
- **the guarantee problem is solved with a partner, behind the scenes.** a member with no israeli guarantor sees every flat, with the worth-knowing line where the landlord wants one (§7.3). kasa's digital guarantee partner (wecheck or similar) makes that path easy: the friend sets it up, the member never shops for it. **kasa takes no commission on it in the roommate vertical** (§18.18). **the "i'll set it up" promise ships only once the partner is signed** (§7.3). the terms: §22.17. this applies to every member, not only abroad ones.
- **offered once, plainly.** the abroad state (§6.2) surfaces it once at the welcome. it is never repeated, never a banner, never a nudge.

---

## 17. growth and the roomly question [mvp]

- **kasa is the sole brand and product identity.**
- **roomly is a possible partner, not an asset.** it has what kasa lacks at launch: 300-500 daily users, about 100 active listings, and sublet demand. its founder runs it as a social venture alongside other commitments. there are no talks. **one conversation decides** whether roomly becomes a partner (shared supply, a founding-member path for its users) or stays a competitor (§22.16). until there is a deal, no screen and no copy mentions roomly.
- **the founding framing works without roomly.** early members hear "you're one of the first ones in," once, and vouched entry stays fast.
- **supply first, through the host link** (§9.4). kasa starts at zero supply, and the scarce side is reached through the tool that fixes its pain. **the first 20 hosts come from english-language apartment groups and from hebrew posts that already welcome english speakers**, so supply pulls the demand kasa is built for. newcomer share of applicants is tracked per host.
- **two pitches** (§4.2): hosts in hebrew (and english for english-speaking hosts) about the empty room; finders about the search they can run before they land.
- **the referral surface is exactly two moments, both post-success - never a banner, never a badge count, never a push:**
  1. **the closing screen:** "you're home. know someone still searching? you've got 3 invites. your name goes on them."
  2. **the 30-day whatsapp check-in:** "settled in? - by the way, if anyone around you is searching, i've got room for them."
- **acquisition channels:** secret tel aviv, masa program providers, the lone soldier center and nefesh b'nefesh's lone soldiers program, tau international, ulpanim, olim instagram and whatsapp groups. **the share card and preview page are the growth loop's payload** once they ship [traffic · §23.14].
- **earned media, later: the tel aviv room index.** [traffic · §23.12] a monthly room-level rent figure by neighbourhood, with and without a protected space. nobody publishes one for tel aviv. it needs volume first.
- **speed-flatmating nights.** [traffic · §23.13] cheap, very tel aviv, both sides of the market in one room. spareroom ran them for years and brought them back.
- the invite economy compounds through the referral trio.
- no paid-ads dependency at launch.
- **launch surface: mobile web first.** the design is mobile-first already, so nothing in it changes. whatsapp carries the pings, the host link, the stayer links, the host review, the abroad service and the outcome loop; a native app comes once the web product has proven itself. this is a build order, not a product decision. **whatsapp opt-in is captured at five points:** the application (screen 1), the leaver's link send (6b), the stayer's link (6c), the link intake (48c) and the handoff (41). the legal and template mechanics: §22.10.

---

## 18. product principles [mvp]

principles are doctrine and hold at both layers.

1. **a friend, not a form.** every interaction is conversational, quick, human, lowercase.
2. **the friend never lies.** urgency is real, rejection copy is honest, counts are true numbers, insider knowledge is curated fact, and nothing a member types is silently swallowed. computed facts are held to a higher standard than claimed ones, because they carry kasa's authority.
3. **curation over volume.** one reveal at a time, a capped shortlist, one city, relevant slices. never a wall, never a scroll, never a deck.
4. **kasa recommends; the member commits.** nothing enters a member's shortlist without their choosing it.
5. **deciding refills; consuming doesn't.**
6. **everything required, everything honest.** full data in, verified honest listings out. 100% first-try success is the star we steer by, internally.
7. **mandatory has to earn itself.** every mandatory step is paired with the mechanism that makes it painless.
8. **fact, not verdict.** surfaces show what happened; judgment lives invisibly. reviews are sealed.
9. **the club guards the value; it isn't the value.** its scarcity is always true, it never talks about itself, and it is serious without ever being in the way (§5).
10. **derived over declared.** where kasa can compute a fact, it never asks a host to assert it.
11. **the member is deleted; the household persists.** members leave happily and are never pursued for attention. households are supply, and kasa keeps one honest line open to them. engagement is never a metric.
12. **rails, never counterparty.**
13. **copy what works.** raya for the club, airbnb for consent models and the name reveal, hinge for match mechanics, coffee meets bagel for the undo, openrent for the rails, football manager for the scout report, spareroom for the free scarce side.
14. **behavioral gates only.** kasa judges conduct, never identity.
15. **habits, not types.**
16. **the honest path is the lazy path.** exit doors are plumbing, not policing. silence toward a person costs standing; silence toward the app costs nothing, and the friend asks before it penalizes.
17. **charge where the platform holds what the parties need.** never attach a fee to a moment the parties can complete with a handshake.
18. **a gift with a price on it is an ad.** §18.17 governs where kasa charges the parties; this governs where kasa lets anyone else pay. a gift is chosen for the person receiving it; an ad is chosen for the person paying. if money could change which name kasa says, it is an ad, whatever it is called and whoever processes it.
19. **sell help, never order.** a member can pay kasa for a person's time: a scout, a viewing run for them. a member can never pay for position: not in the queue, not in the reveal, not in a host's list. if money could change who sees what first, it is not for sale.
20. **promise precision, never outcome.** kasa can promise it asked everything, checked everything and showed only what fits. it can't promise the household says yes, so it never does. member-facing copy promises only what kasa itself controls, and a promise that depends on a partner ships only once the partner is signed.
21. **build for the traffic you have.** a mechanism that needs volume to be fair or useful waits for the volume (§23). until then, a person does the job by hand.

---

## 19. screen inventory

navigation is **home · chats · profile**, with **hosting** appearing as a fourth tab when the host link goes live (§8.2, §9.4). an account with no search of its own sees **hosting · chats · profile**, with hosting first.

screens added in v2.5 and v3 carry letter suffixes, so existing numbers, which other documents cite, don't move. every screen is tagged. per-screen briefs for every [mvp] screen: `claude/mvp_screens_spec`.

**entry & onboarding**

1. welcome / apply - three entry paths: invite code, vouch, plain application. whatsapp opt-in captured here [mvp]
2. **application pending** - "a person reads every application. usually within a few hours." short, no roomly pointer (§17). for a poster, a line on the household card while host onboarding runs [mvp]
   2b. **the honest decline** - for realtors and spam: one honest line, "reply here and a person will look" [mvp]
3. **partner entry** - the dedicated path for partner organisations' newcomers [traffic · §23.21]. in mvp, partner invite codes go through screen 1
4. invite screen - named invites, the count, "your name goes on this one", ask for more, whatsapp share, vouch history [mvp]
5. onboarding conversation, finder - the five acts, the assembling home-spec, act 3's precision contract, the where-are-you-now tap, the pair tap with its honest line, the protected-space tap, the language chain, severe allergies (taps and the checked free-text line), the guarantee answer, the opt-in background fields, the read with confirm and **the "not quite" correction field**. a link applicant's earlier answers are kept and skipped [mvp]
6. **onboarding conversation, roommate-host (the poster)** - acts 1-3 pointed at the people, the assembling household card, the last-fill tap, the tier-3 entry point, no door. runs while the poster's application is read [mvp]
   6b. **the leaver's path** - the same conversation for a roommate moving out: who's staying, why you're leaving the lease, send the stayers their links. whatsapp opt-in captured at the send [mvp]
   6c. **the stayer's link** - opened from whatsapp: join the household, approved by the poster's link, the guidelines, the habit taps, the household read. whatsapp opt-in captured here [mvp]
7. **setup conversation, landlord** - property-attached, no personality layer [traffic · §23.3]
8. the door - **in mvp, the free welcome only:** "it's on me while this area fills up", with no "you're in", plus the one-line abroad service mention for the abroad state [mvp]. **the paid variant:** the true count, one price, the anchors, the package clause as one appended line [traffic · §23.4]
   8b. **the abroad service purchase screen** - what it is, what it is not, one price, membership included, offered once [traffic · §23.10]. in mvp, sold by hand on whatsapp
   8c. **the abroad parking line** - "rooms here go up 2-4 weeks out. i start on the 3rd." with any fitting listings still revealing [mvp]
9. **payment failure** - warm, non-moralizing, work preserved [traffic · §23.4]
10. acceptance - **the one place "you're in" lands**, member-since, the one-screen community guidelines accepted in one tap [mvp]
11. duo linking - mutual confirmation, shared-shortlist explainer [traffic · §23.2]
12. **duo dissolution** - clean unlink, pending verdicts resolving with honest copy [traffic · §23.2]
13. rejoin retrospective - the mandatory "so how was the florentin place?" [traffic · §23.18]

**finding** 14. **the reveal** - one full-bleed candidate, the friend's line, interested / pass, swipe-equivalent gestures [mvp]
14b. **the pass toast** - "passed · wait, bring it back", which returns the card to the reveal [mvp] 15. **the pass prompt** - retired in v3, replaced by 14b and 15b. kept on record in §21 [retired]
15b. **the cluster ask** - one line after 3 of the last 5 passes share a constraint, "is your real ceiling lower?", update / keep going [mvp] 16. **the swap prompt** - shortlist full, unlocked cards offered, locked cards never; keeping the list sends the new card to the passed list [mvp] 17. **the sequenced first session** - reveals back to back, the cadence line [mvp]; then the flexibility offer [traffic · §23.7] 18. the shortlist - up to four chosen listings across the lifecycle, waiting-state facts, move-on affordance, a pre-viewing household pass resolving a card [mvp] 19. empty / thin state - "nothing worth your time today", watched criteria [mvp]; the coach's prompt [traffic · §23.7] 20. **the flexibility coach** - the single named constraint, the real count, opt-in, no pressure [traffic · §23.7] 21. **map view on home** - the member's shortlist against the member's anchors, the honest empty-area answer [traffic · §23.8] 22. **anchor management in profile** [mvp] 23. listing detail - photos by room, video walkthrough, street view, rent-with-bills, **derived distances including the nearest shelter**, **the protected space**, **what the landlord asks of a new tenant, with the guarantee line and partner path once the partner is signed**, kitchen allergens, vibe description, household section (stayers who've joined), open capacity, verified badge, interested cta [mvp] 24. **the intro composer** - empty by design [mvp] 25. household / roommate profile view - the scout report: why it fits (including background and vouch callbacks) / worth knowing [mvp] 26. own profile - the read, "how others see you", anchors, invites, hosting entry, the passed list entry [mvp]
26b. **the passed list** - the last 7 days of passes, each restorable to the shortlist as interested, reached from profile only [mvp] 27. share card & preview page [traffic · §23.14] 28. notifications - in mvp on whatsapp: fresh-reveal pings, the morning digest, viewing reminders, verdict answers, host applicant pings [mvp] 29. **report & block** - available from every profile, household, listing and chat; the reporter hears only that a person read it [mvp] 30. **appeal path** - the surface the elo promises [traffic · §23.1]. in mvp, "reply here" on the decline line and the review notice
30b. **the review notice** - the strike or report outcome in fact form, ending "if i got this wrong, reply here" [mvp]

**transacting** 31. chat list - all conversations, the friend pinned [mvp] 32. chat thread - opens at mutual match (for a link applicant, once they finish onboarding), inline scheduling, no blocking, the guidelines' numbers norm stated once at the top [mvp]
32b. **the in-chat call** - voice or video, unlocked once a viewing is booked [mvp] 33. viewing schedule / calendar - upcoming and past, household-shared [mvp]
33b. **viewing type at booking** - in person / live video, bookable by the member; scout visit, booked by the team; the household seeing which [mvp] 34. mutual match - modest celebration, chat opening, slots inline, one tap books [mvp] 35. viewing confirmation, **both sides** - it happened / it didn't [mvp]
35b. **the scout visit report** - the video, each listing claim checked, the friend's honest line, then the finder's verdict [traffic · §23.10]. in mvp, sent by hand on whatsapp 36. **the dispute state** - not a strike, logged for the founder, the card back to matched, its own honest copy [mvp] 37. review & verdict sheet - three sealed rows ending on "you want it?"; opened in-app or from the whatsapp link [mvp] 38. **the multi-viewing combined sheet** [traffic · §23.17] 39. **the 48-hour "need a day" nudge** [mvp] 40. **the hanging-verdict nudge** - "want me to tell them you need time, or should i let this one go?"; 72 hours after the viewing for the finder, 72 hours after the finder's let's do it for the household [mvp] 41. match-confirmed handoff - the ceremonial exchange, where numbers and full names move for the first time; the guarantee hand-off where needed; whatsapp opt-in captured here [mvp] 42. closing moment - **in order: the goodbye, fresh invites** [mvp], **then the completion package itemized** [traffic · §23.6], the referral line [mvp]

**hosting** 43. household setup - apartment, the stayers (up to 3) joining by link, the leaver, the open slot [mvp] 44. **join-confirmation** - for admin-created profiles, with its pending state on the household card [traffic · §23.22] 45. listing wizard, all five steps - labeled photos · rent-and-bills builder · attributes across the three trust tiers, including the protected space, kitchen allergens and what the landlord asks of a new tenant · open capacity and fill preference · availability [mvp] 46. **verification failure state** - the private honest line when a claim isn't in the video [mvp] 47. video walkthrough recorder - guided checklist [mvp]; live-guided [traffic · §23.20] 48. **the listing enters kasa's own matching** - the finished listing, video included, starts revealing to kasa's members; no longer where the hosting tab appears [mvp]
48b. **the host link** - the one line to paste into a facebook post, live once the poster is approved and has done acts 1-3 and the dealbreaker set; **the hosting tab appears here**; applicant count, stayers' progress [mvp]
48c. **the link intake, applicant side** - the short intake, phone verification, whatsapp opt-in, and once invited, finishing onboarding before chat opens [mvp] 49. host match screen - one finder at a time, intro attached, scout slice, invite to view / pass, free-text allergy questions on the card, remote requests marked, link applicants in the same flow, stayers' passes visible; a stayer's pass ends an invite before booking and waits for the tray after it [mvp]; duos flagged [traffic · §23.2]
49b. **the host preference prompt** - "3 strong applicants this week smoke on the balcony. still a hard no?" [mvp] 50. **host pass confirmation** - what the host sees when the finder hears honest copy [mvp] 51. host dashboard - listing status, true pipeline depth, **the honest thin state**, shared calendar, the verdicts tray decided by the stayers, showing each candidate's own answer [mvp] 52. **host review gate** - "first tell me how the last two went, then i'll show you who's next", only after two unreviewed viewings [mvp] 53. **host review sheet** - opened from the whatsapp link; row 2 asks "matched their profile / small surprises / not as described" [mvp] 54. listing close flow, **per-slot** - "filled! who's moving in?", one tap on a face, the listing staying live at decremented capacity, "filled elsewhere" as quiet text [mvp] 55. **post-close confirmed moment** - the household's goodbye to the search, the leaver leaving the household [mvp]; the host's mirror of the package: the lease, the bills, the vaad, the key copy [traffic · §23.6] 56. homeowner dashboard variant - availability-first with the exception-veto path [traffic · §23.3]

**rails (expansion vertical)** 57. contract flow - the four-language digital lease, e-sign [traffic · §23.3] 58. rent rails view - payment status and history, both sides [traffic · §23.3]

**system** 59. settings - language, city, duo management (once duos ship), privacy and consent review, whatsapp opt-in state, community guidelines [mvp]; membership [traffic · §23.4]

**paired rendering.** [mvp] the six handshake moments where both sides are live at once are designed as paired panels, finder and host on one timeline: interest · mutual match (chat opens) · booking (address and the call unlock) · post-viewing · the verdict · match-confirmed. a handshake designed from one side only is how marketplaces ship asymmetries nobody notices until beta.

---

## 20. core data objects

- **member** [mvp] - profile, archetype, **abroad state and move-in date**, full preference set including the language profile, **the guarantee answer**, **severe allergies (structured, plus llm-verified free-text entries)**, **opt-in background fields (army, university, hometown, each with its consent record)**, **the pair answer**, **anchors**, behavioral-compatibility vector (invisible), the read (confirmed or corrected), consent records, **whatsapp opt-in record (capture point, state)**, **full name (nullable, given at the handoff, shown only there)**, **strikes and review notices**, vouch edges, invite allowance, membership state, **approval path (code | vouch | read | the poster's link)**, city scope. _[traffic · §23.1]:_ elo (neutral-entry). _[traffic · §23.5]:_ kasa-remembers standing. _[traffic · §23.2]:_ duo link (nullable)
- **duo** [traffic · §23.2] - two linked members, mutual-confirmation record, shared shortlist and reveal stream, dual-tap verdict rule, dissolution state
- **household** [mvp] - apartment + up to 3 staying member profiles + open slot(s), **the poster's role (leaver | stayer)**, **the poster's application state (the link waits for approval)**, **the leaver (nullable, removed at match-confirmed)**, **stayer links, their completion state, and the approval each link carries in the poster's name**, household habit profile (from stayers only, corrected by the review stream), **last-fill baseline (days)**, shared chat/schedule access, availability calendar, persistence state. no subscription. _[traffic · §23.1]:_ listing-scoped elo. _[traffic · §23.22]:_ admin-created profiles and join-confirmation states. _[traffic · §23.11]:_ annual-ping record
- **listing** [mvp] - type (shared-living; whole-apartment is [traffic · §23.3]; never mixed), labeled photos, mandatory video, rent breakdown incl. bills, **fields tagged by trust tier (derived | verified | declared)**, verification results per claimed attribute, **protected space (declared, mamad verified) and derived shelter distance**, **what the landlord asks of a new tenant**, **kitchen allergens**, open capacity + fill preference, street-view anchor, verification state, **in kasa's own matching (yes | not yet)**, **per-slot close events and days to fill per slot**, city. _[traffic · §23.3]:_ listing-level requirements (homeowner vertical)
- **host link** [mvp] - host, household, listing reference, live state (live once the poster is approved and the dealbreaker set is done, before the listing publishes), applicants, **newcomer share of applicants**
- **link applicant** [mvp] - link intake answers, phone verification, host verdict, **invited state (mutual match recorded, finishing onboarding)**, conversion to member (nullable)
- **reveal** [mvp] - the single-candidate object: listing reference, the friend's line, verdict (interested | pass), timestamp, sequence position, **undo state (returned to the reveal)**
- **passed entry** [mvp] - reveal reference, passed-at, **source (pass | declined swap)**, restorable until (7 days), restored (nullable, restored as interested), gone (the listing has filled)
- **cluster ask** [mvp] - member, the constraint the passes cluster on, the passes it was read from, **threshold (launch: 3 of the last 5)**, answer (update | keep), cooldown (7 days and 5 new reveals; a second decline retires it)
- **host preference prompt** [mvp] - household, the restriction, the blocked applicants it was read from, **threshold (launch: 3 strong applicants in 7 days)**, answer (keep | open), cooldown (7 days; a second keep retires it)
- **pass reason** [retired] - the v2.5 per-pass object (chips, free text, "just didn't like it"). kept on record in §21; v3 reads clusters from passes instead
- **shortlist** [mvp] - the per-finder set of chosen listings: cap 4 (tuning dial), card lifecycle states, locked/unlocked flag, **resolution cause (finder | household pass before viewing | stayer's pass ending an invite | verdict)**, invisible ranked queue behind it, swap history. _[traffic · §23.2]:_ per-duo
- **chat** [mvp] - parties, opened at mutual match (for a link applicant, at onboarding finished), messages, **call log (unlocked at viewing booked)**
- **viewing** [mvp] - parties, time, **type (in person | live video | scout visit)**, booked by (member | team), state (scheduled / confirmed-happened / confirmed-didn't / disputed / cancelled-late), review pair, dispute log. a disputed viewing returns the card to matched and arms no queue lock
- **strike** [mvp] - member, viewing reference, kind (no-show | cancelled under 3 hours), attributed by both sides, founder review state
- **scout report** [mvp] - viewing reference, scout (team | paid student), video, each listing claim checked, the friend's line, sent-at (by hand in mvp)
- **abroad service order** [mvp] - member, price, scout visits used (cap 3), activation date (move-in minus 30 days), state; recorded by hand in mvp
- **review** [mvp] - 3 structured neutral-worded ratings + optional line, **sealed**, **direction (finder on household | host on finder, whose row 2 asks about the profile)**, channel (in-app | whatsapp link), decay weighting; feeds habit profiles and the strike rules. _[traffic · §23.1]:_ feeds the elo
- **verdict** [mvp] - party, listing, decision, decided by (for households: the stayer), timestamp, **visible in the household tray (let's do it | need a day | not answered)**, **grace window (finder: 72 hours after the viewing; household: 72 hours after the finder's let's do it)**, **nudge state**. _[traffic · §23.2]:_ dual-tap resolution for duos
- **match-confirmed** [mvp] - the handoff event: parties, listing, slot, date, contacts exchanged, **full names exchanged (as given)**; free in the roommate vertical, forever
- **outcome record** [mvp] - whatsapp check-in responses (30/90 days), rails tenancy state. review-sourced only; never inferred. _[traffic · §23.11]:_ annual household ping responses. _[traffic · §23.18]:_ rejoin retrospective
- **guarantee path** [mvp] - member, listing, the landlord's ask, partner hand-off state, **partner signed (the promise copy waits on it)**, no commission field
- **onboarding act event** [mvp] - member or host, act, started, finished. the kill line's measure (§7)
- **contract / tenancy** [traffic · §23.3]
- **vouch / invite** [mvp] - inviter, invitee, outcome tracking, requests for more and their answers
- **report** [mvp] - reporter, subject, category, free text, review state; never public, never surfaced to the subject; **the reporter is told only that a person read it**
- **veto log** [traffic · §23.3]
- **share card** [traffic · §23.14] - listing reference, watermark, privacy-stripped payload
- **city fact base** [mvp] - the curated insider-knowledge corpus (§4.1); team-written, team-reviewed, versioned; 3 neighbourhoods × 10 lines in hebrew and english before v0
- **anchor** [mvp] - member-owned real place, used for matching and for every derived distance

---

## 21. explicitly rejected - never revisit by accident

- **no scraping** of yad2 or anyone else.
- **no automated posting** to facebook or anywhere else on a host's behalf. the host shares the link themselves.
- **no hard waitlist gate**, and **no indefinite pending.** every real person is approved the same day; realtors and spam get one honest line.
- **no infinite scroll, no daily ration, and no deck.** one reveal at a time; a stack the member can flick through is a browse surface with extra steps.
- **no browse tab.** explore was removed as a destination; the map shows the member's own shortlist against their own anchors and nothing else.
- **no listing enters a shortlist without the member choosing it.**
- **no per-pass question.** the v2.5 pass prompt (_"why didn't you like it? should i update your preferences?"_, reason chips, optional free text, the "i just didn't like it" escape) was retired in the showdown: it interrupted the reveal. a pass is one tap; the cluster ask asks once (§8.1).
- **no manufactured urgency.**
- **no forced slot expiry.**
- **kasa never suggests cancelling a commitment.** locked cards are never offered in a swap; the member can always cancel, but the app never proposes it.
- **no negative public labels.**
- **no visible scores.**
- **no elo-similarity matching.**
- **no elo before its trigger.** mvp runs the two strike rules and a person (§12.3).
- **no personality tests, no visible typologies.**
- **no compatibility scores or percentages.**
- **no inferred outcomes.**
- **no review reveal, ever.**
- **no full-app lockouts.**
- **no star ratings.**
- **no tokens, points or gamification.**
- **no chat before mutual match.** (v2.5 opened chat at viewing booked; v3 opens it at mutual match.)
- **no silent input blocking.** nothing a member types is swallowed. numbers wait for the handoff by norm, never by block.
- **no ugc translation.**
- **no free-text proximity claims.** a host can never write that an apartment is near anything; distances are computed or absent.
- **no unchecked free text in a dealbreaker.** the allergy line is llm-checked, and anything that isn't a medical allergy is not stored.
- **no pause-my-search screen.** the hanging-verdict nudge does this job at the only moment it can honestly be done.
- **no engagement metric, ever.** the member is designed to be deleted. household continuity exists for supply, and the moment anyone watches a retention number, notifications get invented to move it.
- **no roommate agreement or contract in the roommate vertical at launch.** the israeli lease already names every tenant, and the counterparty holding the pen is not a member.
- **no bill-splitting ledger at launch.** parked with a kill criterion (§22.3), not deleted.
- **no per-day billing meter, no subscription clock, no re-billing.**
- **no paid ranking: no tiers, no premium, no paid boosts, no priority.** paid help that never touches the matcher is allowed (§18.19).
- **no host fees in the roommate vertical.** rooms are the scarce side.
- **no success fee in the roommate vertical.**
- **no outcome promises in member-facing copy.** "i promise everything: the right place, the right people, first try" is retired. kasa promises precision (§18.20).
- **no partner-dependent promise before the partner is signed.** "i'll set it up" for the digital guarantee waits for a signed partner (§7.3, §22.17).
- **no time claims before they are measured.** no "home within two weeks" until 50 confirmed matches are measured.
- **no legal advice and no lease review.** kasa explains facts it holds; it never advises on a contract.
- **no punishing app-silence.**
- **no zero-shared-language matches.**
- **no hard filter on the guarantee answer.** it is a worth-knowing line with a partner path (§7.3).
- **no background field as a filter, a gate or an elo input.** army and university may break a tie; hometown never ranks, it only displays (§8.7).
- **no hostile screenshot blocking.**
- **no dishonest system copy.**
- **no half-hidden states.** a true state is shown or it isn't; the tray never hides one answer while showing the others (§9.1).
- **no "you're in" after acceptance.** belonging language lands once (§5 rule 4).
- **no report outcome told to the reporter.** they hear that a person read it, and nothing more (§13).
- **no surnames before both sides say yes.** full names appear only at the handoff (§11.5).
- **no free-generated insider facts.** an llm may classify what a member typed; it never writes what the friend says.
- **no club copy that insists on itself.** no "exclusive", "elite", "vip", "lucky", "chosen". no scarcity that isn't true (§5).
- **no brokers, no realtors, no multi-property accounts.**
- **no counterparty risk.**
- **no off-platform handoff** in the transaction path until the single ceremonial match-confirmed handoff, by norm.
- **no mascot persona.**
- **no uppercase letters.** anywhere.
- **no em dashes.** anywhere.
- **no mixed feeds.**
- **no roomly references in the product** until a deal exists.
- **no logo or brand mark in the completion package.** names in text, in the friend's voice, or not at all.
- **no paid placement anywhere in the completion package, and no insurance product in the roommate vertical.** no guarantee product is sold, placed or referred for money in the roommate vertical. the one guarantee partner works behind the scenes, with no commission (§16.4, §22.17).
- **no revenue target, forecast line or click metric on the completion package**, ever. the moment it appears in a model, someone adds a placement to move the number.
- **the hanging-verdict nudge never mentions the package.**
- **no design or build work on a [traffic] item before its trigger fires** (§23).

**considered in the showdown and rejected, so they are not proposed again:**

- **a 10-tap intake replacing the finder conversation.** the long, thorough conversation stays; its length is fixed with craft and guarded by the 60% kill line (§7).
- **dropping background matching.** army stays, university and hometown are added, all as opt-in callbacks (§8.7).
- **dropping the club.** the scarcity stays because it is tel aviv coded, made serious and true (§5).
- **deleting the paid door.** it is frozen in full (§16.2).

**considered in the v3.1 pass and rejected:**

- **hiding a candidate's "let's do it" from the tray.** it would have protected _need a day_ deliberation, but the tray already showed _need a day_, so the yes leaked by elimination, and hiding a true fact from the side choosing cost days to fill (§9.1).
- **first names only through the handoff.** the surname arrives on whatsapp seconds later anyway, and the lease needs it (§11.5).

---

## 22. deferred decisions - the parked ledger

1. **cyrillic typography.** hebrew is resolved in v3 (frank ruhl libre, §4.3). neither face carries cyrillic, so the russian build needs a companion face, and the russian tagline is set in type only then. **revisit: the russian build (§23.9).**
2. **full names at the handoff.** **resolved in v3.1:** full names are exchanged at the handoff, as each member gives them, shown on the handoff screen only (§11.5). kept here for the record.
3. **the bill-splitting household ledger.** parked with a measurable kill criterion: **what fraction of relists come from households kasa was still in touch with.** if the annual ping alone captures relists, the ledger is unnecessary. if households go dark and relist elsewhere, the ledger is earned and its value is known. **revisit: 12 months after the annual ping ships, against relist provenance data.**
4. **commercial partners in the roommate vertical.** resolved for launch: none, and none in year one. member discounts ship, commission does not. **revisit: when one city sustains 200 confirmed matches per month with cleared names already in the category, against the three-condition rule in the completion package spec §6.5.**
5. **membership fee framing and packaging.** the flat fee per search is locked structure; making its presentation maximally attractive to a pre-trust audience is open. **revisit: when the paid door's trigger fires (§23.4), before the paywall screen is finalized.**
6. **matchmaking internals.** two parts. **the matcher's launch weights** (habit weights, the background tie-breaker, how a pass cluster is detected, how verified free-text allergies are classified). **v3.1 sets the starting dials:** the cluster ask fires at 3 of the last 5 passes sharing one constraint, with a cooldown of 7 days and 5 new reveals and a second decline retiring it; the host preference prompt fires at 3 strong applicants in 7 days blocked by the same restriction, with a 7-day cooldown and a second _keep it_ retiring it. **revisit: before v0 ships**, to tune the dials and set the rest. **elo internals** (decay curves, badge-sourcing rules, dispute-pattern thresholds): **revisit: with the elo (§23.1).**
7. **relist-detection heuristics.** the healthy-churn rule is fixed; the full detector spec is not. **revisit: §23.19.**
8. **russian in the brand anchor stack.** **resolved in v3:** russian replaces french (§4.2). kept here for the record.
9. **localization depth staging beyond the order.** the order is decided (§14): hebrew and english native at launch, russian next, french after. how fast each lands is open. **revisit: §23.9.**
10. **whatsapp opt-in mechanics** for the pings, the stayer links, the host review, the check-ins, the abroad service and the annual household ping. israeli spam law and whatsapp business policy require opt-in. **the capture points are decided in v3.1:** the application (1), the leaver's link send (6b), the stayer's link (6c), the link intake (48c) and the handoff (41) (§17). open: the legal wording, the message templates and the business-account mechanics. **revisit: before v0 ships**, because whatsapp carries mvp.
11. **homeowner-vertical open items.** rails success-fee payer (landlord vs tenant vs split), and **which tenant filters are legally permissible** under israeli anti-discrimination law, per host type. **revisit: §23.3.**
12. **the shortlist cap.** four at launch. a tuning dial that breathes as supply grows. **revisit: when neighborhood liquidity thresholds are met.**
13. **the whole-apartment completion package.** movers, internet, utilities transfer and insurance are all genuinely relevant to a member taking a whole flat, and the money question there is not the same, because that vertical already carries a success fee and an insurer partnership (§16.3). specced separately so the roommate package does not inherit rails monetization by accident. **revisit: §23.3.**
14. **sublets and the landing pad.** short stays are the exact gap newcomers fall into (two to three months of temporary housing), and they are high-frequency where kasa is low-frequency. against: payments and fraud risk, flatio already runs mid-term rentals in tel aviv, and it would be a third listing type (§8.5). **revisit: when abroad-service customers keep asking for a landing pad, or after the first 100 confirmed matches (§23.15).**
15. **the paid door's conversion kill line.** the supply threshold that switches the door to paid is set in §23.4. the conversion line that switches it back is open. **revisit: before the first neighbourhood's door switches to paid.**
16. **roomly: partner or competitor.** **revisit: after the first conversation with roomly's founder.**
17. **the guarantee partner's terms.** v3 assumes a behind-the-scenes partnership with a digital guarantee provider (wecheck or similar) that makes the path easy for a member without a guarantor (§7.3, §16.4). open: which partner, what "easy" means in practice (a pre-filled application, a faster answer, a member price), and whether money ever flows. in the roommate vertical, commission is off under §18.18 unless it passes the same test as §22.4. **v3.1 rule: the promise copy ("i'll set it up", "i'll sort it", the handoff's guarantee line) ships only once a partner is signed, and its final wording is set with the terms.** **revisit: before v0 ships, since the card's worth-knowing line depends on it.**

---

## 23. the traffic ledger - triggers for every [traffic] item

every [traffic] item in this bible points here. each trigger is numeric and measured from kasa's own data. when a trigger fires, the item gets its own session; its design in this bible is the starting point, not a final spec. until then, no design or build work happens on it (§21).

| #   | item                                                                                                                                                                | where                                | trigger                                                                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **the elo**, its badges ("trusted member", "responds fast"), the earned invite ladder, the hidden vouch liability, reputation priority on return, the appeal screen | §5.1, §9.1, §12.3, §12.5, screen 30  | **500 completed viewings**                                                                                                                                                                      |
| 2   | **duos**                                                                                                                                                            | §6.1, §10.2, screens 11-12           | **20% of the first 100 finders answer "with someone"** at the pair tap                                                                                                                          |
| 3   | **the homeowner vertical and the rails**: landlord setup, homeowner dashboard and veto, contract flow, rent rails, whole-apartment listings                         | §6.1, §9.3, §16.3, screens 7, 56-58  | **100 confirmed matches a month, 3 months running**                                                                                                                                             |
| 4   | **the paid membership door**: the paid variant, the framing stack, the package clause, payment failure, membership in settings                                      | §7.1, §16.1, §16.2, screens 8, 9, 59 | **50 confirmed matches measured, and a neighbourhood holds 40 live rooms for 4 straight weeks.** switches per neighbourhood; the conversion kill line is §22.15                                 |
| 5   | **kasa-remembers**                                                                                                                                                  | §5.1, §16.2                          | **the paid door is live in one neighbourhood, and 30 returning members have completed matches**                                                                                                 |
| 6   | **the completion package**, finder side and the host's mirror                                                                                                       | §11.5, §12.4, screens 42, 55         | **50 confirmed matches**                                                                                                                                                                        |
| 7   | **the flexibility coach**, full: elimination analysis, three surfaces, the first-session offer                                                                      | §8.1, §8.8, screens 17, 19, 20       | **150 live listings in tel aviv**                                                                                                                                                               |
| 8   | **the map view on home** and its empty-area answer                                                                                                                  | §8.2, screen 21                      | **4 neighbourhoods open**                                                                                                                                                                       |
| 9   | **the russian build** (cyrillic face, native voice), then **the french build**                                                                                      | §4.2, §4.3, §14, §22.1               | **russian: 20% of the first 200 finders declare russian as spoken well.** french: 15%. measured across all finders, including those who onboard in english, because early channels lean english |
| 10  | **the scout report screen** and **the abroad service purchase screen**                                                                                              | §11.2, §16.4, screens 8b, 35b        | **30 abroad service sales**                                                                                                                                                                     |
| 11  | **the annual household ping**                                                                                                                                       | §12.6                                | **50 households reach 11 months after match-confirmed**                                                                                                                                         |
| 12  | **the tel aviv room index**                                                                                                                                         | §17                                  | **300 rooms a quarter**                                                                                                                                                                         |
| 13  | **speed-flatmating nights**                                                                                                                                         | §17                                  | **100 live rooms in tel aviv**                                                                                                                                                                  |
| 14  | **the share card and preview page**, and the screenshot prompt                                                                                                      | §5.2, §17, screen 27                 | **50 live listings**                                                                                                                                                                            |
| 15  | **sublets and the landing pad**                                                                                                                                     | §22.14                               | **abroad-service customers keep asking for a landing pad, or the first 100 confirmed matches**                                                                                                  |
| 16  | **beersheba**                                                                                                                                                       | §15                                  | **tel aviv sustains 50 confirmed matches a month**                                                                                                                                              |
| 17  | **the multi-viewing combined sheet**                                                                                                                                | §12.1, screen 38                     | **10% of active finders have 2 or more viewings in one day, within a month**                                                                                                                    |
| 18  | **the rejoin retrospective**                                                                                                                                        | §7.4, §12.6, screen 13               | **20 returning members**                                                                                                                                                                        |
| 19  | **relist-detection heuristics** (the automated detector)                                                                                                            | §5.3, §22.7                          | **200 live listings**                                                                                                                                                                           |
| 20  | **live-guided filming**                                                                                                                                             | §9.2, screen 47                      | **concierge filming passes 20 listings a month**                                                                                                                                                |
| 21  | **the partner entry screen**                                                                                                                                        | §5.4.2, screen 3                     | **5 partner organisations hold invite pools**                                                                                                                                                   |
| 22  | **admin-created roommate profiles and join-confirmation**                                                                                                           | §10.1, screen 44                     | **20% of stayer links are unfinished 3 days after they're sent**                                                                                                                                |
