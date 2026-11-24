# kasa - the final showdown: the full critique

**november 2026. the reasoning behind `claude/showdown_decisions`.** the decisions doc says what was decided; this doc says why, with the evidence. read both. where they differ, the decisions doc wins, because it carries shalev's amendments (§13, §14, §17, §21 were amended, see the decisions doc §2).

**the verdict.** the thinking is sharp, but the bible is written for a company that doesn't exist yet: a funded, venture-scale, four-language marketplace. the reality is one part-time founder, zero supply, and a goal that is mostly a technical proof of concept and a cv piece. most problems below come from that gap.

---

## tier 1 - would kill it

**1. the spec is far bigger than the goal.** 59 screens, an elo, duos, rails, a homeowner vertical, four languages, a scout service, an annual ping. the research doc's own conclusion was "ship in weeks." a spec this size gets designed forever.
fix: one bible, [mvp] and [traffic] layers. no design work on [traffic] items until mvp hits its kill lines.

**2. the supply engine pulls the wrong demand.** the host link rides hosts' hebrew facebook posts, so applicants are hebrew readers, exactly who the beachhead isn't. supply would be built for locals while the brand, the copy and the only paid product target newcomers.
fix: first 20 hosts from english-language apartment groups (secret tel aviv and similar) and hebrew posts that already welcome english speakers. track newcomer share of applicants per host from day one.

**3. the guarantor filter wipes out the beachhead's inventory.** most landlords want guarantors from everyone on the lease. a newcomer answering "i don't have one" sees flats where it isn't a problem, which is close to nothing. §8.8 forbids coaching it. the core user gets the emptiest product.
fix: a "worth knowing" line on the card, not a hard filter. the friend explains digital guarantees (wecheck, arvuyot yashir) on the card, no commission, which §16.4 already allows. remove the guarantee from "never coached."

**4. the abroad service has a timing hole.** rooms go up 2-4 weeks before move-in. the research says newcomers usually spend 2-3 months in temporary housing first. an early abroad signup sees an empty reveal for weeks, and by the time rooms exist many have landed and no longer need a scout. the scout is the founder, at ₪690, with no visit cap.
fix: activate 30 days before landing, with an honest parking line before ("rooms here go up 2-4 weeks out. i start on the 3rd."). cap at 3 scout visits. after 10 sales, paid student scouts.

**5. curation built for abundance, launched into scarcity.** one card, no going back, cap of four, mutual consent, neighbourhood gates. hinge-style limits work with too much supply. with 10 flats in a neighbourhood they slow things down and add risk. precedent: coffee meets bagel launched at one match a day, moved men to 21 a day in 2016 because men preferred browsing more profiles (techcrunch, july 2016), and the app now offers unlimited rewinds to undo passes (app store listing). kasa has a swipe gesture and no undo, so one thumb slip can lose one of a member's three real options.
fix: keep one card at a time. add "wait, bring it back" and a 7-day passed list.

## tier 2 - the bible contradicts itself

**6. act 3 breaks "the friend never lies."** "i promise everything: the right place, the right people, first try." kasa can't promise that; the host and finder decide.
fix: "i ask everything so i never waste your evening on the wrong flat." promise precision, not outcome.

**7. "most members are home within two weeks"** is invented at launch. fix: no time claim until 50 confirmed matches are measured.

**8. soft pending with no rejection is rejection by silence.** §11.3 says nobody deduces rejection from silence; §5.4.4 says any queue over a day defeats the product. a realtor pending forever breaks both, a real person stuck by mistake breaks them worse.
fix: approve every real person same day; realtors and spam get one honest line. raya's limbo works because raya is optional. housing isn't.

**9. silent phone-number blocking is the system lying.** the member types a number and it vanishes. the bible also says off-platform leakage costs "data, never revenue" because match-confirmed is free. the block costs trust and protects nothing.
fix: drop it. open chat at mutual match so the host can do the 5-minute call israelis do before letting a stranger in.

**10. the north star is rigged.** measured from the door, it hides onboarding. in the first session it's near zero by design. it doesn't match the 8-week plan's metrics.
fix: days to fill a room vs the host's last fill. supply is the constraint and this is the host's real pain. secondary: confirmed matches per week.

**11. hebrew typography is parked "until the hebrew build," but v0 is the hebrew build.** v0 ships hebrew onboarding. most tel aviv olim speak russian, and fraunces has neither hebrew nor cyrillic. the tagline stack carries french, which §14 ranks behind russian.
fix: decide the hebrew face now (candidate: frank ruhl libre, free, a serif that sits well next to fraunces). russian replaces french in the anchor stack now.

**12. the elo is built for volume kasa won't have.** a member does about five viewings; a hidden score on five data points is noise, and it can cut someone off from housing. israel's amendment 13 (in force 14 aug 2025) lists location and traffic data and assessment of personality types among highly sensitive data, and lets courts award exemplary damages up to ₪10,000 per violation without proof of harm. the invisible compatibility vector, anchors and allergy fields sit near that line.
fix: mvp runs two rules plus human review (two no-shows or one report, the founder looks). elo waits for 500 viewings. collect only sensitive fields that are real dealbreakers.

**13. army unit as a matching signal.** the critique: 8200 and mamram are class and background proxies in israel, a pr and §13 risk. **amended by shalev: kept, and widened to university and hometown.** guardrails in the decisions doc §2.

## tier 3 - friction for real users

**14. 24 mandatory beats before one real flat.** the critique proposed a 10-tap intake. **amended by shalev: the long, thorough conversation stays; the fix is making it a fun interview; the reveal stays uninterrupted.** consequences in the decisions doc §2.

**15. the real host is usually the roommate leaving.** in tel aviv the one posting and sifting is often the one moving out, who needs a replacement to get off the joint lease. the bible onboards the household as people, but the leaver's habits are irrelevant.
fix: a leaver role that posts the link and fills the dealbreaker set; staying roommates each get a whatsapp link with the habit taps; the household profile comes from stayers only.

**16. the host review gate blocks the scarce side.** holding back a host's next candidate until they review pushes them back to facebook.
fix: ask on whatsapp; lock only after two unreviewed viewings.

## tier 4 - brand and positioning

**17. "members-only" was a costume:** free door, same-day approval, no rejection, host-link applicants without membership. raya works because rejection is real and the people are the product, and the bible quotes the clubhouse lesson itself. to a newcomer with no network, "members-only" reads as "not for you." **amended by shalev: the scarcity stays because it is tel aviv coded, softened, believable, never insisting on itself.** direction in the decisions doc §2.

**18. one voice for two audiences.** hosts are hebrew locals, finders are newcomers. an english, chill, "t'inquiète pas" voice reads as an anglo app to hebrew hosts. uber and airbnb run separate driver and host messaging for this reason.
fix: one brand, two pitches. hosts in hebrew: "תמלאו את החדר בלי 40 הודעות". finders: "the search you can run before you land."

**19. the name.** to russian speakers "kasa" reads as "касса", the cash register, and they are most of the beachhead. medium confidence it's a mild, almost cute association, not damage.
fix: keep it; one question about it in the russian-speaking olim interviews.

**20. act 2 depends on a fact base that doesn't exist.**
fix: before v0 ships, 3 neighbourhoods × 10 lines, hebrew and english.

## tier 5 - money honesty

**21. much design goes into a door that's free.** the only revenue is the abroad service; the door, its framing stack, the package clause and the kasa-remembers discount serve a paywall that won't switch on for a long time. **amended by shalev: frozen, not deleted.**

---

## the mvp shape that came out of it

- **product:** host link sorting applicants, the full finder conversation, one card at a time with undo, chat at mutual match
- **who:** the leaver and the stayers on the host side; newcomers on the finder side, with hosts recruited where newcomers already look
- **trust:** phone and address verification, mandatory video, two strike rules and human review
- **money:** the abroad service only, activating 30 days before landing, 3 visits, pre-sold by hand
- **brand:** trust promise leads, softened club texture, one brand with two pitches, hebrew type decided now, russian in the tagline stack
- **north star:** days to fill a room

## sources

- coffee meets bagel, 21 matches a day for men: https://techcrunch.com/2016/07/19/coffee-meets-bagel-overhauls-dating-app-with-ladies-choice
- coffee meets bagel, unlimited rewinds: https://apps.apple.com/za/app/id630119301
- amendment 13, in force and exemplary damages: https://www.loc.gov/item/global-legal-monitor/2025-11-17/israel-amendment-to-privacy-protection-law-goes-into-effect/
- amendment 13, highly sensitive data types: https://www.workplaceprivacyreport.com/2025/01/articles/international-2/israels-gdpr-like-legislation-set-to-take-effect-in-2025/
- all market figures: `claude/market_research`
