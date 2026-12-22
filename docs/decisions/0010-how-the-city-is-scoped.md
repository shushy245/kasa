# 0010 - how the city is scoped

- **status:** accepted
- **date:** 2026-12-20 (accepted: 2026-12-23)
- **workplan phase:** 0.4
- **bible sections and screens:** §15 (hard city isolation, beersheba architected from day one), workplan §6 ("a member sees exactly one city")
- **interview question it maps to:** how do you isolate tenants in one database? row-level tenancy, schema per tenant, or database per tenant?

## context

bible §15: a member's whole experience is scoped to exactly one city. city is an onboarding answer, changeable in settings, which re-scopes everything. mvp runs in tel aviv only; beersheba is a [traffic] item (§23.16) but "architected from day one". multi-city expansion is "per-city partitions". so 0.4 proves isolation with a two-city test seed and builds no multi-city features.

this is the classic multi-tenancy question with the city as the tenant. adr 0009 already sets a member id per transaction; the city can ride the same way, or be read from the member's row.

## options

1. **a city column on every city-scoped table** - listing, household, reveal, chat, viewing and the rest each carry `city`, and each policy checks it.
2. **a city column on the root tables only** - member, household and listing carry `city`; everything else reaches it through the row it belongs to (a viewing through its listing).
3. **a schema per city** - `tel_aviv.listing`, `beersheba.listing`: the same tables copied per city, and a request is pointed at its city's schema.

## trade-offs

| question | 1. every table | 2. root tables only | 3. schema per city |
| --- | --- | --- | --- |
| what a policy checks | its own row's city | its own row, or a join to the root | nothing: the other city's tables aren't in reach |
| a table that forgets the rule | leaks that table | leaks that table | can't leak: isolation is structural |
| cost on household-scoped reads (0.4's numbers) | one extra column compare per row | sometimes an extra join | none |
| a member changing city | re-scoped by one value | the same | the same, but their rows may need moving |
| migrations | one per change | one per change | one per change, run once per city |
| data copied across rows | the city on many rows, which must agree | the city in a few places | none |
| reads across cities (founder, analytics) | one query | one query | a query per schema, joined |
| what it builds now that mvp doesn't use | a column on many tables | a column on 3 tables | a second schema machinery |

## scale

tel aviv at full size is thousands of members, one city. two cities double nothing that matters. where each breaks: option 1 and 2 scale to many cities in one database; option 3 grows a schema per city and every migration runs n times. a database per city is the same idea one level further and is out of scope at $0 (goals §9).

## challenges

- a member's city changing while they hold open reveals, chats or viewings in the old city.
- the two-city test only proves isolation if every new table gets the rule; the test must cover each table, not one.
- the founder's own tools read across cities, so they need their own database user (adr 0009's list).

## hardest part

keeping isolation true for every table added in later phases, not just the ones 0.4 builds.

## decision (mine)

option 1, a city column on every city-scoped table (shalev, 23 december 2026: "space is cheap , adding a city_id on everything costs nothing, add it to everything where it fits. it's much harder to retrofit"). on the pool model over bridge and silo: "silo is overkill, bridge is maybe applicable if there's vastly different *kinds* of landmarks altogether between cities (i find it hard to even find an example, but maybe if the mere concept of walkability or proximity to places or public transport is not even comparable between cities, which i think is not the case), so i go with the pool option".

- **my role:** "learned the industry standard, then picked by elimination, owned it fully" (shalev, 23 december 2026)
- **the single criterion that tipped it:** "silo&bridge being overkill for the pool choice, and the fact that space is cheap along with the price of retrofit for where to include the city_id" (shalev, 23 december 2026)
- **the bad consequences i accept:** "all 3. the last one sucks but silo is not worth the hassle" (shalev, 23 december 2026). the three, as claude listed them: every new table in every later phase must add `city_id` and its policy, or it leaks across cities; every copy needs a composite foreign key to its parent so it cannot disagree; all cities share one database, so heavy load in one slows the others.

## what would change my mind (mine)

"if the whole shape and concept of landmarks or the like would differ enough between cities so that one city's entry would look different enough from another's so merit a different table" (shalev, 23 december 2026)

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## after the phase (mine)

- **validation:**
- **at 100x:**
- **hindsight:**

## explain-back

1. **q:**
   **a:**
