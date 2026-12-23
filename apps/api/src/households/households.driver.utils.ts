import type { ReadableSpan } from '@opentelemetry/sdk-trace';
import { SpanKind, SpanStatusCode } from '@opentelemetry/api';

import { replacedByAttribute } from '../tracing/stand-in.utils.js';

// pure helpers behind the households driver: reading one request's trace out of the recorded spans.

export type SpanSummary = { name: string; replacedBy: unknown; householdId: unknown; failed: boolean };

const isServerSpan = (span: ReadableSpan): boolean => span.kind === SpanKind.SERVER;

const spanId = (span: ReadableSpan): string => span.spanContext().spanId;

const traceId = (span: ReadableSpan): string => span.spanContext().traceId;

const parentId = (span: ReadableSpan): string | undefined => {
    const { parentSpanContext } = span;

    return parentSpanContext === undefined ? undefined : parentSpanContext.spanId;
};

// walks up the parent links inside the recorded spans; a link to a span that wasn't recorded ends the walk.
const isDescendantOf = ({
    span,
    ancestor,
    spans,
}: {
    span: ReadableSpan;
    ancestor: ReadableSpan;
    spans: ReadableSpan[];
}): boolean => {
    const parent = spans.find((candidate) => spanId(candidate) === parentId(span));
    if (parent === undefined) return false;
    if (spanId(parent) === spanId(ancestor)) return true;

    return isDescendantOf({ span: parent, ancestor, spans });
};

const summarize = ({ name, attributes, status }: ReadableSpan): SpanSummary => ({
    name,
    replacedBy: attributes[replacedByAttribute],
    householdId: attributes['kasa.household_id'],
    failed: status.code === SpanStatusCode.ERROR,
});

const traceUnder = ({ server, spans }: { server: ReadableSpan; spans: ReadableSpan[] }): SpanSummary[] =>
    spans
        .filter((span) => traceId(span) === traceId(server))
        .filter((span) => isDescendantOf({ span, ancestor: server, spans }))
        .map(summarize);

// one list per request: the spans under that request's server span. a span that started its own trace, or lost
// its parent, is in no list, which is exactly what the trace tests are there to catch.
export const summarizeRequestTraces = (spans: ReadableSpan[]): SpanSummary[][] =>
    spans.filter(isServerSpan).map((server) => traceUnder({ server, spans }));

export const summarizeRequestTrace = (spans: ReadableSpan[]): SpanSummary[] => {
    const traces = summarizeRequestTraces(spans);
    const [only] = traces;
    if (traces.length !== 1 || only === undefined)
        throw new Error(`summarizeRequestTrace: expected one request trace, found ${traces.length}`);

    return only;
};

// every span of every name the request made, recorded or not: the "nothing happened" assertions read this.
export const spanNames = (spans: ReadableSpan[]): string[] => spans.map((span) => span.name);

export const isInsertSpanName = (name: string): boolean => name.startsWith('pg.query:INSERT');
