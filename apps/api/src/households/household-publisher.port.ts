import type { HouseholdCreatedEvent } from './households.utils.js';

// hands a stored household's event on to whoever consumes it. today an in-process call (in-process-household-publisher.ts);
// 0.5 replaces it with the outbox and 0.6 with the broker, behind this same shape.
export type HouseholdPublisher = { publish: (event: HouseholdCreatedEvent) => Promise<void> };

export type HouseholdConsumer = (event: HouseholdCreatedEvent) => Promise<void>;

export const HOUSEHOLD_PUBLISHER = Symbol('HouseholdPublisher');
