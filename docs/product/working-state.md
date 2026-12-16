# kasa - working state and handover

**purpose.** this document carries everything a fresh conversation needs in order to continue work without re-deriving it. it is the project's memory between sessions. it is not doctrine: `bible` is doctrine. this is status, history, and the things that live nowhere else.

**last updated:** 16 december 2026, stage 6c is done (13 december 2026): the prototype qa (`claude/prototype_qa`) sent the canvas back for a fix pass before any code, run under `claude/canvas_fix_plan`. `claude/seed_story` holds the one sample story, bible v3.2 records the qa decisions, and the canvas is always the source of truth (§1). the canvas has moved since 13 december, to version 1797382953-54b9 (§1, the 6c row). **next: claude code's first session, which writes the workplan (stage 7).**

**before that, 24 november 2026:** stage 7 prepared: the repo pack for claude code is built (§2g). stage 6b done before it: all 56 mvp screens and the six paired panels are on the canvas, each with a dark version, every page has its hebrew artboard, and the whole canvas passes the rules check. **next: claude code's first session, which writes the workplan.**

---

## 1. the work plan

stages run one conversation each, ordered so nothing is built on a decision that later moves.

| stage                                | what it produces                                                                                                                                                                                                                                                                                                  | status                                                                                                                                                                                 |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. lock the model**                | decisions only, no writing                                                                                                                                                                                                                                                                                        | **done**                                                                                                                                                                               |
| **2. bible v2.3**                    | full rewrite, replaces the project file                                                                                                                                                                                                                                                                           | **superseded**                                                                                                                                                                         |
| **3. the flexibility coach**         | mechanism, copy bank, cooldowns, kill criterion                                                                                                                                                                                                                                                                   | **done**, in project as `flexibility_coach_spec`. now [traffic · §23.7]                                                                                                                |
| **4. the completion package**        | what sits behind the handoff door, plus bible v2.4                                                                                                                                                                                                                                                                | **done**, in project as `completion_package_spec`. now [traffic · §23.6]                                                                                                               |
| **4b. market research + bible v2.5** | money niche, userbase paths, bible check, then the bible changes                                                                                                                                                                                                                                                  | **done**, in project as `claude/market_research` and bible v2.5                                                                                                                        |
| **4c. the final showdown**           | a 21-point critique of v2.5, ratified, amended or rejected by shalev                                                                                                                                                                                                                                              | **done**, in project as `claude/showdown_critique` and `claude/showdown_decisions`                                                                                                     |
| **4d. bible v3**                     | the showdown applied: one bible, [mvp] and [traffic] layers, every [traffic] item with a numeric trigger (§23)                                                                                                                                                                                                    | **done**, superseded by v3.1                                                                                                                                                           |
| **5. mvp screens and journey**       | every [mvp] screen briefed (purpose, states, copy direction, governing sections, the six paired panels), and the mvp journey map for a leaver, a stayer and a newcomer abroad. replaces the old stages 5 (missing-screens spec) and 6 (journey map v2) for the mvp. **the old `kasa_journey_map.md` is obsolete** | **done**, in project as `claude/mvp_screens_spec` and `claude/mvp_journey_map`. `missing_screens_spec` stays as the full-scope record, with a pointer at its top                       |
| **5b. bible v3.1**                   | the spec's four session decisions and §11 amendments applied, and all twelve open register items decided by shalev and applied                                                                                                                                                                                    | **done**, in project as `bible` (v3.1). the spec's §10 and §11 are marked resolved and applied                                                                                         |
| **6. design master prompt v2**       | the design strategy, the verified reuse map, the design system rules, twelve page briefs, the playbook and the check script, mvp scope only                                                                                                                                                                       | **done**, in project as `claude/design_master_prompt_v2`                                                                                                                               |
| **6b. the design run**               | the "kasa" design system and the "kasa mvp" canvas, one chat per row of the playbook (13 chats), each run outside the kasa project                                                                                                                                                                                | **done**, 24 nov. the design system and the canvas: 51 components, 56 screens and six paired panels, each with a dark version, one hebrew artboard per page, all checked (§3 page log) |
| **6c. the canvas fix pass**         | the canvas fixed before any code, so the canvas and the build never drift: one sample story (`claude/seed_story`), bible v3.2, then one chat per canvas page, a re-export, a prototype rebuild and a second qa run. every step: `claude/canvas_fix_plan` | **done**, 13 december 2026. step 2: `claude/seed_story`, bible v3.2, this row and the rule below. steps 3 to 12 ran as helper agents, one canvas page each, with the page header, `claude/seed_story` and the page's fix list, plus the seed's §11 additions for that page. they are logged page by page in §3. step 13: the re-export went to shalev as `kasa_design_export.zip`, 197 files. step 14, the prototype rebuild, was dropped. step 15, the qa re-run, became §7 of `claude/prototype_qa`. final canvas version of the pass: 1797183565-883d. **after the pass:** the prototype was rebuilt on 14 and 15 december from canvas version 1797248637-9769 (`claude/prototype_qa` §8, `claude/prototype` v3), and the canvas has moved on since, to 1797382953-54b9 (checked 16 december 2026). the plan and its status: `claude/canvas_fix_plan` |
| **7. build v0 in claude code**       | mobile web, no payments, from the canvas files and the design system tokens, under a workplan claude code writes in its first session. the launch slice in §2c is an input to that workplan, not a rule (§2g)                                                                                                    | **moving to claude code** under a technical-first workplan (§2g). the repo pack replaces the planned `claude/v0_build_brief`. the order of work, host link included, is the workplan's to propose and shalev's to approve |

**the discipline:** one stage per conversation. the previous design run degraded visibly after 136k tokens, and the last two flows it produced are measurably thinner than the first three. that is the reason for the rule, not tidiness. in stage 6b the rule tightens: one canvas page per chat.

**the [traffic] rule:** no design or build work on a [traffic] item before its trigger in bible §23 fires, with one exception since 24 november 2026: a pull-forward for learning reasons, with an adr shalev signs (§2g). the old stage plan's full-scope journey map and full missing-screens spec wait for traffic, item by item.

**the canvas is always the source of truth for what screens show and say. a design change goes to the canvas first, is re-exported into the repo, and only then goes into code.** (16 december 2026, replacing the 13 december "until v0 ships" version.) the bible still governs how kasa behaves. small copy, spacing and color fixes go to the canvas too, not to claude code, so nothing drifts (shalev, 13 december). §4.11 keeps only what has no place on a canvas.

**the canvas cast is canonical for the canvas fixes and the build seed.** the cast, places and dates are in `claude/seed_story` (noam, rotem, tomer and the rest). `claude/mvp_journey_map` carries a block that maps its older names to the canvas cast.

**note for stage 6b:** design chats get only the canvas link and one page brief from `claude/design_master_prompt_v2`. they never read the bible, the specs or the journey map. small copy, spacing and color fixes found after a page lands are listed here under §4.11 for claude code, never sent back to design. **superseded in stage 6c:** those fixes go to the canvas first (the rule above).

---

## 2. what changed in stage 1, and why

all of this is already written into `bible`. it is recorded here so the reasoning survives, not just the conclusion.

### the two-stage split

**the shortlist was doing two incompatible jobs.** it held things kasa recommended and things the member was actively pursuing, in the same slots, under the same cap. a card you had not reacted to and a card where you were waiting on a household's answer competed for the same space.

now: **the reveal is where kasa recommends; the shortlist is where the member commits.** a listing enters the shortlist only when the member taps _interested_. the cap counts only chosen things.

- one reveal at a time, always. not a deck, not a stack, no skipping ahead, no visible queue depth. (v3 added one way back: the undo, §2d.)
- **swipe gestures are supported** as equivalents of the two buttons. a swipe on a single card is a faster tap, not a deck. this was the resolution of a question that had been open since july.
- every pass opened the pass prompt. **retired in v3** (§2d): a pass is one tap, and one cluster ask replaces it.
- **cap is four**, down from five.

### the first session

sequenced reveals fire back to back after the door, ending at honest supply or a full shortlist, never at a round number. then the cadence line lands so no false expectation is set. then the optional flexibility offer (now [traffic]).

the objection that shaped this: a burst teaches members to expect rapid-fire matches forever. the fix is one sentence rather than a structural compromise, because the burst is honest (the friend genuinely has a backlog built during onboarding) and the only dishonesty would be letting a cadence be inferred from it.

### shortlist full

the reveal still fires. tapping _interested_ opens a swap prompt offering **only unlocked cards**. locked cards, meaning a scheduled viewing, a pending review, or an outstanding verdict, are never offered.

**the member can always cancel a viewing.** kasa simply never suggests it as a solution to a full shortlist. a friend does not tell you to blow off plans for something shinier.

if every slot is locked, the reveal holds and the friend says so honestly.

### explore collapses

**three tabs: home, chats, profile.** hosting appears as a fourth when the host link goes live (moved from "listing goes live" in v3.1).

the bible previously contradicted itself: §8.2 described a browse surface, §8.1 and §21 forbade browsing. resolved toward **option a**: anchors are an input, the map shows only the member's own shortlist against their own anchors. the softening line ships, so tapping an empty area returns a fact rather than nothing: _"nothing in your range there right now, i'm watching it."_

anchors move to profile. the map becomes a view toggle on home (now [traffic · §23.8]). spatial understanding moves onto the card itself, via derived walking times to that member's own anchors.

### host onboarding forks

roommate-hosts run their own fourteen-beat conversation with act 1 pointed at the people rather than the place, and the **household card** assembling instead of a home-spec. the habit taps run identically, because that is the whole reason hosts are onboarded as people at all. (v3 split this between the leaver and the stayers, §2d.)

landlords get a short property-attached setup with no personality layer.

### the wizard's three trust tiers

- **derived:** computed from the address, never editable. walking times, transit, neighborhood assignment. there is no free-text field in which anyone can claim proximity to anything.
- **verified:** claimed by the host, confirmed against the mandatory video or labeled photos. the failure state is private and honest, never public and never silent.
- **declared:** only the host can know it. the mandatory dealbreaker set has no "prefer not to say."

**the mirror rule:** no finder question exists without a listing field that answers it. v2.3 made this structural because pre-viewing chat was removed. v3 opened chat at mutual match and kept the rule, with a new reason: finders don't ask before a viewing, they leave.

### per-slot close

a 2-slot household that fills one slot **stays live at decremented capacity**. previously one tap closed the entire listing, which was a straight defect.

### no paper in the roommate vertical

the roommate agreement was proposed and killed. israeli leases name every tenant, so a new roommate is added to the landlord's existing contract. the counterparty holding the pen is not a kasa member, so there is nothing for kasa to hold. **this was an error imported from american and british shared-housing norms.** paper waits for the rails vertical, where the landlord is the customer.

### no pause screen

nobody opens an app to declare they are busy. a state that depends on someone remembering to set it, at the exact moment life is loudest, does not exist.

replaced by **the hanging-verdict nudge**: when a grace window is closing, the friend asks first. _"the florentin household is still waiting on you. want me to tell them you need time, or should i let this one go?"_ two taps. in v3 it ships in mvp as a courtesy with no penalty behind it, because the elo is frozen. once the elo ships, it only fires on someone who was asked directly and still said nothing. (v3.1 set the windows, §2e.)

### the deletion question, resolved

**the member is designed to be deleted; the household is designed to persist.**

the strongest argument for retention was never engagement, it was supply: every household living in a kasa apartment is a listing waiting to happen. the strongest argument against was never brand purity, it was that the moment anyone watches a retention number, notifications get invented to move it, and kasa's entire differentiation is a matcher nobody is allowed to corrupt.

resolution: the **annual household ping** on whatsapp (cheap, no app surface, no metric attached, catches the exact moment a room opens; now [traffic · §23.11]). the **bill-splitting ledger is parked with a measurable kill criterion**: what fraction of relists come from households kasa was still in touch with. if the ping alone captures relists, the ledger was never needed.

note: splitwise is the incumbent to beat here, not bit or paybox. bit and paybox move money; splitwise tracks who owes what and has gone freemium-hostile.

---

## 2b. what changed in stage 4, and why

**the question the stage answered:** does the completion package move behavior at the handoff, or is it decoration on a screen people were going to tap anyway.

**the finding that reshaped it.** as written in v2.3, the package appeared only after confirmation, which made it invisible at the moment it was supposed to motivate. a reward nobody can see cannot move a tap. the fix is not to tease it at the handoff, which is the upsell v2.3 correctly forbade, but to **name it at the membership door** - one clause, before payment - so it is visible long before the decision and never a pitch at the decision.

**the under-promise rule is the constraint that makes that safe.** if a member believes they paid ₪140 for the package, they will judge kasa by the weakest item in it, and contamination runs upward from a mediocre mover discount to the whole membership. so: one clause at the door, itemized only on delivery, and the closing screen is free to exceed the promise but never to fall short of it.

**the dual-tap unlock was challenged and survived.** the objection raised was that making the finder's gift contingent on the host's tap injects a transactional grievance into week zero of a shared living arrangement. it does not hold: §11.3 already fires match-confirmed on mutual "let's do it", so the package adds no dependency that was not already there. and both sides receive - the finder gets the package, the host gets the mirror - so neither is waiting on a favour. **there is no lie the package makes profitable**, which is why the §11.5 tripwire survives.

**the premise correction on categories.** movers and internet are whole-apartment needs imported from an american single-family-move model. someone taking a room in a florentin flat usually needs neither: the flat has internet, and the move is a taxi and three bags. they are kept, but **conditionally** - gated on the rent-and-bills breakdown - rather than shown by default. the four items that always ship are arnona, the lease-name problem, the vaad bayit, and this flat's own bill split.

**the money position.** no commission in the roommate vertical at launch or in year one. the arithmetic reaches this before the ethics do: at tens of confirmed matches a month, no isp or mover negotiates bespoke terms, so kasa would take standard aggregator affiliate rates, which is small money with full brand exposure. member discounts ship; the referral fee is declined. **a unique code is the affiliate rail**, so "we only hand out a code" is not a lighter arrangement than commission - the only question is whether money flows back.

**the members' list replaces partners.** three independent clean mentions to appear, one complaint to disappear, two names per category, gathered on the package surface rather than on the whatsapp check-in. the lead-gen model needs volume to get paid; this one needs volume to get good.

**carrot 1 was reframed** from convenience to closure, and **§18.18 was added**: a gift with a price on it is an ad.

**one line held but not explicitly ratified:** the hanging-verdict nudge never mentions the package. flagged in the companion spec §3.4 for override.

**v3 status:** the whole package is [traffic · §23.6], trigger 50 confirmed matches. its design is unchanged.

---

## 2c. what changed in stage 4b, and why

**the question the stage answered:** does kasa have a real money niche and a real path to users, and does the bible survive contact with the market. full findings, numbers and sources: `claude/market_research`.

**the goal behind it, as stated by shalev:** anywhere from side income to venture scale, best case a cash sale. near-term, a serious build that sharpens skills and works as a portfolio piece in interviews. a partner is probably needed to fully commit. roomly absorption was only ever a plan; there are no talks.

**the findings that held up (high confidence), now in the bible:**

- **rooms are the scarce side.** yad2, june 2026: inquiries up 40%+, listings up 6.9%. every flatshare service that grew kept listers free. → roommate-hosts never pay (§16.2).
- **no israeli roommate product has ever charged finders**, and facebook is free. → the door opens free and switches to paid per neighbourhood after supply, with a kill line (§16.1). v3 froze the paid door entirely ([traffic · §23.4]).
- **roomly is not an asset.** → §17 is now "the roomly question," and nothing in the product mentions roomly until a deal exists.
- **the mamad rent gap went from 4.5% (2025) to 14.2% (2026)**, and most tel aviv buildings predate the requirement. → the protected space is a listing fact (§9.2).
- **birthright cohorts have no housing need.** → channels swapped (§5.4.2, §17).

**the findings that are medium confidence, written in as decisions with tests attached:**

- **the money niche is newcomers searching from abroad.** the pain is real and similar help is already sold to olim families; willingness to pay for a single room search is untested. → the abroad service (§16.4), priced by a pre-sale.
- **russian ahead of french.** based on one mid-2025 snapshot of tel aviv olim. → §14.
- **the host link as the first supply surface.** proven pattern elsewhere (airbnb on craigslist), untested with israeli hosts. → §9.4, with a kill line.

**kept out of the bible on purpose:** every revenue estimate (~₪0.5-1.6m a year at best, low confidence), the pool size, the exit valuation. they are estimates and they live in the research doc.

**two research recommendations were corrected when checked against the completion package spec:**

1. **the guarantor wall.** the research proposed a no-commission guarantee partner in the package. the spec §5.5 excludes guarantee products from the handoff surface. v2.5 resolved it by matching (a hard filter). **v3 replaced that** (§2d): the filter emptied the beachhead's inventory, so the guarantee answer is a worth-knowing line, and a behind-the-scenes guarantee partner makes the path easy, still with no commission and still outside the package.
2. **the english lease walk-through.** the research put it in the abroad service. the spec §5.5 excludes lease review as liability without upside, and israeli law restricts legal services to lawyers. **resolution: the abroad service renders the structured lease terms in the member's language and never advises.** it sells the scout.

**one research recommendation was changed for the build:** the research said whatsapp-first. a whatsapp bot means meta business verification, approved message templates and per-message cost, and it is a weak portfolio piece. **resolution: mobile web first** (the design is already mobile-first), whatsapp for pings, the host link and the outcome loop (§17). v3 adds the stayer links, the host review and the abroad service to whatsapp's job.

**not added:** an exit section. who buys and why is business context, not product doctrine; it lives in the research doc §6.

### the v0 launch slice, for stage 7

the smallest build that tests the two riskiest assumptions (hosts will use a sorting tool; newcomers abroad will pay for a scout). updated for v3.1:

1. host onboarding (§9.1) with **the leaver and the stayers' whatsapp links**, the last-fill tap, and the tier-3 dealbreaker set (§9.2), including kitchen allergens. the poster applies like anyone; hand-recruited hosts get invite codes
2. the host link and the link intake (§9.4, screens 48b, 48c). the hosting tab appears at link live
3. the host match screen for link applicants, scout-report format (screen 49)
4. the finder onboarding in english and hebrew, including the abroad state, the protected space, severe allergies, the guarantee answer and the opt-in background fields (screen 5)
5. whatsapp pings for strong applicants
6. no payments. the abroad service is pre-sold by hand to 15 people at ₪690 and ₪990
7. **before it ships:** the city fact base at 3 neighbourhoods × 10 lines in hebrew and english (§4.1), the whatsapp opt-in legal and template mechanics (§22.10; capture points are decided), the matcher's launch weights (§22.6; the cluster-ask and host-prompt dials are set), and the guarantee partner conversation (§22.17; the "i'll set it up" copy waits for a signed partner)

### the 8-week plan and its kill lines (proposals)

- **week 1:** talk to roomly's founder and offer a partnership. pick 2-3 neighbourhoods where newcomers rent. if roomly passes, look for a partner from the olim community side. **start the guarantee partner conversation** (wecheck or similar).
- **weeks 1-3:** ship the v0 slice.
- **weeks 3-8:** recruit the **first 20 hosts by hand from english-language apartment groups and from hebrew posts that already welcome english speakers.** seed finders through secret tel aviv, nbn's lone soldiers program, tau international and masa providers. pre-sell the abroad service. run the russian-speaking olim interviews, with the "касса" question in them.
- **measure:** hosts using the link, applicants per listing, **days to fill vs the host's last fill (the north star)**, confirmed matches per week, **newcomer share of applicants per host**, **onboarding completion per act**, pre-sale conversions.
- **kill lines:** fewer than 20 hosts using the link by week 6 means the supply thesis failed. zero of 15 paying means the abroad service is dropped. **fewer than 60% of starters finishing onboarding means the longest act is cut first.**
- **week 8:** write the case study for interviews, then decide: grow with a partner, or stop with a strong portfolio piece.

---

## 2d. what changed in the showdown and bible v3, and why

**the question the stage answered:** can one part-time founder with zero supply actually ship this bible. full critique and evidence: `claude/showdown_critique`. what was ratified, amended and rejected: `claude/showdown_decisions`. both are now applied in `bible`.

**the verdict that drove it.** the thinking was sharp, but v2.5 was written for a company that doesn't exist yet: a funded, venture-scale, four-language marketplace. the reality is one part-time founder, zero supply, and a goal that is mostly a technical proof of concept and a cv piece. most problems came from that gap.

### the structural change

**one bible, two layers.** every section, mechanic and screen is tagged [mvp] or [traffic]. nothing was deleted. [traffic] items keep their full design and point to a numeric trigger in the new bible §23. triggers live only in §23, so they can't drift. **why one file and not two:** two documents drift. the design foundation sheet drifted from the flows it governed (§4.3.1 below).

**what v1 is, plainly:** a free host tool, a free finder conversation, and one paid human service.

### the reasoning, by theme

**supply and demand have to meet.** the host link rides hebrew facebook posts, so it would have pulled hebrew-reading applicants, exactly who the beachhead isn't. → the first 20 hosts come from english groups and from hebrew posts that already welcome english speakers, and newcomer share is tracked per host.

**the real host is usually the leaver.** in tel aviv, the person posting and sifting is often the roommate moving out, who needs a replacement to get off the joint lease. their habits are irrelevant to whoever moves in. → the leaver posts, sorts and fills the dealbreaker set. the stayers answer their own habit taps through whatsapp links, and **the stayers own the final "invite them in"**, because they're the ones who'll live with the person. the household profile comes from the stayers only.

**the scarce side must never be gated.** holding a host's next candidate until they review pushes them back to facebook. → the host review is asked on whatsapp, and the queue locks only after two unreviewed viewings.

**the guarantor filter emptied the beachhead.** most landlords want guarantors; a newcomer without one would have seen close to nothing. → the guarantee answer became a worth-knowing line, and **shalev's direction: a behind-the-scenes partnership with wecheck or similar makes the digital guarantee easy.** assumed to work for now. no commission in the roommate vertical (§18.18). the partner's terms are parked in bible §22.17 with a before-v0 trigger.

**curation built for abundance, launched into scarcity.** with 10 flats in a neighbourhood, one thumb slip can lose a real option. coffee meets bagel started at one match a day, moved to many, and now sells rewinds. → the pass is one tap, with a "wait, bring it back" toast and a 7-day passed list in profile.

**onboarding stays long (shalev's amendment).** the critique proposed a 10-tap intake; shalev rejected it. the fix for length is craft, a fun interview. consequences: the per-pass question is retired so the reveal stays smooth, one **cluster ask** fires after a run of passes that share a constraint, and the **host preference prompt** asks a host once when a hard restriction keeps blocking strong applicants. both are standalone mvp lines; the full coach waits. **the kill line:** completion per act, under 60% and the longest act is cut first.

**the bible contradicted itself in four places.**

- act 3 promised an outcome kasa doesn't control → it now promises precision ("i ask everything so i never waste your evening on the wrong flat"). new principle §18.20.
- "most members are home within two weeks" was invented → no time claim until 50 confirmed matches are measured.
- soft pending with no rejection was rejection by silence → every real person is approved the same day, vouched applicants instantly, and realtors and spam get one honest line that ends "reply here", which is also the mvp appeal path.
- the silent phone-number block was the system lying → removed. **shalev chose "numbers wait for the handoff" as a stated norm**, never a block, to keep kasa feeling serious and inside. chat opens at mutual match, and an **in-chat voice or video call** unlocks at booking, on the same infrastructure as live video viewings, so the israeli 5-minute call happens inside kasa.

**the north star was rigged.** time to first interested tap was near zero by design and hid onboarding. → **days to fill a room vs the host's last fill**, with confirmed matches per week as the secondary. the baseline is one tap in host onboarding.

**the elo was built for volume kasa won't have.** five viewings per member is noise, and amendment 13 to the israeli privacy law treats personality assessment and location data as highly sensitive, with damages without proof of harm. → the elo is frozen until 500 viewings. mvp runs **two strike rules** (a no-show or a cancellation under 3 hours, attributed by both sides; two strikes or one report and the founder looks). disputes are not strikes. the hanging-verdict and need-a-day nudges ship as courtesies with no penalty behind them.

**sensitive data trimmed to real dealbreakers.** "allergies" mapped to no listing field except pets. **shalev's direction:** a deadly peanut allergy is real, so free text is allowed with an llm check, and common severe allergens are a hard filter. → the finder taps cats, dogs, peanuts, tree nuts, sesame or fish and shellfish (hard filters against the pets field and a new kitchen-allergens tier-3 field). "something else" opens free text, which an llm checks is a real medical allergy, storing nothing else, so prejudice can't hide in a health field. a verified free-text allergy with no field rides to the host as a per-applicant question.

**background matching kept and widened (shalev's amendment).** army stays, university and hometown are added: in israel, shared background is how people find mutual friends. guardrails, so it stays inside §13: opt-in per field, "why it fits" callbacks only, never a filter, a gate or an elo input. army and university may break a tie; **hometown never ranks**, because it can stand in for origin. the vouch graph is the mutual-friends layer kasa can see ("noa vouched for both of you").

**the club stays, and serious (shalev's amendment).** the critique called members-only a costume. shalev kept it: it's tel aviv coded, kasa's personality. his direction for v3: serious like raya, never annoying. → bible §5 now carries eight rules. the core one: **every scarcity kasa shows is true** (counted invites, closed neighbourhoods, a person reading every application). the club never describes itself (no "exclusive", "lucky", "elite"), never explains a limitation as a velvet rope, and states a vouch's weight once ("your name goes on this one"). the trust promise leads ("every flat is real. every person is real."); the club is the texture.

**brand.** one brand, two pitches: hosts in hebrew ("תמלאו את החדר בלי 40 הודעות", and its english version for english-speaking hosts), finders "the search you can run before you land". the hebrew face is **frank ruhl libre** (hebrew, latin and latin-ext, variable weights 300-900), decided now because v0 ships hebrew. russian replaces french in the tagline stack ("не переживай"); neither face has cyrillic, so it is set in type at the russian build. the name stays; the "касса" reading gets one question in the russian-speaking olim interviews.

**the abroad timing hole.** rooms go up 2-4 weeks out, while newcomers often start searching months ahead. → the search activates 30 days before move-in, with an honest parking line before that ("rooms here go up 2-4 weeks out. i start on the 3rd."). a listing that already fits the member's dates still reveals immediately, because §8.1 forbids withholding a live match. up to 3 scout visits, no extra visits sold (a second price would be a tier). after 10 sales, paid student scouts on the same checklist, and their visits earn the verified badge. in mvp, the scout report is a video and a message sent by hand.

**money honesty (shalev's amendment).** most design went into a door that's free. → the paid door is frozen in full, not deleted. mvp ships the free welcome only.

**the fact base.** act 2 depended on a fact base that doesn't exist. → 3 neighbourhoods × 10 lines, hebrew and english, before v0.

### decided in this session, beyond the decisions doc

the decisions doc didn't cover these. they were proposed in the v3 session and accepted by shalev, recorded here so they aren't re-derived:

- the passed list lives in profile, never on home.
- the cluster ask is read from what passed listings share, since passes carry no reasons; it lands after a reveal resolves, never mid-sequence.
- the "hard restriction" preference prompt is the host's, not the finder's.
- a strike is a no-show or a cancellation under 3 hours, attributed by both sides; disputes are logged, not strikes.
- vouched applicants are approved instantly; the earned invite ladder waits for the elo; mvp has a fixed count of 3, with more on request.
- the free-text allergy design and the kitchen-allergens hard filter (above).
- live video is bookable by members in mvp; scout visits are booked by the team.
- the items the mvp line didn't name were classified, and every [traffic] item got a trigger (bible §23).
- dropping a _matched_ card (chat open, no viewing) sends the household honest pass copy.

---

## 2e. what changed in stage 5b, bible v3.1, and why

**the question the stage answered:** what did the mvp screens pass leave open, and what's the answer. the spec (`claude/mvp_screens_spec`) found four gaps, decided in its own session, and twelve open register items. shalev agreed with every recommendation in this session, including the two calls that were his alone. all of it is now in bible v3.1, and the spec's §10 and §11 are marked resolved.

**the four session decisions, applied:**

- **"you're in" lands once, at acceptance.** the door says "it's on me while this area fills up." belonging language appears once (§5 rule 4).
- **the hosting tab appears when the host link goes live**, because that's when the host starts using kasa. a host-only account sees hosting · chats · profile. screen 48 is now the moment the listing enters kasa's own matching.
- **an invited link applicant finishes onboarding before chat and booking open.** the invite counts as mutual match.
- **the poster applies like anyone** (hand-recruited hosts get codes, so they're instant), onboards while pending, and the link goes live on approval. the poster's link approves the stayers, with the poster's name on them.

**the register, and the reasoning:**

- **a household pass before a viewing resolves the card.** the same rule as every other pass; nobody is left waiting.
- **a disputed viewing returns the card to matched.** neither review counts, so no sheet fires and the queue lock doesn't arm.
- **the tray shows every candidate's own answer** (wants it / needs a day / hasn't answered). the case for hiding the yes was that households would grab the sure thing and punish deliberation. it lost because the tray already showed "need a day", so the yes leaked by elimination, and hiding a true fact from the side choosing costs days to fill, the north star. hinge's precedent points the same way: making the waiting state visible raised responsiveness. bible §3 now says a true state is shown or not, never half-hidden.
- **the host's review row 2 asks about the person's profile**, since a person can't match a listing.
- **a reporter hears only that a person read it.** telling them the outcome would surface it to someone other than the subject.
- **full names are exchanged at the handoff**, as each member gives them, never labelled as legal names. the case for first names only was minimization and the origin signal in israeli surnames. it lost because airbnb runs exactly this pattern (first name before booking, full name after), the surname arrives on whatsapp seconds later anyway, the lease needs it, and both sides have already said yes, so a surname can't bias the match. §22.2 is resolved.
- **whatsapp opt-in capture points:** the application, the leaver's link send, the stayer's link, the link intake, the handoff. the stayer's link was added, since stayers otherwise never get asked. legal mechanics stay before v0.
- **starting thresholds:** the cluster ask at 3 of the last 5 passes; the host prompt at 3 strong applicants in 7 days. written into §22.6 as dials, tuned before v0.
- **grace windows split by side:** the finder 72 hours after the viewing; the household 72 hours after the finder's "let's do it". a household comparing three viewings isn't hanging; the nudge belongs to the moment a concrete person is waiting.
- **a stayer's pass after the poster's invite splits by booking:** before booking it ends the invite, because a known no would waste the finder's evening, which act 3 promises won't happen. after booking, the viewing goes ahead and the no counts in the tray.
- **the guarantee promise waits for a signed partner.** "i'll set it up" without a partner is an outcome promise, which §18.20 forbids. §18.20 now says so.
- **the finder order stays:** apply, pending, acceptance, onboarding.

**one detail folded in from the spec:** declining the swap prompt sends the new card to the passed list, restorable for 7 days.

---

## 2f. what changed in stage 6, the design strategy, and why

**the question the stage answered:** how to get the mvp designed at the best quality for the least usage. full strategy, briefs and playbook: `claude/design_master_prompt_v2`.

**the fact that reshaped it.** claude design the site closes on 14 december 2026, and design moves into claude as artifact types: a design canvas (pages of artboards, each one plain `.dc.html`) and a design system (tokens, fonts, readme). chats on the old site are deleted at closure. so the plan to start a new standalone project was dropped. the old project was moved into claude in this session (shalev's go-ahead), with a backup zip to downloads.

**what that made possible.**

- the old pages became plain files, so the reuse map was verified against real source, and design chats read only the line ranges of the old screens they need (master prompt §6). no decoding.
- the check runs on text with a script, so checking a page costs no design work.
- components are built once on a canvas page and imported into every screen, so a fix reaches every screen. the old sheet drifted because screens copied it.
- light and dark cost one drawing: every screen takes a theme prop.

**the decisions, approved by shalev:**

- one "kasa" design system (tokens, type, motion, the standing rules as its readme) and one "kasa mvp" canvas, ten screen pages plus components and the paired panels. the old canvas stays read-only.
- design chats run outside the kasa project, because the project's instructions make every chat read the whole bible first. a design chat gets the canvas link and one page brief, nothing else.
- host pages first (host setup, host sorting, the wizard), because v0 builds the host link first.
- the paired panels are assembled last from existing screens, as playable flows. nothing new is drawn for them.
- one version per screen. small fixes go to claude code, never back to design.
- one hebrew rtl artboard per page proves the mirroring. hebrew copy for every other screen is written in claude code, per language.
- shalev is on a pro plan. usage is checked after the first two chats, and big pages split if needed.
- the components stay in the canvas, not in the design system: live design system components need a javascript bundle, which costs a lot and duplicates what claude code builds anyway.
- the seed cast stays dana and the four listings. three names were added because v3 roles need them: noam (the florentin leaver and poster), daniel (a link applicant, the second face in the tray), lena (the abroad finder). the duo "maya & noa" is gone with duos.
- shalev's line from the first stage 6 attempt carries into the readme: slow, smooth, soothing motion, and it should always feel like home.

**the earlier attempt.** a first stage 6 chat on 23 november stopped at an unverified reuse map, because the exports never arrived. its map was the hypothesis this stage verified (§4.10).

---

## 2g. the move to claude code, and the new precedence

**the move.** the build moves to claude code, under a workplan claude code writes with shalev in its first session. the repo pack (the project docs as byte copies, the design export, `CLAUDE.md`, the decision log and the kickoff prompt) replaces the planned `claude/v0_build_brief`. why the project exists and how it runs: `claude/technical_brief`, which the repo carries as `docs/goals.md`.

**the precedence, decided 24 november 2026:** a technical exercise first and second, a passion project third, a business venture fourth. **the bible still governs product behaviour.** where it leaves a choice open (what to build first, how deep to go, which [mvp] features first), most tiebreakers go to technical practice.

**the one exception.** the brief's §0.4 beats bible §21 and §23 on one point: a [traffic] item may be pulled forward for learning reasons, with an adr shalev signs. it changes when an item is built, never how it behaves. everywhere else, the bible wins.

**open:** bible §21 and §23 need a line recording this exception.

---

## 3. the claude design workspace

**the old project** is the canvas "kasa design system foundation" in claude's artifacts (type "migrated design", slug `30e998bc-9f04-4b19-b25b-cb0d0d393750`), moved from the standalone site on 23 november 2026. the standalone copy is read-only and the site closes on 14 december 2026. the old chat thread (136k tokens, degraded) does not carry over. the canvas holds six pages, the old master prompt in `project/uploads/`, the old `CLAUDE.md` (stale: it says the shortlist holds five and first names only through the handoff; not carried over), and `project/standalone/` with the august html exports and an audit summary. reference only, never edited.

| page file                                           | contents                                                                                                                                                   |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kasa foundation + components.dc.html`              | the old component sheet. tokens, type scale, all components                                                                                                |
| `kasa flow a - welcome + onboarding.dc.html`        | 4.1 welcome, 4.2 four beats of the conversation, 4.3 read + true count + door, 4.4 acceptance                                                              |
| `kasa flow b - shortlist + listing + scout.dc.html` | 4.5 shortlist in five states (including the reveal and the empty state), 4.6 listing detail, 4.6b intro composer, 4.7 scout report                         |
| `kasa flow c - match + review + handoff.dc.html`    | 4.8 match / booked / post-viewing, 4.9 review sheet, 4.9b keep-looking why, 4.10 handoff, 4.11 closing, 4.11b home after                                   |
| `kasa flow d - the host side.dc.html`               | 5.1 household setup, 5.2 wizard step 2 only, 5.3 recorder, 5.4 host match, 5.5 dashboard, 5.6 close. **a groundwork pass, light only**                     |
| `kasa flow e - supporting surfaces.dc.html`         | 6.1 chat, 6.2 calendar, 6.3 explore, 6.4 profile, 6.5 invites, 6.6 share card + preview, 6.7 notifications, 6.8 rejoin, 6.9 duo, 6.10 settings. light only |

line ranges for every old screen: `claude/design_master_prompt_v2` §6.

**the new workspace (stage 6b):** the "kasa" design system (`https://claude.ai/artifact/5ZLWxaDQH5bAC8nfvEMDwf`) and the "kasa mvp" canvas (`https://claude.ai/artifact/8PpiuMniumzcmXYB1SyDuY`), which installs it.

**the design export now lives in the repo** at `docs/design/`, with its hash manifest (`SHA256SUMS`, 193 files, all passing on 24 november 2026).

### the page log (stage 6b)

the one record of design progress. updated only from a chat inside the kasa project, after each page's check.

| step | page                   | status                                                                                                                                                                                                                                                       | check                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | notes                                                                                                                                                |
| ---- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | design system          | done, 23 nov                                                                                                                                                                                                                                                 | tokens and readme in place                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |                                                                                                                                                      |
| 2    | 0 components           | done, 23 nov                                                                                                                                                                                                                                                 | clean: 44 components, design system installed. toggle and code input added (3b); logo, text field, list row, sheet, contact row, photo slot added (3c), all clean                                                                                                                                                                                                                                                                                                                                          |                                                                                                                                                      |
| 3    | 1 host setup           | done, 23 nov                                                                                                                                                                                                                                                 | check clean. after the `step03b` fix: toggle and code input imported, placeholders replaced with real copy                                                                                                                                                                                                                                                                                                                                                                                                 |                                                                                                                                                      |
| 4    | 2 host sorting         | done, 23 nov                                                                                                                                                                                                                                                 | rules clean, all screens with dark and rtl. after `step05b`: each candidate has its own name, intro and fit lines; the tray and close cards name dana and daniel                                                                                                                                                                                                                                                                                                                                           | names pass as `person`, because `name` belongs to the import tag                                                                                     |
| 5    | 3 the wizard           | done, 23 nov                                                                                                                                                                                                                                                 | clean. all five steps, mamad in the checklist, the slots, no proximity field                                                                                                                                                                                                                                                                                                                                                                                                                               |                                                                                                                                                      |
| 6    | 4 entry                | done, 23 nov                                                                                                                                                                                                                                                 | clean, nothing drawn by hand. sample values left in brackets: `[the code]`, `[your number]`, `[their reply]`, `[time]`                                                                                                                                                                                                                                                                                                                                                                                     | fixed in `step07b`, checked                                                                                                                          |
| 7    | 5 finder onboarding    | done, 23 nov                                                                                                                                                                                                                                                 | clean, nothing drawn by hand. one sample value in brackets: `[a non-allergy answer]`                                                                                                                                                                                                                                                                                                                                                                                                                       | the chat flagged the home-spec card (fixed values, no hebrew), option chips (fixed width) and more; all fixed in `step07b`, checked                  |
| 8    | 6 finding              | built, 24 nov; `step09b` run                                                                                                                                                                                                                                 | the chat reported components with fixed text (reveal card, reveal actions, swap sheet, shortlist card) and two copy gaps                                                                                                                                                                                                                                                                                                                                                                                   | fix: `step09b`                                                                                                                                       |
| 9    | 7 listing and profiles | built, 24 nov; `step09b` run                                                                                                                                                                                                                                 | the chat reported the distance row, household card, header subtitle, settings row width, avatar size, rent breakdown and a missing expander. its own calls kept: passed-list rows and captions, "the corner place"                                                                                                                                                                                                                                                                                         | fix: `step09b`                                                                                                                                       |
| 10   | 8 chat and booking     | built, 24 nov; `step11b` run                                                                                                                                                                                                                                 | the chat reported the call bar (name stuck on "shira", no missed or dropped state), inline scheduling (fixed slots), chat bubbles (no style for the other person), viewing row, button links, rtl tab bar. its own calls kept: today is tue 1 dec, the past rows, "050-000-0000", taller calendar phones                                                                                                                                                                                                   | fix: `step11b`, after `step09b`                                                                                                                      |
| 11   | 9 after the viewing    | built, 24 nov; `step11b` run                                                                                                                                                                                                                                 | the chat reported the friend line card (2 answers only), inline scheduling, no verdict-only review sheet, no "yours" state, the sheet's content, the pending-partner tag. its own copy calls kept (toggle label, name ask, 40 answers, 35 context lines)                                                                                                                                                                                                                                                   | fix: `step11b`, after `step09b`                                                                                                                      |
| 12   | 10 whatsapp and safety | done, 24 nov; `step12b` checked: hebrew font in every component, report sheet and toasts, settings caption, 34 and 32 interactive                                                                                                                            | rules clean. the chat reported the whatsapp frame header, report sheet and toast text, settings caption, and hebrew falling back to a system font inside components. its calls kept: ping times, links off, the report sheet built from sheet and text field                                                                                                                                                                                                                                               | fix: `step12b`                                                                                                                                       |
| 13   | 11 paired panels       | done, 24 nov; `step13b` checked: the nine screens (49, 32, 33, 33b, 35, 37, 51, 41, 42) take a `show` prop and pass it through their dark artboards, all six panels use it, and the calendar's florentin row reads "vitruv 12, 2nd floor · address revealed" | six panels, light and dark, all playable                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |                                                                                                                                                      |
| -    | **the whole canvas**   | **done, 24 nov. stage 6b closed**                                                                                                                                                                                                                            | the §7 script on all 188 `.dc.html` files (62 screen and panel files, 62 dark, 10 hebrew, 54 components): clean. every screen has a dark artboard, every page 1-10 has its hebrew artboard. an extra scan of prop values and script strings, which the script doesn't read: no uppercase, banned words or em dashes, and no bracket placeholder reaches a screen (the bracketed defaults in expander, friend line card, notice card, whatsapp frame and link card are all overridden or hidden where used) | the §7 script reads text between tags only. most copy here is passed as props, so the extra scan is the real check. carry it into claude code's lint |
| 6c-3 | 0 components | done, 13 dec | 3 of 3 listed fixes. copy rules clean on all 194 `.dc.html` files (`claude/prototype_qa` §7) | the four-tab bar for a finder who also hosts (home · chats · profile · hosting). a quiet report entry, "something wrong here?", for profiles, households, listings and chat headers. a walkthrough player state (playing, paused, the room list). seed §11: the inline scheduling chips set to the thu 26 set. closes qa-003, qa-001, qa-026 |
| 6c-4 | 1 host setup | done, 13 dec | 7 of 7 listed fixes | 48b "not live yet" has no tab bar. 6c gains the language chain, the background opt-ins and the household read's "not quite" correction. 48c gains severe allergies, the language chain, the move-in date and the guarantee answer before phone verification, plus "passed" and the one offer to finish onboarding. 6b gains "no stayers left". 48b gains "sorting on habits too" and "paused". seed §11: the sorting line on 43 and 48b, the 48c passed state is ido's. open at 13 dec, per the plan's status: the hebrew artboard of 48b shows an english tab bar and english card text. **closed:** checked 16 december 2026 on canvas 1797382953-54b9, from the files, not rendered. the tab bar and the link card are set to rtl and show hebrew |
| 6c-5 | 3 the wizard | done, 13 dec | 3 of 3 listed fixes | 45 step 5 uses the seed's florentin slots. 46 gains "refilmed". 48 gains "nobody yet". seed §11: 47's mamad states move to old north's recorder, shira's |
| 6c-6 | 2 host sorting | done, 13 dec | 9 of 9 listed fixes | 53 ends on the optional line and "done", with no verdict beat. 51 "noam view" has no "invite them in" and no "went another way", and says "this one's tomer and rotem's call. they'll be living with them." 49 lena loses "rotem passed on this one". 49 gains "a stayer passed first", and "stayer pass ends invite" uses the seed's person. 51 and 52 use dana's viewing day and time from the seed. 49 dana's footnote gives the pre-viewing pass line. 51's viewings line looks tappable, and the tray gains the state after a candidate passes. seed §11: 49b moves to old north's hosting home (shira), and 51's pipeline line reads "4 matched and waiting. 2 viewings this week." open at 13 dec, per the plan's status: the hebrew artboard of 51 shows an english tab bar and english card text. **closed:** checked 16 december 2026 on canvas 1797382953-54b9, from the files, not rendered. the tab bar and the verdict cards are set to rtl and show hebrew |
| 6c-7 | 4 entry | done, 13 dec | 4 of 4 listed fixes | 1 gains the vouch path (name a member, waiting for them, approved, straight to acceptance) and phone verification failed. 10 and 4 "vouch history" use the seed's member-since and voucher. 4 gains "all used", "more given" and "an invitee joined". seed §11: 4's share text before match-confirmed |
| 6c-8 | 5 finder onboarding | done, 13 dec | 5 of 5 listed fixes | act 4 gains kosher, step-free access, roommate gender, "living with fellow olim" and the army and hometown opt-ins, each with its why-line. "skip" is at least 44 × 44 px. a link-applicant version keeps the intake answers and ends on the chat. "connection lost". 8c gains "dates changed in profile". seed §11: dana's home-spec shows ₪3,000-5,000 and "mixed is fine", army only on daniel's path, 8c's still-fits state says two |
| 6c-9 | 6 finding | done, 13 dec | 7 of 7 listed fixes | 18 "waiting" uses florentin's own facts. 16 and 14 and 18 take their cards and states from the seed, and the swap prompt offers only unlocked cards. 18 gains the "your viewings" line (only when a viewing is booked, opens the calendar), "they said yes", and a card resolving after a household pass, before and after a viewing. 16 gains "a restore arriving at a full list". seed §11: 14's card is kerem, 18's pre-viewing pass names the kerem household, the after-viewing pass is daniel's card |
| 6c-10 | 7 listing and profiles | done, 13 dec | 9 of 9 listed fixes | 23 shows no house number before booking ("florentin · vitruv st · 2nd floor · 3br"). the quiet report entry on 23 and 25. 23's "play the walkthrough" opens the player. 26b entries and 26's member-since come from the seed. 26 gains the "not quite" correction, a finder-who-also-hosts version with the four-tab bar, and a new host profile on the host tab bar. 25 gains "no background in common". seed §11: 23's walks (gan meir 27, tel aviv university 1h 35, light rail 9, the hebrew artboard too), and 25's no-background state is lev hair's household. open at 13 dec, per the plan's status: 25's "the full picture" expander has no content. **closed:** checked 16 december 2026 on canvas 1797382953-54b9, from the files, not rendered. both expanders on 25 now carry content (rent, rooms, floor, walking times, protected space, what the landlord asks, who is staying). the seed gave no text for it, so these lines are for shalev to check |
| 6c-11 | 8 chat and booking | done, 13 dec | all 10 listed fixes, per the plan's status | 31 gains the hosting account's chat list and a finder's thread closed after a pass. 32 gains the report entry, a tappable "booked" line, the link applicant's chat opening, "after a pass" and "after match-confirmed". 32b gains "ringing". 33 uses dana's and lena's rows from the seed and gains "cancelled". 33b host gains "scout visit" and "in person". 34 gains "slot gone" and "no slots published". seed §11: 34 says "it's mutual." on both sides (hebrew too), and 33b's host live video line for lena |
| 6c-12 | 10 whatsapp and safety | done, 13 dec | all 3 listed fixes, per the plan's status | 28 gains the pings as whatsapp messages (fresh reveal, morning digest, viewing reminder, verdict answered, strong applicant, application approved). 30b uses the seed's dates and gains "under review", "warning", "suspension", "revocation" and "reply sent". 29 gains "a block mid-courtship". seed §11: 30b's notice names thu 26 and sun 29 |
| 6c | 9 after the viewing | done, 13 dec | the plan lists no fixes for this page. the seed's lines were applied, per the plan's status | seed §11: 35's "it didn't" states ask "did thursday happen?", 36 says "you two remember sunday differently", 42 says "you're home. the room's yours from 1 february." (hebrew too). open at 13 dec, per the plan's status: 41's phone numbers look real, and the seed wants the 050-000-00xx pattern. **closed:** checked 16 december 2026 on canvas 1797382953-54b9, from the files, not rendered. the numbers are 050-000-0001, 050-000-0003 and 050-000-0004 |
| 6c | 11 paired panels | done, 13 dec | all six, per the plan's status | the plan holds no per-panel list of what changed |

**component problems reported by page chats** (fixed in one components chat, never inside a page chat): page 1 needed a toggle and a code input. the remaining briefs were then checked for the same gap, which added six more (logo, text field, list row, sheet, contact row, photo slot). all eight are §4 items 44-51 of the master prompt, built in the `step03b` fix chat (or `step03c` for the six, if 3b ran first).

---

## 4. the design audit

run august 2026 at source level against the master prompt. this section exists nowhere else and stage 6 depends on it. **v3 note: apply the fix batch only to [mvp] screens.** findings on [traffic] screens (share card, duo, rejoin, explore/map) wait with their screens. **stage 6 note:** every item below is carried into the page briefs of `claude/design_master_prompt_v2`; the verified reuse map is §4.10.

### 4.1 what held, so nobody re-audits it

- **lowercase: perfect.** zero uppercase characters in visible copy across all six files. no `text-transform` anywhere either.
- **color tokens: perfect.** fourteen hex values total across roughly 1,900 declarations. not one off-token color in any flow.
- **no score-shaped anything.** zero percentages, stars, ratings, grades, or negative labels.
- **waiting cards are fully saturated**, never dimmed. the friend's aside carries the attribution.
- **sealed reviews read as sealed.** "stays between us · they never see this."
- **layout is flex-based** with 35 physical left/right properties total and no `text-align:left`. accidentally rtl-friendly.

### 4.2 resolved by stage 1, not defects

| finding                                                 | resolution                                                                                                                                                                                                      |
| ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **fraunces used for everything; inter absent entirely** | **the design was right and the brief was wrong.** bible §4.3 specifies fraunces at six sizes, axes locked soft 100 / wonk 0, weights 440-560. **v3 adds frank ruhl libre for hebrew**; cyrillic parked at §22.1 |
| **handoff shows first names only**                      | **resolved in v3.1: full names are exchanged at the handoff** (§11.5). the handoff design needs the name ask and full names on screen                                                                           |
| **explore is a placeholder**                            | explore is no longer a tab. 6.3 becomes a map toggle on home, now [traffic · §23.8]. mvp needs no map at all                                                                                                    |

### 4.3 mechanical fix batch, no judgment calls

1. **the foundation sheet is stale relative to the flows it governs.** july fixes propagated forward and never back. the sheet still shows florentin booked thursday 19:00 with slots `wed 8 · 18:00 / thu 9 · 19:00` and address revealed at 18:30; flows c and e say wednesday 19:00, slots `wed 19:00 / thu 17:30`, revealed 19:00. **fix the sheet, not the flows.** _stage 6: the new seed dates are wed 2 dec 19:00 for florentin and thu 3 dec 18:30 for old north, set once in the design system readme._
2. **old north's viewing time contradicts itself:** 18:00 in flow b state 5, 18:30 in flows c and e and the notification. _stage 6: 18:30._
3. **em dashes.** the foundation sheet uses **118** (the august count said 103; the july canonized additions brought more); the flows use zero. strip them from the sheet. em dashes are banned product-wide including in internal documents.
4. **the `✓` glyph** survives in the wizard stepper, the recorder checklist, the calendar's past rows and the language chips. _stage 6: banned in the readme and the check script._
5. **shortlist copy says five.** "the ceiling is five, four earned a place" must become four.
6. **the shortlist header reuses the onboarding true count** ("3 look really right") as persistent chrome. a static version of that sentence is a claim the app repeats whether or not it is true, which §18.2 forbids. either recompute or replace. _stage 6: replaced by "your shortlist"._
7. **placeholder string visible on screen 5.4:** "dana's intro message, canonical copy pending." _stage 6: real intro copy in the page 2 brief._
8. unsplash slots carry generic credits; real photographer attribution or real photos needed before anything ships. _stage 6: some outside photos may not show since the move; new screens use labelled photo slots._
9. **v2.5 additions:** the membership door (4.3) needs its free variant; the host side shows a household subscription anywhere it appears, remove it; any roomly mention in the pending state or elsewhere, remove it.
10. **v3 additions:** the door (4.3) ships as the free welcome only; act 3's "i promise everything" line goes; any "two weeks" claim goes; chat opens at mutual match and no number-block ui appears anywhere; the pass shows a toast, not a prompt; "they'd be lucky" and any club copy that describes itself goes; the pending state says "a person reads every application". **correction (stage 6): 4.7 "the scout report" is screen 25, the why-it-fits / worth-knowing profile view, [mvp], revise. the [traffic] item is a different thing, the scout visit report (screen 35b), whose mvp form is a whatsapp message. 4.7 was drawn in the summer, before scout visits existed.**
11. **v3.1 additions:** the door says "it's on me while this area fills up" with no "you're in" (that lives only on acceptance, 4.4); the hosting tab appears at host link live, not listing live; the verdict tray labels every candidate's answer (wants it / needs a day / hasn't answered); the handoff (4.10) shows full names; the host review sheet's row 2 reads "matched their profile"; the guarantee line ("i'll set it up") is shown as pending a signed partner.
12. **stage 6 additions, found at source level:** the sheet still carries [traffic] components (map pins and landmark chips, share card, duo verdict, duo flag, the explore tab, the "keep looking" why-row) and the elo badges "trusted member" and "responds fast" ([traffic · §23.1]); "they'd be lucky" sits on 6.5 and 4.11; "kasa is members-only - a vouch is the door" on 6.5 describes the club; 4.5's empty state carries a coach suggestion ("widen to ₪4,300", [traffic · §23.7]); 6.1 keeps a locked "unlocks when a viewing is set" row; 4.11's three resource cards are the completion package ([traffic · §23.6]).

### 4.4 coverage gaps

| gap                                         | note                                                                                                                                                                       |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **no dark mode in flows d and e**           | a, b, c each carry full light and dark panels. e has eleven screens, none dark. _stage 6: every screen takes a theme prop_                                                 |
| **host review gate entirely missing**       | v3 changed it: asked on whatsapp, locks after two unreviewed viewings. _stage 6: page 2, screen 52_                                                                        |
| **no viewing dispute state**                | "it didn't" exists as a tap in 4.8, nothing renders after it. v3.1: the card returns to matched. _stage 6: page 9, screen 36_                                              |
| **no multi-viewing collapse**               | now [traffic · §23.17]                                                                                                                                                     |
| **no 48-hour "need a day" nudge**           | the chip exists, the nudge state does not. _stage 6: page 9, screen 39_                                                                                                    |
| **no "not quite" correction field**         | annotated on the read, never rendered. _stage 6: page 5, screen 5_                                                                                                         |
| **act 3 of onboarding missing**             | the contract stated once, at the hinge into personal territory. v3 copy: precision, never outcome. _stage 6: page 5, its own artboard_                                     |
| **flow d is one third of the host journey** | wizard shows step 2 of five; no post-close confirmed moment; second finder unnamed. v3 adds the leaver and stayer paths. _stage 6: pages 1-3; the second finder is daniel_ |

### 4.5 screens that never existed in any version

- **safety reporting and blocking.** no entry point anywhere. most serious omission in the set, and its absence from a housing product is not defensible. _stage 6: page 10, screen 29._
- **application pending state.** v3 makes it short and adds the honest decline (2b). _stage 6: page 4._
- **payment failure at the membership door.** now [traffic · §23.4].
- **the appeal path** promised by §12.3. now [traffic · §23.1]; mvp uses "reply here".
- **partner entry** for a no-vouch newcomer. now [traffic · §23.21].
- **duo dissolution.** now [traffic · §23.2].
- **join-confirmation** for admin-created roommate profiles. now [traffic · §23.22].
- **host-side thin pipeline state.** _stage 6: page 2, screen 51._

### 4.6 new screens created by stage 1

these did not exist as concepts when the design was built:

- the reveal as a distinct commit gate, with interested / pass verdicts and swipe equivalents
- the pass prompt (retired in v3)
- the swap prompt
- the sequenced first session, including the cadence line
- the flexibility coach, three surfaces (now [traffic])
- host onboarding, fourteen beats, with the household card assembling
- the wizard restructured into three trust tiers across five steps
- per-slot close
- the hanging-verdict nudge
- **the tab bar itself changes**, which is a foundation-level edit that propagates to every screen in every flow

### 4.7 new screens created by stage 4b (bible v2.5)

- 8b the abroad service (now [traffic · §23.10]; sold by hand in mvp)
- the free variant of the membership door (8), now the only mvp door
- 33b viewing type at booking
- 35b the scout visit report (now [traffic · §23.10])
- 48b the host link
- 48c the link intake, applicant side
- new fields on existing screens: the protected space and the guarantee answer in onboarding (5), the listing (23) and the wizard (45); remote requests and link applicants on the host match screen (49)

### 4.8 new screens created by the showdown (bible v3), all [mvp]

- 2b the honest decline
- 6b the leaver's path · 6c the stayer's link
- 8c the abroad parking line
- 14b the pass toast · 15b the cluster ask · 26b the passed list
- 30b the review notice
- 32b the in-chat call
- 49b the host preference prompt
- new fields on existing screens: severe allergies and the opt-in background fields in onboarding (5); kitchen allergens in the wizard (45) and the listing (23); the guarantee worth-knowing line and partner path on the listing (23) and the scout report (25); the last-fill tap in host onboarding (6); stayers' passes and free-text allergy questions on the host match screen (49)

### 4.9 changes to existing screens from bible v3.1, all [mvp]

no new screens. changed states: the door (8) and acceptance (10) split the belonging line; the hosting tab moves to 48b, and 48 becomes the listing entering kasa's matching; the tray (51) labels each candidate's answer; the handoff (41) asks for and shows full names; the host match screen (49) gets the stayer's-pass split; the host review sheet (53) gets the new row 2; the dispute state (36) returns the card to matched; whatsapp opt-in appears on 1, 6b, 6c, 48c and 41.

### 4.10 the verified reuse map (stage 6)

checked against the old pages at source level and against bible v3.1, approved by shalev on 23 november 2026. **3 reuse · 25 revise · 28 new**, 56 mvp screens. the hypothesis before verification was 2 · 24 · 30.

- **reuse:** 19 empty state (from 4.5 state 3) · 24 intro composer (4.6b) · 31 chat list (6.1a)
- **revise:** 1 (4.1) · 4 (6.5) · 5 (4.2 and 4.3's read) · 8 (4.3's door) · 10 (4.4) · 14 (4.5 state 4) · 18 (4.5 states 1, 2, 5) · 23 (4.6) · 25 (4.7) · 26 (6.4) · 32 (6.1b, 6.1c) · 33 (6.2, 4.8b) · 34 (4.8a) · 35 (4.8c) · 37 (4.9) · 41 (4.10) · 42 (4.11, 4.11b) · 43 (5.1) · 45 (5.2) · 47 (5.3) · 49 (5.4) · 51 (5.5) · 53 (4.9) · 54 (5.6) · 59 (6.10)
- **new:** 2 · 2b · 6 · 6b · 6c · 8c · 14b · 15b · 16 · 17 · 22 · 26b · 28 · 29 · 30b · 32b · 33b · 36 · 39 · 40 · 46 · 48 · 48b · 48c · 49b · 50 · 52 · 55
- **changed from the hypothesis:** 10 reuse → revise (4.4 has no guidelines) · 14 new → revise (4.5 state 4 already draws the full-bleed card) · 19 new → reuse (4.5 state 3 is the screen) · 28 revise → new (6.7 is a lock screen, mvp pings are whatsapp) · 31 revise → reuse · 53 new → revise (the 4.9 sheet)
- **4.11b** is a post-close home state, folded into 42 as its last state, without the welcome-home guides line.
- **not carried:** 6.3 explore, 6.6 share card and preview, 6.8 rejoin, 6.9 duo, 4.9b keep-looking why. all [traffic] or retired.

### 4.11 fixes for claude code, collected during the design run

stage 6b added small copy, spacing and color fixes here instead of sending them back to design. **from stage 6c, those go to the canvas** (§1, the source-of-truth rule). this list keeps only what has no place on a canvas: real data in place of seed values, and real device chrome.

- the home-spec card and rent breakdown are fixed to dana and florentin; in code they take real data. **code only, nothing to draw on the canvas** (the seed values are already drawn there).
- every phone frame shows a fixed 9:41 status bar; in code it's the real device's. **code only, nothing to draw on the canvas.**

---

## 5. decided in conversation, recorded so it is not relitigated

- **explore option b** (a scoped browse surface showing full city inventory) was considered and rejected. it reintroduces exactly the behavior the pipeline exists to prevent and gives the finder a route around curation.
- **the roommate agreement** was proposed and killed. see §2.
- **the pause-my-search screen** was proposed and killed. see §2.
- **bill splitting at launch** was rejected, parked with a kill criterion rather than deleted.
- **rent rails in the roommate vertical** was rejected as premature and structurally wrong: the roommate pays their share to the lead tenant, so kasa would become a peer-to-peer money mover, which is licensing territory and contradicts "never the psp."
- **a deck of reveals** is permanently out. one card, present, demanding an answer.
- **speed-variable or time-based pricing** on either side is permanently out. it inverts revenue alignment and is realtor energy.
- **a guarantee partner in the completion package** was proposed by the research and rejected (§2c). v3 has a guarantee partner at the card instead, outside the package, no commission (§2d).
- **lease review in the abroad service** was proposed by the research and rejected (§2c).
- **a whatsapp-bot launch surface** was proposed by the research and replaced with mobile web first (§2c).
- **a 10-tap finder intake** was proposed in the showdown and rejected by shalev. the long conversation stays (§2d).
- **dropping army background as a signal** was proposed in the showdown and rejected by shalev; it was widened instead (§2d).
- **dropping the club** was proposed in the showdown and rejected by shalev; it was made serious and true instead (§2d).
- **deleting the paid door** was proposed in the showdown and rejected by shalev; it was frozen (§2d).
- **a swap-numbers button** and **numbers flowing freely in chat** were offered as alternatives to the number norm; shalev chose the norm with no block (§2d).
- **hiding a candidate's "let's do it" from the tray** was considered in v3.1 and rejected; the tray shows every answer (§2e).
- **first names only through the handoff** was considered in v3.1 and rejected; full names are exchanged there (§2e).
- **a new standalone claude design project** was the plan before stage 6 and was dropped: the site closes on 14 december 2026. the work happens in claude's design canvas (§2f).
- **live components in the design system** (a javascript bundle) were considered and left out: costly, and claude code builds the real components (§2f).

---

## 6. open items

### resolved at stage 4

- partner categories: four core items always, conditional items gated on flat data, permanent exclusions named
- affiliate commission: none at launch, none in year one, three-condition rule written for the future
- the gift/ad line: a gift is chosen for the person receiving it, an ad for the person paying

### resolved at stage 4b

- who pays: finders, not hosts, and not at launch
- the first paid product: the abroad service
- the roomly framing: partner or competitor, decided by one conversation

### resolved at the showdown and v3

- scope: one bible, two layers, triggers in §23
- the north star: days to fill a room vs the host's last fill
- the guarantor wall: a worth-knowing line plus a behind-the-scenes partner, no commission
- the hebrew face: frank ruhl libre
- russian in the tagline stack: yes, "не переживай"
- who decides on an applicant in a household with a leaver: the stayers
- what replaces the elo in mvp: two strike rules and the founder

### resolved at stage 5b, v3.1

- the spec's whole open register (12 items) and its four session decisions (§2e)
- full names at the handoff (§22.2): exchanged, as given
- whatsapp opt-in capture points (§22.10, partly): five points decided
- the cluster-ask and host-prompt starting dials (§22.6, partly)
- the guarantee copy rule (§22.17, partly): no promise before a signed partner

### resolved at stage 6

- where design happens: claude's design canvas, not the closing standalone site (§2f)
- the reuse map: verified, 3 · 25 · 28 (§4.10)
- 4.7 is screen 25, [mvp] (§4.3 item 10)
- 4.11b folds into 42 (§4.10)

### resolved at stage 6b

- the design run: done, every page checked (§3 page log)

### open from stage 6b

- **whether design inside claude draws on normal usage or a separate meter.** unverified. no longer blocking.
- **the hebrew lines in the page briefs are drafts** for the one rtl artboard per page. real hebrew copy is written per language at build (bible §14).

### open from stage 6c

- **`claude/seed_story` §9:** two resolved on 13 december (49b moves to old north; the four-tab states stay undated alternates). four still open: the 30-day check-in lands before a february move-in (bible §12.6) · a walking time to a far anchor · more neighbourhoods than launch has · rooms listed two months ahead.
- **the seed story's canvas changes** (`claude/seed_story` §11) are done. the fix plan's page lists didn't hold them, so stage 6c applied them page by page, "after the viewing" included (§3 page log).

### parked in bible §22, sixteen items still open

the full ledger lives in the bible. the ones most likely to come up: **cyrillic typography (trigger: the russian build)**, **matcher launch weights (trigger: before v0; the two dials are set)**, **whatsapp opt-in legal and template mechanics (trigger: before v0)**, the bill-split ledger, membership fee framing (trigger: the paid door's §23 trigger), sublets (§22.14), the paid door's conversion kill line (§22.15), roomly (§22.16), and **the guarantee partner's terms (§22.17, trigger: before v0)**.

### parked in bible §23, the traffic ledger, twenty-two items

every [traffic] item and its numeric trigger. the nearest ones in practice: the scout report screen and the abroad purchase screen (30 abroad sales), the completion package and the paid door (50 confirmed matches, plus supply for the door), share card (50 live listings), duos (20% of the first 100 finders tap "with someone").

### parked in the completion package spec §12

the bills render's update path, who owns the package in the city fact base, nefesh b'nefesh as a non-commercial content partnership, and the arnona entitlement's exact edges for a roommate who is not the registered holder. **the whole spec is [traffic · §23.6] and needs no changes for v3.1.**

### parked in the coach spec §11

repeated-thinness definition, reveal-quality threshold, duo handling, and the host-side coach. **v3 pulled two lines out of the coach into mvp**: the cluster ask (the coach's third surface, standalone) and the host preference prompt (a one-line host-side coach). v3.1 gave both their starting thresholds. the spec itself is [traffic · §23.7].

### the biggest unknowns

- the share of tel aviv rentals that are shared flats (estimated 20-30%). fix: count roommate posts against whole-flat posts in the big groups for two weeks.
- willingness to pay for the abroad service. fix: the pre-sale.
- whether families abroad pay. hypothesis.
- roomly's answer.
- **whether a guarantee partner will take the deal, and on what terms.** v3 assumes it will, and v3.1 holds the promise copy until it does. fix: the week-1 conversation.
- **whether english-group hosts bring enough newcomer applicants.** fix: newcomer share per host, from day one.
- **whether the long onboarding survives.** fix: completion per act, against the 60% kill line.
- **the "касса" reading.** fix: one question in the russian-speaking olim interviews.
- **whether showing "let's do it" in the tray makes households grab the sure yes over the best fit.** fix: watch, in beta, how often the household picks a candidate who said yes over one who needed a day.

### the highest-priority product risk

**the host side.** stage 4 improved it slightly: the host now receives their own mirror at the post-close confirmed moment. **stage 4b made it testable:** hosts are free, and the host link (§9.4) gives them a reason to use kasa on day one. **v3 made it real:** the leaver is the actual host in most shared flats, the stayers decide, the review never gates the scarce side on one viewing, and the first hosts are recruited where newcomers look. **v3.1 tightened it:** the hosting tab appears the moment the link is live, the poster can onboard while their application is read, and the tray shows every true answer. the kill line in §2c measures it directly. **stage 6 designs it first:** pages 1-3 of the canvas are the host side.

**the original wording, retained:**
**the host side.** it is asked to do the most work for the vaguest benefit, it is the thinnest part of the design, and it is the assumption most likely to be wrong. flagged in the risk register as r2 and unvalidated in the field.

---

## 7. working agreements

**voice and house style**

- all lowercase, always, including in internal documents and acronyms
- **no em dashes anywhere.** spaced hyphen or restructure. this applies to these documents too
- bible voice for anything paste-ready: lowercase, terse, no filler

**document architecture**

- `bible` holds decisions. companions hold mechanism. they revise at different rhythms and must not be merged
- **the bible has two layers.** every item is [mvp] or [traffic · §23.n]. triggers live only in §23. no work on a [traffic] item before its trigger fires
- **the file always supersedes memory.** read the bible before answering any substantive kasa question
- new companions get their own project file, with a one-line pointer added to the relevant bible section
- research docs (`claude/market_research`, `claude/showdown_critique`) hold evidence and estimates. numbers stay there; decisions move to the bible
- decision records (`claude/showdown_decisions`) are inputs, not doctrine, once applied
- **design chats run outside the project** and get only a canvas link and one page brief from `claude/design_master_prompt_v2`. the bible rule above is for kasa chats, not for drawing chats

**how to engage**

- reason from the bible's own documented principles and cite specific sections
- share a genuine opinion before accepting a new mechanic; agreement without argument is not useful
- ground recommendations in real examples from adjacent verticals: dating, real estate, matching, exclusivity. successes and failures both
- keep the israeli and tel avivian context live: dugri directness, whatsapp-first behavior, warm-intro funding culture, the village-sized market
- concrete options over open-ended questions
- **explain decisions in plain words.** shalev asked for this in stage 5b: short sentences, no internal jargon or section-number soup when putting a choice to him. the documents can stay dense; the conversation can't
- before writing, list any contradiction between decisions and the rest of the bible and ask; never resolve one silently
- one stage per conversation
