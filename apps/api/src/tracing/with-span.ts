import { z } from 'zod';
import type { Attributes } from '@opentelemetry/api';
import { context, propagation, ROOT_CONTEXT, SpanStatusCode, trace } from '@opentelemetry/api';

// the api's own spans, beside the ones http, express and pg instrumentation make.
const tracer = trace.getTracer('kasa-api');

const describeError = (error: unknown): string => (error instanceof Error ? error.message : String(error));

// runs `work` inside a new span made current, so spans started inside it nest under it. a throw marks the span as
// an error before it propagates, so the failing hop is the red one in the trace.
export const withSpan = async <T>({
    name,
    attributes,
    work,
}: {
    name: string;
    attributes: Attributes;
    work: () => Promise<T>;
}): Promise<T> =>
    tracer.startActiveSpan(name, { attributes }, async (span) => {
        try {
            return await work();
        } catch (error) {
            span.recordException(error instanceof Error ? error : describeError(error));
            span.setStatus({ code: SpanStatusCode.ERROR, message: describeError(error) });
            throw error;
        } finally {
            span.end();
        }
    });

const carrierSchema = z.object({ traceparent: z.string() });

// the current trace as a w3c traceparent header value, to carry inside an event.
export const currentTraceparent = (): string => {
    const carrier: Record<string, string> = {};
    propagation.inject(context.active(), carrier);
    const parsed = carrierSchema.safeParse(carrier);
    if (!parsed.success)
        throw new Error('currentTraceparent: no active trace to carry — is the telemetry sdk preloaded?');

    const { traceparent } = parsed.data;

    return traceparent;
};

// runs `work` in the trace a traceparent names and in nothing else: whatever context the caller had is dropped,
// which is what a consumer in another process starts from.
export const runInTraceOf = async <T>({
    traceparent,
    work,
}: {
    traceparent: string;
    work: () => Promise<T>;
}): Promise<T> => context.with(propagation.extract(ROOT_CONTEXT, { traceparent }), work);

// runs `work` with no trace context at all: what a message crossing a process boundary arrives with.
export const runWithoutAmbientTrace = async <T>(work: () => Promise<T>): Promise<T> => context.with(ROOT_CONTEXT, work);
