# 0005 - how feature flags work

- **status:** accepted
- **date:** 2026-12-03 (accepted: 2026-12-03)
- **workplan phase:** 0.2
- **bible sections and screens:** none directly. goals §5, "product signals": feature flags for rollouts
- **interview question it maps to:** how do you ship a risky change without a risky deploy?

## context

goals §5 asks for feature flags for rollouts. phase 0.2 is done when "a flag flips behaviour without a deploy", and its hand-written piece is the evaluation: given a flag and a request, on or off. later phases lean on it: rolling out matching changes (2.2, 2.3), the llm check (0.10) and kill switches for the m5 drills. where flags live and who evaluates them is hard to change once every service reads them.

## options

1. **our own flags in postgres** - a flags table, an admin endpoint or sql to flip one, and our own evaluation function, cached briefly in each service.
2. **openfeature with flagd** - the cncf standard sdk in each service, backed by flagd, a small open-source flag server reading a json file we edit.
3. **unleash, self-hosted** - an open-source flag product with its own ui and postgres storage, and an sdk per language.

## trade-offs

| question | 1. own, in postgres | 2. openfeature + flagd | 3. unleash |
| --- | --- | --- | --- |
| cost at $0 | free | free | free (open-source edition) |
| new containers | 0 | 1 | 1, plus its database |
| who evaluates "on or off" | our function, the "i write" piece as carded | flagd's rule engine; ours would be a custom provider or rule set | unleash's sdk; ours would be a custom strategy |
| how a flip reaches services | cache expiry (seconds) or a notify | flagd watches its file and pushes to sdks | sdks poll the server (about 15 s default) |
| typescript and python | we write both, or one service owns it | official sdks for both | official sdks for both |
| ui to flip | none, unless built | none; edit a file | yes |
| percentage rollouts, targeting | we build it | built in | built in |
| interview vocabulary | shows the mechanics (hashing a user into a bucket, caching, consistency) | shows the industry standard api | shows a common product |
| lock-in | none; ours | low: openfeature lets the backend swap | medium: strategies and ui are unleash's |

## scale

flag reads sit on every request, so a database round trip per read is the cost to avoid; every option answers it with a local copy in the service. at kasa's scale (scenario, phase 0.7) the number of flags stays in the tens.

## challenges

- a flip is not instant: each service sees it after its cache or poll. a request can see the old value right after a flip.
- the same user must get the same answer on every request in a percentage rollout, so bucketing must be deterministic.
- flags that never get deleted. each one needs an owner and a removal date.

## hardest part

deterministic, sticky bucketing for percentage rollouts, and what happens when the flag store is down: fail to off, or to the last known value.

## decision (mine)

_worded by claude at shalev's request on 3 december 2026 ("just fix it to what you think"), after he agreed with the review of anchor's design in the 0.2 notes._

option 1, own flags in postgres. keep anchor's design: an append-only history table, a code registry where every flag has an owner, one contract test suite shared by the fake and the real client, kill switches kept apart from rollout flags, and a removal checklist. fix its gaps:

1. no cache, as in anchor: every flag check reads the table, so a flip takes effect on the next read. at kasa's size (tens of flags, low traffic) the read is cheap. (changed 3 december 2026 at shalev's request: "the cheapest simplest solution". a cache and postgres notify were weighed and dropped as over-engineering.)
2. when the store is down, a flag serves the registry's default and the error is logged loudly. call sites never pass their own default.
3. the per-request override works only outside production.
4. no per-member, per-city or percentage targeting: one on/off value for everyone. anchor's per-business override is dropped. shalev, 3 december 2026: "none, on/off for everyone, will adjust one day if needed. yagni - no need to solve a problem that does not exist yet".

## what would change my mind (mine)

if flag reads get slow or the cache causes stale bugs, and if flag read issues go silent and hard to define

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## explain-back

_after acceptance, claude asks 2-3 drill-down questions an interviewer would ask. my answers go here._

1. **q:** right after you switch a flag off, how long can a service keep acting as if it's still on, and what decides that window? if an interviewer asked "can that be zero?", what would you say?
   **a:** it persists for as long as the user session is active - it resets after logout or refresh
   **gap:** the window is server side, not tied to the user's session. each service caches flags in its own memory, so the window is that cache's expiry time (seconds), and two services can disagree until both expire. zero needs either a database read on every check (anchor's way, a round trip per read) or a push when a flag changes (postgres notify or redis pub/sub). even then it is near zero, not zero: a request already in flight finishes on the old value.
   **after the decision changed (no cache):** every check reads the table, so a flip takes effect on the next check in every service. the only lag left is a request already in flight, which finishes on the old value. logging users out never mattered: the value was never in the user's session.
2. **q:** every request reads the flags from postgres once. if postgres goes down, what does a kill switch like `DISABLE_WHATSAPP_SENDS` do, and why is that the right behaviour?
   **a:** so if postgres is down, a killswitch probably just replaces the actual flag value at the backend layer at a default false value and skips the postgres read, to avoid crisis when shut-of is urgent
   **gap:** right that it falls back to a default in the backend. two misses. it doesn't skip the read: the read fails, the client logs an error and hands back an empty snapshot, and every flag takes its registry default. and `false` is the wrong default for a kill switch: `DISABLE_WHATSAPP_SENDS = false` means sends keep going, so during an outage, often the very moment you want to pull it, the switch can't be pulled. the expected answer: each flag's registry default is its safe value. for a kill switch over something costly or risky (whatsapp sends cost money), default `true`, so an outage stops the risky path (fail closed). for a new feature, default off.
3. **q (phase-end quiz, 8 december 2026):** in `get_values`, a per-request override beats the stored value. why let a request override a flag at all, and what goes wrong if any request can do it in production?
   **a:** we need it for urgent killswitches in case postgres is down, and it should be well secured because if anyone can trigger it we could have a massive security breach or an uncontrolled denial of certain features, maybe even exposing a wip feature that might expose sensitive data or cause bugs and crashes
   **gap:** the risk half is right. the purpose is wrong: an override (the `ff` cookie) changes one request only, so it can't be a kill switch. it exists for qa, so a tester sees an unreleased feature in their own session without opening it for everyone. the kill switch during a postgres outage is the registry's safe default (q2). that's why point 3 honours overrides only outside production.
