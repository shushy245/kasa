# the flexibility coach - full specification

**companion to bible v2.3 §8.8.** the bible states the doctrine; this document is the mechanism, the copy bank, and the instrumentation. it exists because the coach is a small feature with a nasty failure mode: it is one degree away from a realtor telling you to be more realistic, and the difference lives entirely in the details below.

---

## 1. what it is for

a member states a spec. supply is thin against that spec. kasa has three options and only one of them is honest.

- **starve them.** send nothing, say nothing. defensible, and it is what the honest empty state does on day one. it stops being defensible on day four.
- **silently widen the search.** show them things outside their spec and hope they don't notice. this is what every classifieds site does, and it is a lie in the friend's voice.
- **name the constraint, state what loosening it yields, and ask.** this is the coach.

**the coach's job is to convert an invisible tradeoff into a visible choice.** the member already made the tradeoff when they set a ₪3,500 ceiling; they just never saw what it cost them. the coach shows them the price and lets them decide. it does not decide for them and it does not lobby.

**the one-sentence test for every coach behavior:** would a friend with good apartment connections say this, once, and then drop it? if the answer involves saying it twice, the design is wrong.

---

## 2. the firewall - constraints the coach may never touch

these are never named, never suggested, never counted in elimination analysis. suggesting a member loosen any of them is either dangerous or insulting.

| constraint                            | why it's untouchable                                                                         |
| ------------------------------------- | -------------------------------------------------------------------------------------------- |
| shared functional language            | physics, per §8.7. a match with zero shared language is not a worse match, it is not a match |
| severe allergies, including pets      | health. "any flexibility on the cat allergy?" is an unforgivable sentence                    |
| accessibility and step-free access    | health and dignity                                                                           |
| kosher kitchen                        | religious observance is never a preference to be negotiated                                  |
| gender and roommate-gender preference | safety and dignity, and §13 forbids kasa touching it                                         |
| smoking inside the apartment          | health                                                                                       |
| city                                  | §15 hard scoping, not a preference                                                           |
| roommates vs. whole apartment         | §8.5, the queues never mix                                                                   |

**the soft set, which is everything the coach is allowed to name:** rent ceiling, neighborhood or zone set, number of roommates, number of rooms, balcony or roof, elevator, floor, furnished state, move-in date window, minimum tenancy.

**one additional rule.** if a member explicitly marked a soft constraint as a dealbreaker during onboarding, it moves to the firewall for that search. the member told kasa it was non-negotiable and kasa does not relitigate.

---

## 3. the elimination analysis

### 3.1 the computation

for each soft constraint `c` in the member's spec, the coach computes the **marginal yield of relaxing c**:

```
inventory      = all active, compliant listings in the member's city,
                 correct type, with open capacity that fits them
                 (solo, or duo-capable per §10.2)

eliminated(c)  = listings in inventory that fail ONLY on c
                 and pass every other constraint, hard and soft

yield(c, step) = the subset of eliminated(c) that would clear the
                 reveal-quality threshold if c were relaxed by step
```

**the "fail only on c" clause is the whole design.** a naive implementation counts every listing that fails on c, which produces a large and useless number, because most of those listings also fail on two other things. relaxing the named constraint would then yield nothing, and the friend would have quoted a real number that led to an empty result. that is a lie with a true number in it, which is the worst kind available.

the coach names `argmax(yield)` and speaks about that constraint only.

### 3.2 choosing the step

the step is the amount of loosening the coach asks for. it must be named explicitly, because "be more flexible on rent" is not an offer, it is a complaint.

| constraint                            | step rule                                                                                                                       |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| rent ceiling                          | the **smallest** increment that unlocks at least two listings, rounded up to the nearest ₪100. cap at 15% of the stated ceiling |
| neighborhood set                      | exactly **one** adjacent zone, the one with the highest yield. never a list                                                     |
| roommate count                        | **+1** only. never +2                                                                                                           |
| room count                            | **-1** only                                                                                                                     |
| balcony / roof / elevator / furnished | drop the requirement entirely (binary)                                                                                          |
| move-in window                        | **±2 weeks**, in the direction with yield                                                                                       |
| minimum tenancy                       | the nearest common lease step, usually 6 or 12 months                                                                           |

**smallest-step discipline.** if ₪250 unlocks the same three listings that ₪500 unlocks, the coach asks for ₪250. over-asking is how a friend becomes a salesman, and the member will find out the moment they widen and see what came in.

### 3.3 the honest-count rule

- **counts are computed at render, never cached.** a listing taken between computation and display makes the quoted number false.
- **counts include only listings that would actually reveal.** if the relaxation unlocks three matches but one is below the honestly-right bar, the friend says two. the count describes what the member will receive, not what the query returned.
- **if the count is zero at render, the offer does not appear.** silently. no fallback to the second-best constraint in the same moment.
- **the count is never rounded, never "a few", never "several".** real integers only, per §3 of the bible.

### 3.4 the floor - when the coach is allowed to speak at all

| condition                                                      | threshold             |
| -------------------------------------------------------------- | --------------------- |
| minimum yield, member holds 0-1 shortlist cards                | **1**                 |
| minimum yield, member holds 2 or more shortlist cards          | **2**                 |
| minimum city inventory before elimination analysis runs at all | 30 compliant listings |

the yield threshold scales inversely with shortlist depth, because the value of one more option depends entirely on how many the member already has. one extra listing to someone holding nothing is a lifeline. one extra listing to someone with three viewings booked is noise.

the inventory floor exists because elimination analysis over a thin corpus produces statistical noise dressed as insight. in a neighborhood that has not met its supply gate (§15), the coach stays silent and the honest empty state does the work.

---

## 4. the three surfaces, and no others

### surface 1 - the end of the first session

after sequenced reveals have exhausted honest supply and the cadence line has landed (§8.1). this is the coach's best moment: the member has just seen proof that kasa does not pad, so an offer to look slightly wider reads as generosity rather than backfill.

> _"that's the three that are really right. i've got two more that are close but not quite, ₪300 over what you said. want a look, or keep the line where it is?"_

**this surface has a special property:** accepting here feeds directly into the still-running reveal sequence, so the unlocked listings arrive as reveals immediately. everywhere else they simply enter the queue.

### surface 2 - the honest empty state

repeated thinness, not first thinness. the empty state stands alone on day one; the coach appears underneath it only after the member has seen genuine quiet for a meaningful stretch.

> _"nothing worth your time today. one thing i noticed, if you want it: opening the map one neighborhood east adds 2. still a 15 minute walk to the beach."_

### surface 3 - clustered pass reasons

a run of passes whose reasons converge on one constraint. this is the member telling kasa their spec is wrong, and it is the highest-quality trigger in the system because the signal came from them.

- **trigger threshold:** 3 passes within the last 5 reveals citing the same reason chip.
- note the asymmetry: here the member is signalling their spec is too _loose_ as often as too tight. "too pricey" three times running means the ceiling should come **down**, and the coach must be able to offer that direction too.

> _"you've passed on three for price. want me to bring the ceiling down to ₪3,600 and stop showing you the expensive ones? saves us both time."_

**this is the coach's credibility anchor.** a coach that only ever asks members to spend more is a revenue mechanism wearing a friend's voice. a coach that also tightens the spec when the member's behavior says to is doing what it claims to do. build the downward direction first, not as a follow-up.

### explicitly not surfaces

- never a push notification. pushing "consider lowering your standards" to a lock screen is the single most realtor thing this product could do.
- never a persistent banner, badge, or home-screen module.
- never inside onboarding, and onboarding never hints the coach exists (see §7.2).
- never during an active courtship moment: not on the mutual match screen, not in the review sheet, not at the handoff.

---

## 5. the copy architecture

every offer has exactly four parts, in this order. no offer has five.

1. **the ask, named specifically.** one constraint, one step, stated as a number or a place.
2. **the real count.** what the member gets.
3. **the trade, stated honestly.** what they give up, in their own words from onboarding where possible.
4. **the release valve.** "no pressure though." / "your call." / "or keep the line where it is."

### the copy bank

**rent, upward**

> "any flexibility on rent? there are 3 more that fit you if you raise the ceiling by ₪500. no pressure though."

> "one thing: ₪300 more a month opens up 2 in the old north, both with the balcony you wanted. your call."

**rent, downward**

> "you've passed on three for price. want me to bring the ceiling down to ₪3,600? i'll stop showing you the ones that make you wince."

**roommate count**

> "if you're cool with a livelier living room, there's one you'd like with four roommates. i know your limit is three, so no pressure."

**neighborhood**

> "opening the map one neighborhood east adds 2. still a 15 minute walk to the beach, which i know is the thing."

**move-in window**

> "two of the good ones free up mid-september, two weeks after you wanted. worth waiting for, or should i keep them out?"

**an amenity**

> "the balcony is costing you the most right now. 4 more open up without it, one has roof access instead. want them in?"

**thin-supply honesty, when the coach has nothing to offer either**

> "i've got nothing today, and loosening anything wouldn't help much either. this is a quiet week in your range, not a you problem. i'm still watching."

that last one matters more than it looks. **when the coach has no useful suggestion, saying so out loud is what keeps it from being a device that only ever appears to extract concessions.**

### copy prohibitions

the coach never:

- names more than one constraint in a single offer
- implies the spec is unrealistic, naive, or too picky
- compares the member to anyone ("most people in your range...", "people usually...")
- uses scarcity or urgency of any kind
- repeats an offer the member declined
- apologizes for the market, or for itself
- follows a decline with anything at all
- says "just" ("just ₪300 more")
- frames the widening as the member's fault

---

## 6. what happens on accept and decline

### accept

1. the stated preference updates permanently for this search, and shows in profile with a one-tap undo.
2. the newly-eligible listings enter the invisible queue and reveal under normal rules (§8.1). the exception is surface 1, where sequencing is already running and they arrive immediately.
3. **the friend confirms with the result, not with gratitude.** _"done. two just came in, first one's below."_ never "great choice!" or "thanks for being flexible."
4. an accepted widening is logged as a **correction to the member's stated preferences**, and feeds §8.7's habit model exactly as a pass reason does.

### decline

1. nothing changes. no penalty, no elo effect, no note in the profile.
2. **the friend says nothing further.** not "no worries!", not "let me know if you change your mind." the offer closes and the surface moves on.
3. the constraint enters cooldown (§7.1).

---

## 7. the anti-nagging system

this section is the difference between the coach and a nag. it is not tuning; it is the feature.

### 7.1 cooldowns

| rule                                                                                       | value                                          |
| ------------------------------------------------------------------------------------------ | ---------------------------------------------- |
| after a decline, the same constraint is not raised again until **both** conditions are met | 7 days elapsed **and** 5 new reveals delivered |
| after a **second** decline of the same constraint                                          | retired permanently for this search            |
| after an **accept**, the same constraint is not raised again for                           | 14 days                                        |
| maximum coach appearances, any constraint, per member                                      | **2 per week**, hard cap                       |
| maximum coach appearances per session                                                      | **1**, always                                  |

the double condition on the first cooldown is deliberate. time alone lets the coach return to a member who has seen nothing new, which is nagging with a calendar. reveals alone lets it return within an hour to an active member. both must clear.

### 7.2 the anchoring problem

if members learn the coach exists, they will inflate their initial spec knowing they can be talked down. this is standard negotiation behavior and it would poison onboarding data at the source.

mitigations:

- onboarding never mentions the coach, never hints at it, and never says anything resembling "you can always change this later."
- the coach does not appear at all during the first session **except** at surface 1, after real supply is spent, where it reads as a bonus rather than a mechanic.
- the coach never fires twice on the same constraint in a single search, so there is no ladder to climb.
- profile shows current constraints as plain editable facts, so a member who wants to widen can simply do it without waiting to be asked.

### 7.3 the frequency alarm

**if the coach would fire more than twice a week for a given member, that is a supply signal, not a copy problem.** the surplus offers are suppressed and the event is logged for the team. a neighborhood generating repeated coach pressure across many members has not met its liquidity gate and should not be open (§15).

this is the coach's most valuable byproduct: it is a continuous, member-weighted measurement of where supply is failing, expressed in exactly the constraint that is failing.

---

## 8. failure modes, named

| failure                                       | how it shows up                                                                  | defense                                                                                                                                                              |
| --------------------------------------------- | -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **the coach becomes the friend's main voice** | in a thin neighborhood, most of what a member hears is suggestions to compromise | the 2-per-week cap, the inventory floor, and the frequency alarm routing it to the team as a supply problem                                                          |
| **quoted counts don't materialize**           | member accepts, nothing arrives                                                  | render-time computation, the "fail only on c" clause, and the reveal-quality filter on the count                                                                     |
| **spec inflation**                            | onboarding budgets drift upward over cohorts                                     | §7.2 mitigations; monitor median stated ceiling by cohort as the detector                                                                                            |
| **it reads as upselling**                     | members perceive kasa pushing them toward pricier rooms                          | build the downward direction (surface 3) first; the flat membership fee means kasa has no revenue interest either way, but perception does not read the pricing page |
| **over-asking**                               | the step is larger than needed, member widens more than they had to              | smallest-step rule, capped at 15% of the ceiling                                                                                                                     |
| **it fires during an emotional moment**       | a coach prompt after a household passes on someone                               | surface restrictions in §4; never during courtship states                                                                                                            |
| **elimination noise**                         | on thin inventory, the "top" constraint is arbitrary                             | 30-listing inventory floor before analysis runs                                                                                                                      |

---

## 9. instrumentation

what to log, per offer:

- constraint named, step proposed, yield quoted, surface, member's shortlist depth at the time
- outcome: accept / decline / ignored
- **post-accept yield realization:** how many of the quoted listings actually revealed within 72 hours
- **post-accept conversion:** did any unlocked listing receive an _interested_ tap
- time from accept to next interested tap, compared to the member's baseline

### the metrics that matter

1. **realization rate.** quoted count vs. listings actually delivered. anything below 100% is the friend having lied, and the number should be treated as a defect rate, not a KPI.
2. **post-accept interested rate**, compared to organic reveals. this is the coach's honesty test.
3. **decline rate by constraint.** a constraint declined by most members who hear about it is one the coach should stop naming.
4. **offers per member per search.** the nag detector. target median is 1. anything above 2 means the cooldowns are too loose or supply is too thin.

### the kill criterion

**if listings unlocked by an accepted widening receive _interested_ taps at a materially lower rate than organic reveals, the coach is padding the queue rather than opening it, and it should be cut.** the member widened their spec on the friend's advice and got worse matches, which is a direct violation of §3. this is measurable within the first cohort and should be checked before the coach is considered launched rather than piloted.

---

## 10. build order

1. **surface 3, downward direction.** pass-reason clustering with a tightening offer. cheapest to build, highest signal quality, and it establishes the coach as something other than an upsell before anyone sees it ask for money.
2. **surface 1.** the end of the first session. highest-value moment, but it depends on sequenced reveals being complete.
3. **surface 2.** the empty state. requires the repeated-thinness definition to be settled against real supply data.
4. **the frequency alarm and its internal reporting.** not member-facing, but it is the thing that keeps the coach from being asked to solve a supply problem it cannot solve.

---

## 11. open items

1. **the repeated-thinness definition** for surface 2. how many consecutive quiet days before the coach speaks. needs real supply data; placeholder is 3.
2. **reveal-quality threshold** for counting yield. shares a dependency with the matchmaking internals parked at bible §22.6.
3. **duo handling.** a duo shares one shortlist and one reveal stream. an offer needs both taps, per the dual-tap rule, and the constraint being loosened may belong to only one of them. resolution deferred to the duo design pass.
4. **host-side coach.** the symmetric problem exists: a host whose slot is not filling because their own requirements are too narrow. the same elimination analysis applies to the host's tenant requirements. deliberately out of scope here, and it should be specced only after the finder-side coach has real data, because the host side has thinner demand data to reason over.
