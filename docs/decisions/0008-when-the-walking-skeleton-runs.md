# 0008 - when the walking skeleton runs

- **status:** proposed
- **date:** 2026-12-09 (accepted: -)
- **workplan phase:** reorders 0.4, 0.5 and 0.6 (0.3 is in progress and unchanged)
- **bible sections and screens:** none directly; goals §5.3 (the first thin path through every layer)
- **interview question it maps to:** "how do you sequence a greenfield build? when does the system first run end to end?"

## context

the workplan says it is built "walking skeleton first" (§2.1), and gall's law says the same: a complex system that works grows from a simple system that worked. but the skeleton is phase 0.6. before it come observability and flags (0.2), the framework and orm (0.3), the domain model and every data boundary (0.4), and the outbox with crypto-shredding (0.5). so four phases of layers are built before one request crosses all of them, and §2.1's "integration never comes as a surprise" isn't true until 0.6.

the principles challenge of 9 december 2026 raised it with three related points: 0.4 writes row-level security for boundaries whose features arrive in m3 and m4; 0.5's relay is written before 0.6 picks the broker it publishes to; and crypto-shredding is built in 0.5, 3.5 and 4.1. each is easier to settle once a thin path exists.

goals §0 puts practice first, so an order that teaches more per hour can beat the textbook one. that's allowed, but it should be a recorded choice, and it isn't yet.

## options

1. **keep the current order** - 0.4 domain model, 0.5 outbox, 0.6 broker and the skeleton.
2. **skeleton right after 0.3** - a new thin phase sends one request from a throwaway page through the api and postgres to the fake whatsapp adapter and back, as one trace, with direct calls where the outbox and broker will go. 0.4, 0.5 and 0.6 then replace those hops with the real pieces.
3. **skeleton inside 0.4** - 0.4 keeps the domain model but its done-when becomes the thin path, with a publisher port and an in-process fake standing in for the outbox and broker until 0.5 and 0.6.

## trade-offs

- **option 1:** no plan change, and each layer gets a whole phase of focus. integration problems between the outbox, the broker, the python worker and the page surface together at 0.6. 0.5's relay is written against a broker not yet chosen.
- **option 2:** adds one small phase. every later phase changes a path that already runs, so a broken hop shows up immediately. the direct calls are thrown away, about a day of code. the broker adr can be written with the relay's needs in view.
- **option 3:** no new phase, but 0.4 gets heavier, and it's already the widest phase in m0. the publisher port stays as the seam the relay uses later (branch by abstraction), so less is thrown away.

## scale

not a load question. what changes is when the first end-to-end number exists (latency, one trace): at 0.3's end under options 2 and 3, at 0.6's end under option 1.

## challenges

- options 2 and 3: the stand-ins must stay thin, or the skeleton turns into a second implementation of the outbox.
- option 1: the 0.6 drill (kill a consumer mid-batch) is also the first time the whole path runs, so a failure has many possible causes.

## hardest part

deciding how thin "thin" is: which hops are real on day one (http, postgres, tracing) and which are stand-ins (outbox, broker, python worker, whatsapp).

## decision (mine)

_written by me, in my own words. until this is filled, the status stays proposed._

- **my role:**
- **the single criterion that tipped it:**
- **the bad consequences i accept:**

## what would change my mind (mine)

_written by me._

## claude's view (only if i ask, after my decision)

_empty unless i ask._

## after the phase (mine)

- **validation:**
- **at 100x:**
- **hindsight:**

## explain-back

1. **q:**
   **a:**
