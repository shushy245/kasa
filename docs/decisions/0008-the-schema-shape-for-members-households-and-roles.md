# 0008 - the schema shape for members, households and their roles

- **status:** accepted
- **date:** 2026-12-19 (accepted: 2026-12-19)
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

## deliberation (claude and marcus reid, 19 december 2026)

shalev asked for a `/deliberate` run. this is a record of the debate, not the decision: the decision below stays shalev's.

- **opening (claude):** option 1, no copies of person details, because rls already does an indexed membership lookup on every read, so copies only add tables that each need a policy.
- **marcus, round 1:** option 1 too, but the reason was the weak one. a copy does remove the person join. the real reason is that kasa reveals a person in stages (first name early, full name and contacts at the handoff) and rls works on rows, so a copy freezes one stage for every reader. he dropped option 2 (every membership check becomes a union across tables) and option 3 (no foreign keys into an array, and a concurrent edit rewrites the whole array). he named three traps: a trigger that counts stayers races under read committed (fix: a `slot` column 1-3 with `unique(household_id, slot)`), a policy on the membership table that queries itself recurses, and rls answers "not allowed" with silent empty rows.
- **claude, round 2:** conceded the reason and adopted the slot, one place for the membership check, the reverse index and projections rebuilt from source. pushed back that a `security definer` function reads past rls. asked whether person data should split into tables or use column grants or views.
- **marcus, round 2:** "am i in this household" needs no definer: a policy that shows each caller only their own membership rows, and per-command policies with `with check`, so the leaver's invite or pass is refused on write. the only definer is one zero-parameter `my_household_ids()` for seeing co-members, owned by a `nologin` role with `force row level security` and a pinned `search_path`. person data splits by audience, not by field. column grants can't vary per viewer with one app role, and views skip rls unless `security_invoker`. that gives three audiences fixed by the bible: self only, shown with a reveal, shown at the handoff. every rls test runs as the app role, never the owner. nothing durable gets a foreign key to a membership row, so the leaver's row can be deleted at match-confirmed.
- **claude, round 3:** facts. the api currently connects as the table owner (slice 1 fixes this). only the poster can invite (§9.1), so a household with no poster is stuck. held one point: membership writes through definer sql functions would move business rules out of tested typescript. countered with narrow insert and delete policies that encode each allowed change.
- **marcus, round 3:** conceded. the counter leaks in three places he gave fixes for: a write blocked by rls changes zero rows with no error (check the row count), "an unused stayer link" needs `unique(joined_via_link_id)`, and match-confirmed's writes about other people must be gated on a match-confirmed row inserted first in the same transaction.
- **where it landed:** option 1, a membership table with a `slot` column. person data in tables per audience, each with its own policy, and no copies in this phase. policies say who may do what to whom, and typescript says when and why. one zero-parameter definer for the roster.
- **open for shalev (a product question, not settled here):** who becomes the poster when the leaver who posted leaves at match-confirmed. the bible is silent.

## decision (mine)

option 1, the membership table (shalev, 19 december 2026: "1 makes sense then, all downsides considered. roles and ownership hold enough weight to be managed on its own table, and it would prevent foreign data from being stored and maintained, such as person data on household table").

- **my role:** "i didn't fully own this decision but i made the final call. i delegated responisiblity to the deliberation because i felt lost" (shalev, 19 december 2026)
- **the single criterion that tipped it:** "roles and ownership hold enough weight to be managed on its own table" (shalev, 19 december 2026)
- **the bad consequences i accept:** "it's an extra table which always feels avoidable, we would prefer to find a way to avoid joins since they are expensive and take long at the most crucial time for the user. we would also need to design it in a way that leaves little empty fields as the data is pretty arelational. i might go for the anchor approach of a kind of discriminatory union type where each entry holds and enum 'role' and a json, formatted according to it, enforced at the backend layer rather than the db itself" (shalev, 19 december 2026)
  - agreed refinement (claude's wording, shalev: "go ahead"): what the database enforces stays a real column (the role, the seat, the leaver's refusal); only role-specific details no rule reads go in the json, validated by zod in the backend. the join's real cost is measured in 0.4's numbers.

## what would change my mind (mine)

"if the join it requires takes a visibly long time in the frontend and there's no way to avoid it" (shalev, 19 december 2026)

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## after the phase (mine)

- **validation:**
- **at 100x:**
- **hindsight:**

## explain-back

1. **q:**
   **a:**
