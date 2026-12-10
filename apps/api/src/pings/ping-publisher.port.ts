import type { PingEvent } from './pings.utils.js';

// hands a stored ping's event on to whoever consumes it. today an in-process call (in-process-ping-publisher.ts);
// 0.5 replaces it with the outbox and 0.6 with the broker, behind this same shape.
export type PingPublisher = { publish: (event: PingEvent) => Promise<void> };

export type PingConsumer = (event: PingEvent) => Promise<void>;

export const PING_PUBLISHER = Symbol('PingPublisher');
