# kasa as a technical exercise - project brief

This brief covers why the project exists, the engineering goals and the working rules. What kasa is and how it behaves lives in the bible, not here.

## 0. Precedence

1. **The bible is the source of truth** for what kasa is and how it behaves. Align everything to it.
2. **This is a technical exercise first and second, a passion project third, a business venture fourth.** When the bible leaves a choice open (what to build first, how deep to go, which [mvp] features to put first), most tiebreakers go to technical practice.
3. **A technology earns its place through a real need in a bible-defined feature.** No shoehorning. If a target technology has no honest home in kasa, say so, and either propose where it would be honest or drop it. A technology the product doesn't force is decoration, and an interview drill-down will expose it.
4. **[traffic] items stay frozen** unless an ADR I sign pulls one forward for learning reasons.
5. **Major contradictions get raised, not settled.** When the bible and a technical goal seriously conflict, stop and tell me during architecture work.

## 1. Who I am and why this project exists

- Full stack engineer, about 5.5 years in total (IDF + Convrt + Anchor). Core stack: TypeScript, React, Node.js. Strong TDD discipline. Domain background in B2B contracts and billing.
- Gaps this project closes: caching and Redis, message bus operations and agent architecture, and an architecture I own end to end.
- Goal: sharpen design and architecture skills, collect decision stories I own, and add current technologies to my CV.
- Target role: full stack with production AI ("AI full stack / AI product engineer").

## 2. Constraints

- This is my main focus. Time is not the bottleneck.
- AI writes the code. I make every design decision and review everything. I must be able to explain every choice and debug every component.
- Budget: $0. Everything runs locally for free. Real cloud only at the end, on the AWS Free plan.
- **No real users for now, maybe later.** Code as if there are real users and real load, without over-engineering. Scale numbers come from load tests and failure drills.
- I want to seriously improve my Python. I'm not fluent and have no professional Python experience. The Python part must be substantial, tested with pytest, typed (mypy or pyright, Pydantic), and held to the same TDD standard as the TypeScript code.
- I want a little GIS. Kasa has real geo needs in the bible: derived walking times to anchors, nearest shelter, transit and supermarket distances, neighbourhood assignment.

## 3. What the market asks for

This is my count of 16 live Israeli full stack postings (Nov 2026). It's an input for prioritising, not a checklist.

| skill                                                    | postings                      |
| -------------------------------------------------------- | ----------------------------- |
| Postgres/SQL depth (schema, indexes, query tuning)       | 9                             |
| LLM features in the product (agents, RAG, evals)         | 9 (required in 6)             |
| AWS                                                      | 7                             |
| Queues / event-driven (Kafka, RabbitMQ, pub/sub)         | 6                             |
| AI coding tools named (Claude Code, Cursor, MCP, skills) | 6                             |
| Docker/Kubernetes                                        | 6, almost always nice-to-have |
| Redis                                                    | 5                             |
| Python backend                                           | 5, plus 3 more in my tracker  |
| Temporal                                                 | 2                             |

Design rounds in 2026 set a higher bar. LLM and AI infrastructure questions now show up in general engineering loops, and cost and operations are graded explicitly. Project deep dives probe trade-offs, scale, challenges and the hardest part.

## 4. Architecture direction (decided)

- **Modular monolith with hexagonal boundaries.** Split out only the workers that have a real reason to be separate. "Why not microservices" is a decision story.
- **Two backend languages, each with an honest reason:**
  - TypeScript / Node (NestJS) for the core API and domain logic. React + TypeScript frontend, mobile web first (bible §17).
  - Python (FastAPI) owns the geo/GIS processing and any AI work. These are the areas where Python's ecosystem is the real reason to use it.

## 5. Technical targets

Each one has to find an honest home in kasa (rule 0.3). Claude Code reports which ones do and which don't.

1. **Postgres, in depth.** Schema design, indexes justified with EXPLAIN ANALYZE, one zero-downtime migration, transactions and isolation levels, the outbox pattern. PostGIS for geo. pgvector only if RAG earns a place. "Why one database" is a decision story.
2. **Redis (or Valkey).** Cache-aside with invalidation, stampede protection, a token-bucket rate limiter, idempotency keys. Use it where kasa has a real hot path or a real abuse surface. This is a gap I'm closing, so I build and run it hands-on.
3. **A message broker: Kafka or RabbitMQ, chosen from kasa's requirements in an ADR.** Not pre-decided. Either way, I want to own: keys and ordering, consumer groups or competing consumers, rebalancing, retries, a dead-letter queue, replays, idempotent consumers. This is a gap I'm closing (message bus operations in general), so I build and run it hands-on. Data point: queues appear in 6 of 16 postings.
4. **LLM features, only where they do real work.** The bible's limit stands: an LLM may classify what a member typed, and it never writes a fact in the friend's voice (§4.1, §21). One honest use is already in the bible: the free-text allergy check (§7.3). Claude Code decides where else an LLM, an agent, RAG or an MCP server has real meaning and necessity. Whatever ships gets: structured outputs validated by schema (Pydantic / Zod), an eval set that runs in CI, per-request tracing of tokens, latency and cost, model output treated as untrusted input, a human approval step before any agent action that changes data, and a swappable provider.
5. **Operations.** OpenTelemetry traces from the HTTP request through the broker to the worker and any LLM call. Dashboards, one SLO, k6 load tests. Failure drills: kill a consumer mid-batch, force LLM timeouts, fill the DLQ, fail WhatsApp webhooks. These become my incident stories.
6. **Authorization and data isolation.** Kasa has real roles (finder, poster, leaver, stayer, founder/admin) and real boundaries (household, city scope, sealed reviews). Use Postgres row-level security where it protects a real boundary, across HTTP, the broker and any AI tool execution. Don't invent B2B tenancy.
7. **AI-native workflow visible in the repo.** CLAUDE.md, hooks, skills, the eval harness and the decision-record folder. My existing TDD-enforcement setup is a differentiator, so make it visible.
8. **WhatsApp, a real integration.** The bible already gives WhatsApp a large share of the MVP: pings, the host link, stayer links, the host review, check-ins, opt-in (§17, §22.10). Use the Cloud API, real webhooks and templates. How the number is set up is Claude Code's call. The number lives in `.env`, never in a prompt or a doc. Outbound template messages cost money per message, so the $0 rule needs a cap.
9. **i18n, per bible §14.** Hebrew and English native at launch, full RTL with mirroring, Frank Ruhl Libre for Hebrew (§4.3), copy written per language (never string-translated), no machine translation of user content. Russian and French are designed for later.

### RAG, if it earns a place

If it does, build it as a real pipeline and own every step: ingestion (parsing, chunking, metadata, re-ingestion on change, async through the broker), embeddings (model, dimensions, cost, versioning so I can re-embed without downtime), retrieval (pgvector HNSW, hybrid with Postgres full-text, metadata and scope filters, a PostGIS filter where it fits), re-ranking and context building (top-k, token budget, citations to the source chunk), evaluation (golden set, recall@k, MRR, faithfulness, LLM-as-judge, in CI), operations (Redis caching, latency and cost per query, honest handling of stale or missing data) and security (scope isolation inside retrieval, retrieved text treated as untrusted).

### GIS scope (small and real)

- PostGIS: geometry vs geography, GiST indexes, nearest-neighbour and within-radius / within-polygon queries, with EXPLAIN plans that prove the index works.
- Python geo stack: Shapely, GeoPandas, pyproj, for ingestion and processing (for example, the municipal shelter map).
- Routing: the bible requires real walking routes, door to door (§9.2). The engine is a crossroads.
- Spatial bucketing (geohash or H3) where it has a job: caching or partition keys.
- GeoJSON at the API boundary.
- Map UI (MapLibre with free tiles) only if an ADR pulls the map (§23.8) forward. The bible's MVP has no map.

### Security basics

About a third of my tracked targets are cyber companies. I can't fake the domain, but I can show security thinking: OIDC/OAuth sign-in, short-lived tokens, sessions done right, secrets management, input validation at every boundary, dependency and secret scanning in CI, an OWASP Top 10 pass on the API, and LLM security wherever an LLM exists (prompt injection, least-privilege tools, approval before consequential actions, output validation).

### Product signals

- The bible is the PRD.
- Product analytics events on the key flows.
- Feature flags for rollouts.
- The KPI is the bible's north star: days to fill a room against the host's last fill (§1). Onboarding completion per act is the second measure (§7).

### After the core targets

- **Temporal** for one multi-step flow with retries, compensation and a human step. The bible has timed multi-step flows. Next to the broker, it gives an "orchestration vs choreography" story.
- **AWS + Terraform** as the last phase. My CV currently shows only Google Cloud.

### Skip

Kubernetes, microservices by default, MongoDB, GraphQL, heavy LLM frameworks, fine-tuning.

## 6. How the decisions become mine - the decision log

- **An ADR before code for every crossroads.** A crossroads is a choice that is expensive to reverse, or one an interviewer would drill into. Small calls go in commit messages.
- **Who writes what.** Claude drafts the context, 2-3 options, trade-offs, scale, challenges and the hardest part. I write the decision and "what would change my mind" in my own words. Until I do, the ADR stays `proposed`.
- **No code for a crossroads until its ADR is `accepted`.** A hook enforces this.
- **Explain-back.** After I accept an ADR, Claude asks me 2-3 drill-down questions an interviewer would ask. My answers go into the ADR.
- One screen max per ADR. A one-line index with the status of each.
- Break each component once and debug it myself, without AI.
- Keep the numbers: requests per second, p95 latency, cache hit rate, cost per AI request, spatial query times with and without the index.
- Map components to classic interview questions: caching, rate limiter, message bus semantics, workflows, agent design, proximity search, data modeling at scale, authorization and isolation.

## 7. Visibility: Medium articles (later)

Write 1-2 Medium articles from real decisions in the project, as part of my "Keep It \_\_\_" series (4-6 minute reads). Each one doubles as interview prep.

## 8. Filter: check kasa against it

Kasa should force all of these. Report which ones are forced, which are weak, and why.

1. Slow background work (an honest reason for a broker and workers).
2. A hot read path (an honest reason for Redis).
3. Several roles and real data boundaries.
4. An external integration whose webhooks can fail.
5. State that must stay correct (money, contracts, bookings, stock).
6. An LLM doing real work on the app's own data.
7. Real geographic data and queries (an honest reason for PostGIS and the Python geo stack).

## 9. Money: $0 setup

- Local: everything in Docker Compose (Postgres + PostGIS, the broker, Redis/Valkey, Temporal later, the Grafana/OpenTelemetry stack).
- AWS APIs locally: AWS Emulator (GA since Nov 11, 2026, free, no account). It doesn't simulate throttling or outages. LocalStack's free Community edition ended in March 2026, so skip it.
- Real deploy: a new AWS account on the Free plan near the end. Keep everything in Terraform and rebuild when needed.
- LLM: Gemini free tier plus Ollama locally. Free-tier prompts may be used for training, so use fake data.
- WhatsApp: per-message cost on outbound templates, capped.
