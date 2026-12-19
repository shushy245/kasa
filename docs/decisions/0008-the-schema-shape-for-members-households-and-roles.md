# 0008 - the schema shape for members, households and their roles

- **status:** proposed
- **date:** 2026-12-19 (accepted: -)
- **workplan phase:** 0.4
- **bible sections and screens:** §6.1 (roles), §9.1 (the poster, stayers, the leaver), §10.1 (the household), §20 (member, household, listing, link applicant); qa-003, qa-011, qa-012
- **interview question it maps to:** walk me through your data model. how do you model one person holding several roles? how do you enforce a role's permissions in the database, not only in the api?

## context

every later phase reads these tables, and every rls policy in 0.4 joins through them, so their shape is expensive to change. what the shape must hold (bible and canvas fix pass):

- one account can search as a finder and belong to a household at once (qa-003).
- a household has up to 3 stayers, one poster (a stayer or the leaver), and the leaver until match-confirmed, when the leaver leaves (§10.1).
- the leaver sees the tray and can't decide it; their invite-in or went-another-way is refused by the database (qa-011).
- any stayer's pass resolves a card for the whole household (§9.1, qa-012).
- a link applicant is not a member (§9.4), so it is its own table in every option below.
- in typescript a household role is a discriminated union (phase notes, case [I]); each option maps to it differently.

## options

1. **a membership table** - `member`, `household`, and `household_member(member_id, household_id, role, is_poster)` with `role` an enum (stayer | leaver). finding needs no row: any member can find.
2. **a table per role** - `member`, `household`, then `household_stayer` and `household_leaver` as separate tables, each with only its own columns.
3. **columns on the household** - `household.leaver_id` (nullable) and `household.stayer_ids` (an array), as §20 words it.

## trade-offs

| question | 1. membership table | 2. table per role | 3. columns on the household |
| --- | --- | --- | --- |
| one account finding and hosting (qa-003) | a member row plus a membership row | a member row plus a role row | a member row plus an id in an array |
| the 3-stayer cap | a trigger or a check counting rows | a trigger counting rows | an array length check |
| the leaver refused at the database (qa-011) | a policy reading `role` | a policy asking which table the caller is in | a policy comparing the caller to `leaver_id` |
| the leaver leaving at match-confirmed | delete one row, or end it with a date | delete one row | set a column to null |
| foreign keys and joins for rls | normal joins, one index on `(member_id, household_id)` | normal joins, one per table | no foreign key into an array; `= any(array)` in every policy |
| role-only fields later (the leaver's move-out date) | nullable columns for one role, or a side table | columns on the role's own table | more columns on household |
| the typescript union | from `role` in one row | from which table the row came from | built by hand from two columns |
| adding a role later (§23.22 admin-created, pending joins) | a new enum value | a new table | a new column |

## scale

kasa at full size in tel aviv means thousands of households, not millions, so every option fits in memory. what matters is the cost of rls on household-scoped reads (0.4's numbers): every policy asks "is the caller in this household, and as what?". options 1 and 2 answer it with an indexed lookup. option 3 answers it with an array scan inside every policy, which the query planner can index only with a gin index.

## challenges

- **the lookup inside the policy:** a policy that runs a subquery per row can turn a household read into one lookup per row. the query plans will show it.
- **history:** if a membership row is deleted at match-confirmed, "who was the leaver" is gone unless an event records it (0.5).
- **two writers:** two stayers passing at once, or the poster inviting while a stayer passes, must leave one resolution (phase notes, case [E]).

## hardest part

writing the leaver's refusal so it holds for every write path, not only the one the api uses today.

## decision (mine)

_written by me, in my own words. until this is filled, the status stays proposed._

- **my role:**
- **the single criterion that tipped it:**
- **the bad consequences i accept:**

## what would change my mind (mine)

_written by me._

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## after the phase (mine)

- **validation:**
- **at 100x:**
- **hindsight:**

## explain-back

1. **q:**
   **a:**
