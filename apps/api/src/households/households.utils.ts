import { z } from 'zod';
import { HouseholdRole } from '@kasa/db';

export const householdBodySchema = z.object({ posterRole: z.enum(HouseholdRole) });
export type HouseholdBody = z.infer<typeof householdBodySchema>;

// what the api answers to a created household: only what the client can't know (house rule for commands).
export type HouseholdCreatedBody = { id: string; createdAt: string; updatedAt: string };

// the event a created household emits. versioned and explicit, because 0.5 moves it through an outbox and 0.6 hands
// it to a python worker: both read this shape. `traceparent` (w3c trace context) carries the request's trace across
// that hop, since a worker in another process has no ambient context to inherit.
export const householdCreatedEventSchema = z.strictObject({
    version: z.literal(1),
    eventId: z.string(),
    householdId: z.string(),
    createdAt: z.iso.datetime(),
    traceparent: z.string(),
});
export type HouseholdCreatedEvent = z.infer<typeof householdCreatedEventSchema>;

export const toHouseholdCreatedEvent = ({
    eventId,
    household,
    traceparent,
}: {
    eventId: string;
    household: { id: string; createdAt: string };
    traceparent: string;
}): HouseholdCreatedEvent => ({
    version: 1,
    eventId,
    householdId: household.id,
    createdAt: household.createdAt,
    traceparent,
});

// not the friend's words: those are written per language and come from the design canvas (bible §4.1).
export const toStandInText = ({ householdId }: HouseholdCreatedEvent): string =>
    `stand-in message: household ${householdId} was created`;
