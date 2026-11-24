# kasa - the final showdown: decisions for bible v3

**november 2026. input for the bible v3 session.** this doc records the 21-point critique of bible v2.5 and what shalev ratified, amended or rejected. the v3 session applies it. it is not doctrine until it lands in `bible`.

---

## 0. the structural decision

**one bible, two layers.** nothing is deleted. every section, mechanic and screen is tagged:

- **[mvp]** - built and designed now
- **[traffic]** - the ideal future, kept in full, frozen until its trigger. each [traffic] item carries its own numeric trigger, in the style of the §22 ledger

why one document and not two: two documents drift. the design foundation sheet drifted from the flows it governed (working state §4.3.1). one file, two tags, and a derived mvp build brief generated from it at the design-prompt stage.

---

## 1. ratified as proposed

1. **scope.** the bible splits into [mvp] and [traffic] layers (§0 above).
2. **supply pulls the wrong demand.** first 20 hosts come from english-language apartment groups and from hebrew posts that already welcome english speakers. newcomer share of applicants is tracked per host from day one.
3. **the guarantor filter.** the guarantee answer becomes a "worth knowing" line on the card, not a hard filter. the friend explains digital guarantee options on the card, no commission (§16.4, §18.18). the guarantee leaves the coach's "never coached" list. the protected space stays on it.
4. **abroad timing.** the abroad search activates 30 days before the landing date, with an honest parking line before that. the abroad service caps at 3 scout visits. after 10 sales, scouts are paid students, not the founder.
5. **undo.** one card at a time stays. the pass prompt gains "wait, bring it back", and passed cards stay recoverable for 7 days.
6. **act 3 copy.** "i promise everything: the right place, the right people, first try" is removed. replacement direction: "i ask everything so i never waste your evening on the wrong flat." promise precision, never outcome. 100% first try stays as the internal star, never as member-facing copy.
7. **the two-weeks claim.** removed until 50 confirmed matches are measured.
8. **soft pending.** every real person is approved the same day. realtors and spam get one honest line. no indefinite pending.
9. **phone numbers.** the silent block is removed. chat opens at mutual match, not at viewing booked.
10. **north star.** days to fill a room, against the host's last fill. secondary: confirmed matches per week.
11. **typography.** the hebrew companion face is decided in v3, because v0 ships hebrew. candidate: frank ruhl libre. russian replaces french in the tagline anchor stack now.
12. **elo.** [traffic], trigger 500 viewings. [mvp] runs two rules plus human review: two no-shows or one report means the founder reviews the account. sensitive fields are trimmed to the ones that are real dealbreakers (amendment 13).
13. **the leaver.** a new host role: the roommate moving out posts the link and fills in the dealbreaker set. each staying roommate gets a whatsapp link with the habit taps. the household profile comes from the stayers only.
14. **host review gate.** the review is asked on whatsapp. the candidate queue locks only after two unreviewed viewings.
15. **two pitches.** one brand, two pitches. hosts, in hebrew: "תמלאו את החדר בלי 40 הודעות". finders: "the search you can run before you land."
16. **the name.** kept. one question about the "касса" reading goes into the russian-speaking olim interviews.
17. **the fact base.** before v0 ships: 3 neighbourhoods × 10 lines, hebrew and english.

## 2. amended by shalev

**13. background matching - kept, and widened.** army background stays as a matching signal. same university and same hometown are added. reasoning (shalev): it works as a matcher in israel, people find mutual friends through it, and it lets you gauge a roommate through friends' opinions.
implementation guardrails to apply in v3, so it stays inside §13's behavioral-gates rule:

- these are **"why it fits" callbacks, never filters, gates or elo inputs.** "you both did tau engineering" lifts a card's line, it never removes a card.
- **opt-in per field** in act 4, with a why-line.
- **the vouch graph is the mutual-friends layer kasa can actually see**: "noa vouched for both of you" is the strongest version of the friends-opinion idea, and it needs no contact upload.
- hometown is asked as a city name. it is never used to infer origin, religion or ethnicity, and it never reaches a homeowner's tenancy slice (§8.4).

**14. onboarding - long and thorough stays.** the full conversation stays mandatory. the fix for its length is craft: a fun interview the member enjoys. the reveal stays smooth and is not interrupted by questions.
consequences to apply in v3:

- **the per-pass prompt is replaced.** a pass is one tap with no question. the friend asks once after a run of passes that cluster on one constraint (the coach's third surface already does this).
- **preference updates are prompted occasionally**, when a host's hard restriction keeps blocking good matches.
- **kill line:** onboarding completion is measured per act. if fewer than 60% of starters finish, the longest act is cut first.
- the host link's partial intake stays as the one exception (§9.4).

**17. the club - kept, softened.** the scarcity stays because it is tel aviv coded. it must be believable and never insist on itself.
direction for v3:

- invites stay counted and named. more are given on request, with an honest reason when they are not.
- no overclaiming copy. "they'd be lucky" and similar lines are reviewed and toned down.
- the trust promise leads ("every flat is real. every person is real."). the club is the texture, not the pitch.

**21. the paid door - frozen, not deleted.** all door design moves to [traffic], intact. [mvp] ships the free welcome only. the bible states plainly that v1 is a free host tool, a free finder conversation, and one paid human service.

---

## 3. the [mvp] line, as given to the v3 session

**[mvp]:** host onboarding with the leaver and stayers · tier-3 dealbreaker set · host link and link intake · host match screen · full finder onboarding in english and hebrew, with the abroad state, protected space, guarantee answer and background callbacks · same-day approval and the free welcome · invites (softened) · the reveal with undo · the shortlist · listing detail · mutual match and chat · viewing booking and both-sides confirmation · the review sheet · match-confirmed handoff · report and block · whatsapp pings · the two strike rules · the abroad service, sold by hand, no purchase screen.

**[traffic]:** the elo · duos · the homeowner vertical and rails · the paid membership door and its framing · the kasa-remembers discount · the completion package · the flexibility coach · the map view · russian and french builds · the scout report screen · the annual household ping · the room index · speed-flatmating nights · sublets · beersheba.

---

## 4. the session plan

1. **bible v3** (fresh session): apply this doc, tag every section, give each [traffic] item a trigger, update `working state`.
2. **mvp screens and journey** (fresh session): trim `missing_screens_spec` to [mvp] and write the mvp journey map. replaces stages 5 and 6 for now.
3. **design master prompt v2** (fresh session): mvp scope only, a new claude design project, the §4.3 fix batch applied only to mvp screens.
4. **build v0 in claude code.** the host link can start after step 1.
