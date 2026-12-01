# Senior Full Stack Design Rounds in Israel - Study Guide

Dec 1, 2026 · @Shalev

In most Israeli senior full stack loops, the design round starts with two engineers drilling into one of your past projects, and often ends with a "design X" question in the same hour. People pass it by owning two or three decisions in depth, not by knowing every box on the diagram.

Sections 1-2 explain the round and how it is scored. Section 3 is a script for presenting one decision. Sections 4-5 cover the backend ideas behind the follow-up questions. Sections 6-7 cover side projects and what to read. Every factual claim links to its source; the full list is at the end.

## 1. How Israeli full stack loops are structured

The usual 2025-2026 shape: recruiter screen, team lead call, coding (live or take-home), a project deep dive, a design question, then manager and HR. The project often comes up two or three times across these stages.

### The typical stages

1. **Recruiter screen, 20-30 minutes.** Background, salary range, motivation ([Nisha, Jun 2025](https://www.nisha.co.il/%D7%90%D7%99%D7%9A-%D7%A0%D7%A8%D7%90%D7%94-%D7%A8%D7%90%D7%99%D7%95%D7%9F-%D7%A2%D7%91%D7%95%D7%93%D7%94-%D7%9E%D7%AA%D7%9B%D7%A0%D7%AA/)).
2. **Team lead call.** A first pass over your projects and experience ([JFrog review](https://www.glassdoor.co.in/Interview/JFrog-Interview-E553835-RVW87179156.htm)). Some leads ask you right away to describe a design you were responsible for and then question it ([Vesttoo review](https://www.glassdoor.com.au/Interview/Vesttoo-Interview-E7122694-RVW77533789.htm)).
3. **Coding.** Either a live session or a take-home of a few days. A take-home is usually followed by a session where you present and defend it - 1.5 hours at Bylith, and at Cyberbit mainly to check you wrote it yourself ([Bylith](https://www.glassdoor.sg/Interview/Bylith-Interview-Questions-E8619970.htm), [Cyberbit](https://www.glassdoor.ca/Interview/Cyberbit-Senior-FullStack-Web-Developer-Interview-Questions-EI_IE1423206.0,8_KO9,39.htm)).
4. **Project deep dive.** Wix calls it "Project Drilling": two developers, you explain the decisions and architecture of a project you worked on and defend them ([Wix, May 2026](https://www.glassdoor.co.in/Interview/Wix-Interview-E391615-RVW93474036.htm)).
5. **System design, about 60 minutes.** At Wix the team lead and group manager opened with a second project discussion, then gave a design question ([same review](https://www.glassdoor.co.in/Interview/Wix-Interview-E391615-RVW93474036.htm)). Variants: requirements added step by step ([Capitolis](https://www.glassdoor.com.au/Interview/Capitolis-Senior-Software-Engineer-Interview-Questions-EI_IE2534620.0,9_KO10,34.htm)), or class-level design with OOP and an API instead of boxes ([Houzz](https://www.glassdoor.com/Interview/Houzz-Interview-E716331-RVW99531272.htm), [Plus500](https://www.glassdoor.ca/Interview/Plus500-Interview-Questions-E1952798.htm)).
6. **VP or manager, then HR.** Fit, scope and offer.

The same project is reused across rounds. A June 2026 Plus500 candidate presented one project at three different stages ([Plus500](https://www.glassdoor.ca/Interview/Plus500-Interview-Questions-E1952798.htm)). So one well-prepared project carries a large share of the loop.

### Design questions asked at Israeli companies (Glassdoor, newest first)

| Company | When | Question |
| --- | --- | --- |
| [Plus500](https://www.glassdoor.ca/Interview/Plus500-Interview-Questions-E1952798.htm) (Haifa) | Jun 2026 | Flight booking system; ad server that counts impressions and clicks |
| [Wix](https://www.glassdoor.co.in/Interview/Wix-Interview-E391615-RVW93474036.htm) | May 2026 | Blog comments service - scale, storage, caching |
| [monday.com](https://www.glassdoor.ca/Interview/monday-com-Interview-E725019-RVW99802779.htm) | Posted Mar 2026 (also Jan 2026) | Notification system for their product |
| [HoneyBook](https://www.glassdoor.co.uk/Interview/HoneyBook-Interview-E982645-RVW103816905.htm) | Mar 2026 | Feature that shows a stock price graph |
| [Wix](https://www.glassdoor.co.in/Interview/Wix-Interview-E391615-RVW102738727.htm) | Posted Jan 2026 | Google Sheets API design |
| [Planck](https://www.glassdoor.co.uk/Interview/Planck-Interview-E4848729-RVW100003747.htm) | Sep 2025 | To-do system: architecture, DB, API types, user flow |
| [Houzz](https://www.glassdoor.com/Interview/Houzz-Interview-E716331-RVW99531272.htm) | Aug 2025 | 90 minutes with the Director of Development on scalability, databases, trade-offs |
| [Aidoc](https://www.glassdoor.ca/Interview/Aidoc-Interview-E4135023-RVW96390364.htm) | 2025 | Search box autocomplete |
| [Capitolis](https://www.glassdoor.com.au/Interview/Capitolis-Senior-Software-Engineer-Interview-Questions-EI_IE2534620.0,9_KO10,34.htm) | Feb 2025 | Abstract financial system, requirements added each step |
| [env zero](https://www.glassdoor.com/Interview/env-zero-Interview-E6548345-RVW93271046.htm) | Oct 2024 | URL shortener |
| [Wix](https://www.glassdoor.co.in/Interview/Wix-Interview-E391615-RVW93474036.htm) | Aug 2024 | Rate control for a mailing service |
| [JFrog](https://www.glassdoor.co.in/Interview/JFrog-Interview-E553835-RVW87179156.htm) | 2024 | Architecture of a Slack copy |

### Which questions come up most

No source ranks question frequency for Israel, and this sample is about a dozen reviews, so read it as direction, not a ranking. Nisha, an Israeli recruiting firm, lists these as the 10 most common: URL shortener, rate limiter, chat, photo sharing, news feed, video streaming, ride sharing, file storage and sync, search engine, distributed cache ([Nisha, Mar 2026](https://www.nisha.co.il/system-design-interview/)).

For full stack roles, the sample leans toward product features over infrastructure. Four themes repeat:

- **Async fan-out:** notifications, mailing with rate control, counting ad clicks. These test queues, retries and idempotency.
- **Collaborative or live data:** Google Sheets, Slack, a live stock graph. These test real-time updates (WebSockets) and conflicts between users.
- **Read-heavy content:** comments, URL shortener, autocomplete. These test caching and data modeling.
- **Transactions:** flight booking, financial systems. These test consistency and double-booking.

From your list, everything except shopping cart appeared in this sample. Booking and financial flows, the closest cousins of a cart, did appear.

## 2. What interviewers evaluate

Two things get scored: whether you really made the decisions you describe, and whether your reasoning holds when they push. Senior differs from mid-level in depth, initiative and thinking about failure - not in drawing more boxes.

### In the project deep dive

Ashby, a hiring-software company, published the rubric it uses for this round ([Ashby, Jul 2025](https://www.ashbyhq.com/resources/engineer-past-projects-deep-dive)). It scores:

- **Ownership and depth:** you led the decisions and can explain them in technical detail.
- **Communication:** you choose what context the listener needs, instead of dumping everything.
- **Reasoning:** trade-offs, testing and reliability behind each choice.
- **Specific recall:** details like data model fields, milestone timelines and how customers reacted.
- **Product sense and impact:** you understood the users and saw a real outcome.

Ashby is less interested in mostly-CRUD work, projects driven by coordination or process, and migrations with no business reason behind them ([same page](https://www.ashbyhq.com/resources/engineer-past-projects-deep-dive)).

Ownership is where many candidates lose points. An interviewer cannot work out your part from "we". One useful method is to label your role in each component as built, designed, specified, integrated or inherited, and to rehearse against two questions: "Why?" and "Who did that?" ([Mohammadi, Level Up Coding](https://levelup.gitconnected.com/the-interviewer-cant-find-you-in-your-own-project-10e60440df55)).

### In the design question

Nisha describes a fixed format: about 5-7 minutes of clarifying questions, 15-20 on a high-level design, 10-15 on a deep dive into one component, and 5-10 on bottlenecks such as 10x traffic ([Nisha, Mar 2026](https://www.nisha.co.il/system-design-interview/)). For 5-8 years of experience, it expects high- and low-level design, deep trade-off analysis and handling of bottlenecks, and says basic mistakes disqualify. The mistakes it lists include naming a technology without saying why, ignoring failure scenarios, and staying at boxes and arrows when asked for detail.

### Senior vs mid-level signals

| Dimension | Mid-level | Senior |
| --- | --- | --- |
| Breadth | Nothing is assumed. Add an API gateway and you may be asked what it does ([Hello Interview](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level)) | Basics are assumed, unless your explanations reveal a gap |
| Depth | Knowing core concepts at a textbook level is enough | Goes deep in about two areas from hands-on experience, e.g. why a specific partition key |
| Initiative | Leads requirements, API, schema, high-level design; interviewer drives the rest | Spots early what makes this system hard, prioritizes, names limits of their own design and alternatives |
| Scope | A bounded component or product flow ([PracHub rubric](https://prachub.com/resources/system-design-interview-rubric-by-level-mid-level-vs-senior-vs-staff)) | A complete production service |
| Numbers and failure | Correct design is enough | Gives numbers, failure modes and an opinion about what to build first ([DataCamp](https://www.datacamp.com/blog/system-design-interview-questions)) |

In practice, the senior signal in a deep dive is volunteering the weak spot of your own design before the interviewer finds it, with what you would do about it.

## 3. How to present an architecture decision you own

Use one fixed order for every decision story, so the interviewer can follow and you never ramble. Plan on a 5-7 minute walkthrough, then questions ([PracHub](https://prachub.com/questions/3615)). The order below combines the architecture decision record (ADR), a short format engineers use to write down one decision with its context and consequences ([Nygard via Fowler](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html)), with the prompts deep-dive interviewers use ([Ashby](https://www.ashbyhq.com/resources/engineer-past-projects-deep-dive), [PracHub](https://prachub.com/interview-questions/deep-dive-a-recent-project-2)).

1. **Opening line (30 seconds).** Start with the bottom line: what the project was, what you owned, the result ([Towards Data Science](https://towardsdatascience.com/how-to-present-your-project-in-a-software-engineer-job-interview-d4d3fc184308)).
2. **Problem.** What was broken or missing, who felt it, why now. Put one number on it.
3. **Constraints.** Load and data size, latency or correctness needs, team size, deadline, the stack you were stuck with. Say which constraints were fixed and which you could change.
4. **Your role.** One sentence of ownership map: what you designed or built, what you inherited, who owned the parts around yours.
5. **Options.** Two or three real alternatives, including the simplest one. One strength and one weakness each.
6. **Decision and criterion.** What you chose and the single criterion that tipped it.
7. **Trade-off.** What you gave up on purpose. List the bad consequences too, not only the good ones - this is a core rule of the ADR format ([arc42](https://docs.arc42.org/section-9/)).
8. **Validation.** How you knew it worked: a before/after metric, tests, a load test, a rollout, an incident it survived or didn't.
9. **At 100x.** Which part breaks first, at roughly what number, and what you would change. Add one thing you would do differently in hindsight.

Copy this skeleton for each decision you prepare:

```markdown
## Decision: <short name>
Opening: I'll talk about <project>. I owned <part>. Result: <number>.
Problem: <what hurt, who, why now, one number>
Constraints: <load, data size, latency/correctness, team, deadline, fixed stack>
My role: designed <x>, built <y>, inherited <z>, <name/team> owned <w>
Options: A <+/->, B <+/->, C (simplest) <+/->
Decision: <choice>, because <one criterion>
Trade-off: gave up <x>; bad consequence: <y>; mitigation: <z>
Validation: <metric before/after, tests, load test, incident>
At 100x: breaks at <component> around <number>; I'd change <x>
Hindsight: <one thing>
```

An invented example of the shape, so you can hear how it sounds (not a claim about any real system):

> Opening: I moved invoice emails off the request path; I designed and built it; p95 checkout latency fell from 1.8s to 300ms. Problem: the email provider was slow, so checkout waited on it. Constraints: about 20k invoices a day, a double email is embarrassing but not fatal, two engineers, Postgres already in place. Options: send inline (simple, slow), fire-and-forget (fast, can lose emails), queue plus worker (fast, more moving parts). Decision: queue plus worker, because losing an invoice email was the one outcome finance would not accept. Trade-off: the email arrives seconds later, and duplicates are possible, so I added an idempotency key per invoice. Validation: latency dashboard before and after, a test that kills the worker mid-send. At 100x: the provider's rate limit hits first, so I'd add a rate limiter in front of it and spread sends over time.

## 4. Core backend concepts

Almost every drill-down in these rounds lands on one question: what happens when something fails halfway? The ten ideas below are the standard answers. They fit together: queues make work async, async means retries, retries mean duplicates, and duplicates mean idempotency.

&#91;embedded content: async workflow · outbox, queue, workers, retries, DLQ, cache\]

Each arrow is a hop that can fail; each box names the safety net for it. The sections below explain each piece.

### Message queue and pub/sub (the "message bus")

- **What:** a broker that holds messages between a producer and consumers. In a **queue**, each message goes to one consumer. In **pub/sub** (publish/subscribe, or topics), every subscriber gets every message ([Azure](https://learn.microsoft.com/azure/architecture/patterns/competing-consumers)). Examples: SQS, RabbitMQ, Kafka.
- **Why they care:** it decouples services and absorbs traffic spikes - the queue acts as a buffer so a slow service is not overwhelmed. This is called load leveling ([Azure](https://learn.microsoft.com/azure/architecture/patterns/queue-based-load-leveling)).
- **Expect:** "What happens to messages while the consumer is down?" and "Queue or topic here, and why?"

### Delivery guarantees

- **What:** most queues promise **at-least-once** delivery: each message arrives, but sometimes more than once and not always in order. SQS standard queues work this way ([AWS SQS](https://aws.amazon.com/sqs/features/)). Exactly-once is limited to special cases, such as SQS FIFO queues ([SQS FAQ](https://aws.amazon.com/ru/sqs/faqs/)).
- **Why they care:** if duplicates are normal, your consumer must be safe to run twice. That leads straight to idempotency.
- **Expect:** "Can this message be processed twice? What happens if it is?"

### Idempotency

- **What:** an operation is idempotent if doing it twice has the same effect as doing it once. An **idempotency key** is a unique value the client sends with a request. The server saves the result of the first request with that key and returns the same result for any retry ([Stripe docs](https://docs.stripe.com/api/idempotent_requests)). On the consumer side, the usual version is storing processed message IDs under a unique constraint.
- **Why they care:** in billing, a duplicate is a double charge. Stripe built its API around this so a request that fails on a network error can be retried and the customer is charged only once ([Stripe blog](https://stripe.com/blog/idempotency)).
- **Expect:** "Where do you store the key, for how long, and what if two retries arrive at the same time?"

### Retries, backoff and jitter

- **What:** retry only errors that can heal (timeouts, 503s), never ones that can't (a 400). **Exponential backoff** waits longer after each failure. **Jitter** adds a random amount to each wait so clients don't retry in sync. Always cap the number of attempts ([AWS Well-Architected](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.md)).
- **Why they care:** retries without backoff and jitter create synchronized traffic spikes that keep a struggling service down ([same page](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_limit_retries.md)). AWS calls retries "selfish": each one spends server time to raise the client's own chance of success ([AWS Builders' Library](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter)). And a retry is only safe if the operation is idempotent.
- **Expect:** "Which errors do you retry? How many times? What if every layer retries?"

### Dead-letter queue (DLQ)

- **What:** a separate queue where a message goes after it fails a set number of times (in SQS, `maxReceiveCount`). From there you inspect it, fix the bug and move it back, which SQS calls redrive ([AWS SQS docs](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.md)).
- **Why they care:** one bad message (a "poison message") should not retry forever or block others. AWS advises setting the max receive count high enough to allow real retries ([AWS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues)).
- **Expect:** "Who gets alerted when the DLQ fills, and how do you replay it safely?"

### Transactional outbox

- **What:** the **dual-write problem** is saving to your database and publishing an event as two separate steps - if the service crashes between them, data and events disagree ([AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)). The outbox fixes it: write the event into an outbox table in the same database transaction as the data change. A separate relay process reads the table and publishes. Messages are sent if and only if the transaction commits ([microservices.io](https://microservices.io/patterns/data/transactional-outbox)).
- **Why they care:** it is the standard answer to "what if you crash after saving but before publishing?" The relay can publish the same event twice, so consumers still need idempotency ([DZone](https://dzone.com/articles/data-consistency-in-distributed-systems-transactio)).
- **Expect:** "How does the relay know what it already sent? What about event order?"

### Caching and invalidation (and Redis)

- **What:** **Redis** is an in-memory key-value store, most often used as a shared cache, and also for counters, locks and rate limits. **Cache-aside** (lazy loading) is the most common pattern: check the cache, on a miss read the database and fill the cache ([AWS](https://aws.amazon.com/caching/best-practices/)). **Write-through** updates the cache on every write. A **TTL** (time to live) makes a key expire. **Invalidation** means removing a cached value after its source changes: update the database first, then delete the key ([AWS Builder Center, Sep 2026](https://builder.aws.com/content/3Jph0DOagOg9O6WtcYHXbGRANIh/backend-engineering-interview-concepts-for-production-part-4caching-and-cache-invalidation-on-aws)).
- **Why they care:** caching trades correctness for speed, and they want to see you know the price.
  - **Stale data:** even when both steps succeed, a slow reader can write the old value back after the delete. Version checks or skipping the cache for critical reads fix this; a short TTL alone does not ([same article](https://builder.aws.com/content/3Jph0DOagOg9O6WtcYHXbGRANIh/backend-engineering-interview-concepts-for-production-part-4caching-and-cache-invalidation-on-aws)).
  - **Stampede:** many requests miss the same expired hot key and all hit the database. Fixes: request coalescing (one fetches, others wait), a short lock, TTL jitter, or serving the stale value while one worker refreshes.
  - **Cache down:** an external cache becomes a dependency. If it fails and every request falls back to the database, the database can collapse. Options: load shedding, capping calls to the database, serving stale data. Also cache "not found" answers briefly, called negative caching ([AWS Builders' Library](https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies)).
- **Expect:** "What exactly is the key? What's the TTL and why? What if the data changes? What if Redis dies?"

### Rate limiting

- **What:** capping how many requests a client can make per time window. The common algorithm is the **token bucket**: a bucket holds up to N tokens and refills at a steady rate; each request takes a token; an empty bucket means reject, usually with HTTP 429. It allows short bursts. Stripe runs its main request limiter this way ([Stripe](https://stripe.com/blog/rate-limiters)), with the counters kept in Redis ([Stripe gist](https://gist.github.com/ptarjan/e38f45f2dfe601419ca3af937fff574d)).
- **Why they care:** it protects your service from abuse and spikes, and protects you from breaking a third party's limits on outbound calls. Stripe's rule of thumb: use it when clients can slow down without changing the outcome of their requests ([Stripe](https://stripe.com/blog/rate-limiters)).
- **Expect:** "Per user or per IP? Where does the counter live when you run 10 servers?"

### Consistency

- **What:** **strong consistency** means every read sees the latest write. **Eventual consistency** means copies catch up over time, so a read may briefly return an old value. **Read-your-writes** is the middle ground: a user always sees their own updates, others may lag ([Hello Interview](https://www.hellointerview.com/learn/system-design/core-concepts/cap-theorem/quick-reference)).
- **Why they care:** you choose per piece of data. A balance or a seat booking needs strong; a like counter or feed can be eventual. Saying which and why is a senior signal.
- **Expect:** "A user edits their profile, refreshes and sees the old one. Why, and how do you fix it?"

### Scaling workers

- **What:** **competing consumers** means several workers read from the same queue, and each message goes to only one of them. You add workers as the backlog grows ([Azure](https://learn.microsoft.com/azure/architecture/patterns/competing-consumers)).
- **Why they care:** two catches. Order breaks once several workers compete, so ordered work needs a key that routes related messages to one worker ([Azure](https://learn.microsoft.com/azure/architecture/patterns/sequential-convoy)). And more workers can overload the database behind them, so scale-out needs a limit ([Azure](https://learn.microsoft.com/azure/architecture/patterns/queue-based-load-leveling)).
- **Expect:** "Traffic goes 10x tomorrow. What do you scale, and what breaks next?"

## 5. The 25 most common drill-down questions

These are the questions that follow "walk me through your project" or a first design sketch, ordered basic to hard. They come from the review patterns in section 1, the rubrics in section 2, and the follow-ups each concept in section 4 triggers. The right column lists what a strong answer touches, not the answer itself. Questions 1-8 are basic, 9-17 intermediate, 18-25 hard.

| # | Question | A strong answer covers |
| --- | --- | --- |
| 1 | Walk me through the architecture. | Main components and data flow in two minutes; where your part sits; one diagram |
| 2 | What exactly did you build, and what did others own? | Built, designed, inherited, per component; credit to others without blurring your part |
| 3 | Why this database? | Access patterns, consistency needs, team knowledge; what the alternative would have cost |
| 4 | Why is this step async? | User-facing latency, isolating failures, what the user sees while waiting, the cost of delayed results |
| 5 | Why a queue and not a direct HTTP call? | Decoupling, absorbing spikes, built-in retries; cost: more infrastructure, harder debugging |
| 6 | What happens if the worker is down for an hour? | Messages wait; retention limit; how long the backlog takes to drain; who gets alerted |
| 7 | What do you cache, under what key, with what TTL? | A concrete key; TTL tied to how stale the data may be; expected hit rate |
| 8 | How do you know it's healthy in production? | Queue depth, age of oldest message, error rate, p95 latency; which alert wakes someone |
| 9 | Can a message be processed twice? What then? | At-least-once delivery; idempotency key or unique constraint; external side effects like email are harder |
| 10 | Which failures do you retry, and how? | Transient vs permanent errors; exponential backoff with jitter; attempt cap; retries at only one layer |
| 11 | Where do failed messages end up? | DLQ and its threshold; alert; inspect, fix, redrive; replay must be idempotent |
| 12 | You save to the DB, then publish. The service crashes in between. | The dual-write problem; outbox table in the same transaction; relay; duplicates handled downstream |
| 13 | The data changed. How does the cache find out? | Update DB, then delete key; TTL as a safety net; the stale-refill race; events when several services write |
| 14 | Redis goes down. What happens? | Fallback floods the DB; load shedding, serving stale, capping DB calls; is Redis the source of truth for anything (locks, counters)? |
| 15 | How do you rate-limit across 10 servers? | Shared counter in Redis; token bucket; what the key is (user, API key, IP); 429 with retry hint; fail open or closed |
| 16 | Does order matter here? How do you keep it? | Whether it really matters; partition or group key; the throughput cost; versions so order matters less |
| 17 | A user saves and then sees old data. Why? | Replica lag or cache; read-your-writes by reading that user's data from the primary or a versioned cache |
| 18 | Traffic goes 10x. What breaks first? | Rough numbers (requests/sec, rows, message rate); the first bottleneck, e.g. DB connections or a provider's limit; scaling workers with a cap |
| 19 | Two retries with the same idempotency key arrive at once. | Insert the key first under a unique constraint; the loser gets "in progress" or a conflict; store result with the key |
| 20 | One hot key keeps expiring and the DB spikes. | Cache stampede; request coalescing, short lock, TTL jitter, serve stale while one worker refreshes |
| 21 | Is exactly-once processing possible? | Honest answer: rarely as delivery; "effectively once" = at-least-once plus idempotency |
| 22 | A three-step workflow (charge, provision, email) fails at step 2. | State saved per step; retry per step; undo steps (compensation) when retry can't fix it, known as a saga ([AWS](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)) |
| 23 | Messages arrive faster than you process them. | Scale on backlog or message age; protect the DB behind workers; priority queues; batching; find the slow step |
| 24 | How would you change this live, without downtime? | Backfill, dual-write or dual-read period, feature flag, a rollback plan |
| 25 | What would you change at 100x, and what would you do differently today? | One specific bottleneck with a number; an honest regret; what you'd keep |

## 6. Common mistakes when presenting side projects

A side project gets the same drilling as work: "why this?" and "what if it fails?" Most of these mistakes come down to having no real decisions, or no proof behind them.

1. **A clone with no decisions of your own.** Screeners read app clones as a followed tutorial. Asked "did you design this part yourself?", most candidates can't answer ([Bellog](https://bellog.vercel.app/en/posts/resume-side-project-mistakes)).
2. **Stopping at "v1 works".** Tutorial-style projects skip hard decisions and never test failure or scale ([Chitransh, Dec 2025](https://dev.to/amanchitransh/stop-building-side-projects-like-tutorials-33fo)). With no failure story, there is nothing to drill.
3. **Not knowing your own code.** Interviewers say plainly they don't mind AI writing code, but you must explain it; not being able to explain decisions on AI output is a red flag ([LeadDev](https://leaddev.com/ai/why-expect-candidates-ai-hiring-process)). A mismatch between your explanation and your code is one of the clearest signs of outside help ([Karat, Mar 2026](https://karat.com/detect-ai-use-technical-interviews/)).
4. **Inflating scale or ownership.** Overstated ownership invites follow-ups that undermine the rest of your story ([Mohammadi](https://levelup.gitconnected.com/the-interviewer-cant-find-you-in-your-own-project-10e60440df55)). Invented user counts fall the same way. Real numbers from a load test hold up better than imagined traffic.
5. **Mostly CRUD.** Projects without interesting abstractions, data modeling or technology choices score low in deep-dive rubrics ([Ashby](https://www.ashbyhq.com/resources/engineer-past-projects-deep-dive)).
6. **Treating its existence as the story.** Listing a project isn't enough. The interesting part is where you got stuck and how you got unstuck ([Dev Leader](https://weekly.devleader.ca/p/side-projects-and-soft-skills-in)).
7. **Can't show it working.** Projects that were never deployed read as half-finished ([Bellog](https://bellog.vercel.app/en/posts/resume-side-project-mistakes)), and the core features should work in case you're asked to demo ([Taro](https://www.jointaro.com/question/LOzM8EPMvXbU7AsRSHt5/would-an-unfinished-projects-be-worthy-to-present-in-interviews/)).
8. **No written trade-offs.** A README that records each choice with its benefit, risk and mitigation is worth more than screenshots ([Chitransh](https://dev.to/amanchitransh/stop-building-side-projects-like-tutorials-33fo)). It also becomes your interview notes.
9. **Never breaking it on purpose.** Simulated database downtime, heavy concurrent load and slow dependencies give you real failure stories, plus the logs and metrics to show what broke ([Chitransh](https://dev.to/amanchitransh/stop-building-side-projects-like-tutorials-33fo)).

## 7. Reading list

Eight sources, ordered from most interview-shaped to deepest.

| Source | Why read it |
| --- | --- |
| [Hello Interview](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level) - levels blog, delivery framework, core concepts | The clearest public description of what changes between mid-level and senior, with free worked problems |
| [Alex Xu, *System Design Interview* Vol. 1](https://www.nisha.co.il/system-design-interview/) | Worked answers for the questions Israeli loops use (URL shortener, rate limiter, notifications, chat); Nisha recommends it |
| [AWS Builder Center: Backend Engineering Interview Concepts for Production (2026)](https://builder.aws.com/content/3Jph0DOagOg9O6WtcYHXbGRANIh/backend-engineering-interview-concepts-for-production-part-4caching-and-cache-invalidation-on-aws) | A current series on idempotency, caching and retries, written as interview concepts with concrete failure stories |
| [Amazon Builders' Library](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) - retries and jitter, [caching challenges](https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies) | Amazon principal engineers on what went wrong in production; good material for "what if X fails" answers |
| [Stripe on idempotency](https://stripe.com/blog/idempotency) and [rate limiters](https://stripe.com/blog/rate-limiters) | Short, fintech-grade explanations of the two ideas billing interviewers push hardest |
| [microservices.io patterns](https://microservices.io/patterns/data/transactional-outbox) - outbox, log tailing | The standard reference for the outbox and related messaging patterns, each with its drawbacks |
| [Azure Architecture Center patterns](https://learn.microsoft.com/azure/architecture/patterns/competing-consumers) - competing consumers, load leveling, sequential convoy | Plain pages on scaling workers, and on why order breaks when you do |
| [*Designing Data-Intensive Applications*, 2nd ed.](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html) (Kleppmann and Riccomini, 2026) | The deep "why" behind consistency, replication, transactions and streams; the source most other guides lean on |

## Sources

Israeli market

- [Nisha - System Design Interview guide (Mar 2026)](https://www.nisha.co.il/system-design-interview/)
- [Nisha - How a developer interview looks in 2025 (Jun 2025)](https://www.nisha.co.il/%D7%90%D7%99%D7%9A-%D7%A0%D7%A8%D7%90%D7%94-%D7%A8%D7%90%D7%99%D7%95%D7%9F-%D7%A2%D7%91%D7%95%D7%93%D7%94-%D7%9E%D7%AA%D7%9B%D7%A0%D7%AA/)
- Glassdoor reviews: [Wix backend (May 2026)](https://www.glassdoor.co.in/Interview/Wix-Interview-E391615-RVW93474036.htm), [Wix full stack](https://www.glassdoor.co.in/Interview/Wix-Interview-E391615-RVW102738727.htm), [monday.com](https://www.glassdoor.ca/Interview/monday-com-Interview-E725019-RVW99802779.htm), [monday.com (Jan 2026)](https://www.glassdoor.com/Interview/monday-com-Interview-E725019-RVW103267302.htm), [Plus500](https://www.glassdoor.ca/Interview/Plus500-Interview-Questions-E1952798.htm), [HoneyBook](https://www.glassdoor.co.uk/Interview/HoneyBook-Interview-E982645-RVW103816905.htm), [Houzz](https://www.glassdoor.com/Interview/Houzz-Interview-E716331-RVW99531272.htm), [Planck](https://www.glassdoor.co.uk/Interview/Planck-Interview-E4848729-RVW100003747.htm), [Aidoc](https://www.glassdoor.ca/Interview/Aidoc-Interview-E4135023-RVW96390364.htm), [Capitolis](https://www.glassdoor.com.au/Interview/Capitolis-Senior-Software-Engineer-Interview-Questions-EI_IE2534620.0,9_KO10,34.htm), [env zero](https://www.glassdoor.com/Interview/env-zero-Interview-E6548345-RVW93271046.htm), [JFrog](https://www.glassdoor.co.in/Interview/JFrog-Interview-E553835-RVW87179156.htm), [Vesttoo](https://www.glassdoor.com.au/Interview/Vesttoo-Interview-E7122694-RVW77533789.htm), [Bylith](https://www.glassdoor.sg/Interview/Bylith-Interview-Questions-E8619970.htm), [Cyberbit](https://www.glassdoor.ca/Interview/Cyberbit-Senior-FullStack-Web-Developer-Interview-Questions-EI_IE1423206.0,8_KO9,39.htm)

Evaluation and presentation

- [Hello Interview - What is expected at each level](https://www.hellointerview.com/blog/the-system-design-interview-what-is-expected-at-each-level)
- [Ashby - Engineer Past Projects Deep Dive (Jul 2025)](https://www.ashbyhq.com/resources/engineer-past-projects-deep-dive)
- [Mehdi Mohammadi - The Interviewer Can't Find You in Your Own Project](https://levelup.gitconnected.com/the-interviewer-cant-find-you-in-your-own-project-10e60440df55)
- [PracHub - Rubric by level](https://prachub.com/resources/system-design-interview-rubric-by-level-mid-level-vs-senior-vs-staff), [project deep dive prompts](https://prachub.com/questions/3615), [Datadog deep dive](https://prachub.com/interview-questions/deep-dive-a-recent-project-2)
- [DataCamp - System design interview questions](https://www.datacamp.com/blog/system-design-interview-questions)
- [Martin Fowler - Architecture Decision Record (Mar 2026)](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html), [arc42 - Architecture decisions](https://docs.arc42.org/section-9/)
- [Towards Data Science - How to present your project](https://towardsdatascience.com/how-to-present-your-project-in-a-software-engineer-job-interview-d4d3fc184308)

Backend concepts

- [AWS Builders' Library - Timeouts, retries and backoff with jitter](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter), [Caching challenges and strategies](https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies)
- [AWS Well-Architected - retries](https://docs.aws.amazon.com/wellarchitected/latest/framework/rel05-bp03.md), [limit retries](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_mitigate_interaction_failure_limit_retries.md)
- [AWS Builder Center - Caching and cache invalidation (Sep 2026)](https://builder.aws.com/content/3Jph0DOagOg9O6WtcYHXbGRANIh/backend-engineering-interview-concepts-for-production-part-4caching-and-cache-invalidation-on-aws), [AWS caching best practices](https://aws.amazon.com/caching/best-practices/)
- [AWS SQS features](https://aws.amazon.com/sqs/features/), [SQS FAQ](https://aws.amazon.com/ru/sqs/faqs/), [SQS dead-letter queues](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.md)
- [AWS - Transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html), [microservices.io - Transactional outbox](https://microservices.io/patterns/data/transactional-outbox), [DZone - Transactional outbox](https://dzone.com/articles/data-consistency-in-distributed-systems-transactio)
- [Stripe - Idempotent requests](https://docs.stripe.com/api/idempotent_requests), [Designing robust APIs with idempotency](https://stripe.com/blog/idempotency), [Scaling your API with rate limiters](https://stripe.com/blog/rate-limiters), [rate limiter code](https://gist.github.com/ptarjan/e38f45f2dfe601419ca3af937fff574d)
- [Azure - Competing consumers](https://learn.microsoft.com/azure/architecture/patterns/competing-consumers), [Queue-based load leveling](https://learn.microsoft.com/azure/architecture/patterns/queue-based-load-leveling), [Sequential convoy](https://learn.microsoft.com/azure/architecture/patterns/sequential-convoy)
- [Hello Interview - CAP and consistency quick reference](https://www.hellointerview.com/learn/system-design/core-concepts/cap-theorem/quick-reference)
- [Kleppmann - DDIA 2nd edition (2026)](https://martin.kleppmann.com/2026/03/24/designing-data-intensive-applications-2e.html)

Side projects

- [Bellog - Side project resume mistakes](https://bellog.vercel.app/en/posts/resume-side-project-mistakes), [Chitransh - Stop building side projects like tutorials (Dec 2025)](https://dev.to/amanchitransh/stop-building-side-projects-like-tutorials-33fo), [Dev Leader - Side projects in interviews](https://weekly.devleader.ca/p/side-projects-and-soft-skills-in), [Taro - Unfinished projects](https://www.jointaro.com/question/LOzM8EPMvXbU7AsRSHt5/would-an-unfinished-projects-be-worthy-to-present-in-interviews/)
- [LeadDev - Why I expect candidates to use AI](https://leaddev.com/ai/why-expect-candidates-ai-hiring-process), [Karat - Detecting AI use (Mar 2026)](https://karat.com/detect-ai-use-technical-interviews/)
