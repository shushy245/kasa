import { z } from 'zod';

import { whatsappTextLimit } from '../whatsapp/whatsapp-sender.port.js';

// a ping's text goes out as one whatsapp message, so whatsapp's limit is the api's limit.
export const pingBodySchema = z.object({ text: z.string().min(1).max(whatsappTextLimit) });
export type PingBody = z.infer<typeof pingBodySchema>;

// what the api answers to a stored ping: only what the client can't know (house rule for commands).
export type PingCreatedBody = { id: string; createdAt: string; updatedAt: string };

// the event a stored ping emits. versioned and explicit, because 0.5 moves it through an outbox and 0.6 hands it to
// a python worker: both read this shape. `traceparent` (w3c trace context) carries the request's trace across that
// hop, since a worker in another process has no ambient context to inherit.
export const pingEventSchema = z.strictObject({
    version: z.literal(1),
    eventId: z.string(),
    pingId: z.string(),
    text: z.string(),
    createdAt: z.iso.datetime(),
    traceparent: z.string(),
});
export type PingEvent = z.infer<typeof pingEventSchema>;

export type StoredPing = { id: string; text: string; createdAt: string };

export const toPingEvent = ({
    eventId,
    ping,
    traceparent,
}: {
    eventId: string;
    ping: StoredPing;
    traceparent: string;
}): PingEvent => ({
    version: 1,
    eventId,
    pingId: ping.id,
    text: ping.text,
    createdAt: ping.createdAt,
    traceparent,
});
