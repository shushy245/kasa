# 0009 - how a request carries who you are into postgres

- **status:** accepted
- **date:** 2026-12-20 (accepted: 2026-12-20)
- **workplan phase:** 0.4
- **bible sections and screens:** §6 boundaries (workplan §6 register), §12.1 sealed reviews, §13 reports
- **interview question it maps to:** how do you do multi-tenant isolation in postgres? how does row-level security know who the user is behind a connection pool?

## context

every boundary in 0.4 is a row-level security rule that asks "who is asking?". the app sends a login token in a header, and the api checks it and knows "member 7". postgres sees only the api's connection, one database user shared by every person, and connections are reused across requests from a pool. so the identity has to reach postgres with each request, and must never stay behind on a reused connection.

three more things ride on this choice:
- today the api connects as the user that owns the tables, which skips every rule. any option needs separate database users: an owner that can't log in, a migrator, and the api's own user.
- 0.5's outbox writes the event in the same transaction as the entity, so the transaction that carries the identity is also the one the outbox joins.
- 0.5's relay and 0.6's python worker read across members, so they need their own database users, bounded without skipping rls.

primer (19 december 2026, in chat): a policy is a rule on a table that postgres checks on every row. `using` limits what you can read, `with check` what you can write. it fails silently when the connection's user owns the table or has `bypassrls`, and when an identity set for the whole connection leaks to the next request.

## options

1. **a transaction-local setting** - the api checks the token, opens a transaction per request and runs `set local app.member_id = ...` first; policies read it with `current_setting`. postgres trusts the api.
2. **the token itself, checked by postgres** - the api passes the raw signed token into the transaction; a postgres function checks its signature and policies read the member id from it. postgres trusts only the signature.
3. **a database user per member** - each member gets a postgres role, and the api runs `set local role member_7`; policies read `current_user`.

## trade-offs

| question | 1. setting | 2. token in postgres | 3. user per member |
| --- | --- | --- | --- |
| what postgres must trust | the api's code | the token's signing key | the api's code (it picks the role) |
| a bug in the api that sets the wrong id | reads as the wrong member | blocked: a forged id has no valid signature | reads as the wrong member |
| extra moving parts | none | signature checking in sql, the key inside postgres | a role created and dropped per member |
| leaking across pooled connections | none if `set local`, total if plain `set` | the same | the same |
| the python worker | sets its own id the same way | needs a signed token to act | needs a role |
| cost per request | one extra statement | a signature check per transaction | one extra statement |
| where it's seen | common in hand-built postgres apps | supabase's model | rare: roles are heavy objects |

## scale

kasa at full size in tel aviv is thousands of members and low request rates, so the extra statement is noise. what scales badly is option 3: postgres keeps roles in a shared catalogue, and tens of thousands of them slow role lookups and grants. the real cost to measure in 0.4 is the policies themselves, not how the id arrives.

## challenges

- a route that queries outside the request transaction runs with no identity. it must fail closed, returning nothing or an error, never everything.
- a test suite connected as the owner passes while every rule is skipped. every rls test must run as the api's user.
- `set local` outside a transaction does nothing, with only a warning.

## hardest part

making it impossible, not just unlikely, for code to reach the database without an identity, while the outbox in 0.5 joins the same transaction.

## decision (mine)

option 1, a transaction-local setting (shalev, 20 december 2026: "1 seems right"; why: "the backend layer is more suited for deciphering tokens than the db layer, and that would be an extra layer to make the token travel through unnecessarily").

- **my role:** "broke it down, thought about the queries, worked my way via elimination from the naive solution" (shalev, 20 december 2026)
- **the single criterion that tipped it:** "the backend layer is more suited for deciphering tokens than the db layer" (shalev, 20 december 2026)
- **the bad consequences i accept:** "things could be unsecure between the api and db layer, but it's also risky to cross the street and we cannot always be paranoid" (shalev, 20 december 2026)

## what would change my mind (mine)

"a real api bug" (shalev, 20 december 2026, picked from options claude offered: a real api bug that once set the wrong member id and leaked rows)

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## after the phase (mine)

- **validation:**
- **at 100x:**
- **hindsight:**

## explain-back

1. **q:**
   **a:**
