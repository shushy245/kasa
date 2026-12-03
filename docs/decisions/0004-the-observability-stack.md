# 0004 - the observability stack

- **status:** accepted
- **date:** 2026-12-03 (accepted: 2026-12-03)
- **workplan phase:** 0.2
- **bible sections and screens:** none directly. goals §5.5 (operations), §9 ($0 setup)
- **interview question it maps to:** how do you observe a system before it has users?

## context

goals §5.5 wants opentelemetry traces from the http request through the broker to the python worker and any llm call, plus dashboards and one slo. every service in kasa will send traces, logs and metrics to an opentelemetry collector; the crossroads is what stores and shows them behind it. it runs in docker compose on a laptop at $0 (goals §9). every later phase's "traced end to end" check (workplan §7) and the m5 drills read from it, so swapping it later means redoing dashboards, alerts and the slo.

## options

1. **separate grafana backends** - collector, tempo (traces), loki (logs), prometheus (metrics) and grafana, one container each.
2. **grafana's all-in-one image** - `grafana/otel-lgtm`: the same five pieces packed into one container for local use.
3. **signoz** - one open-source product (collector, clickhouse storage and its own ui) for traces, logs and metrics.

## trade-offs

| question | 1. separate backends | 2. all-in-one image | 3. signoz |
| --- | --- | --- | --- |
| cost at $0 | free | free | free |
| containers | 5 | 1 | about 4 (collector, clickhouse, zookeeper or keeper, ui) |
| memory, rough (medium confidence) | 1-1.5 gb | 0.7-1 gb | 2-3 gb, clickhouse is the heavy part |
| what you configure and learn | each store's config, retention and how they link (trace to log by trace id) | almost nothing; links come pre-wired | the collector; storage is hidden |
| the drill (break the collector, find where traces stop) | many hops to check | fewer hops, but the hops are inside one box | the hops are inside signoz |
| moving to aws (phase p2) | same pieces exist as managed services and helm charts | dev-only image; prod means option 1 anyway | self-host or signoz cloud |
| interview vocabulary | the most common stack in job ads | same stack, less exposure to how it fits | less common |
| lock-in | low: otel in, swap any store | low: otel in | low: otel in, but dashboards are signoz-only |

## scale

local only until p2. the first load is m5's k6 runs; at that point the first bottleneck in every option is trace volume, and the lever is sampling in the collector, not the store.

## challenges

- logs and traces only link if every log line carries the trace id. that's app work in 0.3, whichever option wins.
- a quiet failure: the collector drops data on a bad config and every app still looks healthy. 0.2's drill is exactly this.

## hardest part

proving the full path works: one span leaves a process, crosses the collector and is findable in grafana by its trace id, with its log line next to it.

## decision (mine)

_shalev's words from chat, 3 december 2026, filled in by claude at his request._

i think i would use grafana all in one. spread too much and it's messy and hard to track and could cause discrepancies, and i never heard of signoz

asked whether to put a separate collector container in front of it: all in one box alone

## what would change my mind (mine)

skipped by shalev, 3 december 2026.

## claude's view (only if i ask, after my decision)

_empty unless i ask. claude writes it only after my decision is in, then we compare._

## explain-back

_after acceptance, claude asks 2-3 drill-down questions an interviewer would ask. my answers go here._

1. **q:** you ran everything in one container. what happens to your traces if that container crashes, and how would you set this up in production?
   **a:** we would have back-ups or it would be recoverable - separating it into 4 different containers wouldn't be the solution anyway
   **gap (claude, 3 december 2026):** right that splitting alone isn't the fix. missing: in the all-in-one image the data lives inside the container unless a volume is mounted, so a crash loses it; and while it's down the apps' exporters retry briefly, then drop spans. production answer: stores keep data on durable object storage (tempo and loki on s3), and the collector runs as its own replicated layer with a retry queue, so one crash loses nothing.
2. **q:** your app has no users yet. what do you look at in grafana to know it's healthy?
   **a:** we would have mock data and tests in dev env, in production i could log in and run manual checks myself
   **gap (claude, 3 december 2026):** manual checks catch problems only when someone looks, and tests prove code, not the running system. the expected answer: synthetic monitoring, a scheduled probe that runs a real flow end to end every minute (kasa's synthetic cast from 0.7 fits), so there is always traffic to trace. watch the red metrics per route (rate, errors, duration) plus health checks, and alert on the slo, so the system tells you before you look.
