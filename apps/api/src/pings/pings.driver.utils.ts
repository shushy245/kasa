import { SpanKind } from '@opentelemetry/api';
import type { ReadableSpan } from '@opentelemetry/sdk-trace';

// pure helpers behind the pings driver: reading one request's trace out of the recorded spans.

// the attribute each stand-in's span carries, naming the phase that replaces it.
export const replacedByAttribute = 'kasa.stand_in.replaced_by';

export type SpanSummary = { name: string; replacedBy: unknown };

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

// the spans under the request's server span, as name and replaced-by pairs. a span that started its own trace,
// or lost its parent, is missing from the list, which is exactly what the trace test is there to catch.
export const summarizeRequestTrace = (spans: ReadableSpan[]): SpanSummary[] => {
    const servers = spans.filter(isServerSpan);
    if (servers.length !== 1)
        throw new Error(`summarizeRequestTrace: expected one server span, found ${servers.length}`);
    const [server] = servers;
    if (server === undefined) return [];

    return spans
        .filter((span) => traceId(span) === traceId(server))
        .filter((span) => isDescendantOf({ span, ancestor: server, spans }))
        .map((span) => ({ name: span.name, replacedBy: span.attributes[replacedByAttribute] }));
};
