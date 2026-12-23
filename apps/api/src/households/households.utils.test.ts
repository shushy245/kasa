import { HouseholdRole } from '@kasa/db';
import { describe, expect, it } from 'vitest';

import {
    householdBodySchema,
    householdCreatedEventSchema,
    toHouseholdCreatedEvent,
    toStandInText,
} from './households.utils.js';

describe('householdBodySchema', () => {
    it.each(['leaver', 'stayer'])('accepts a poster who is a %s', (posterRole) => {
        expect(householdBodySchema.parse({ posterRole })).toEqual({ posterRole });
    });

    it.each([
        ['another role', { posterRole: 'landlord' }],
        ['a role in capitals', { posterRole: 'Leaver' }],
        ['no role', {}],
    ])('refuses %s', (_, body) => {
        expect(householdBodySchema.safeParse(body).success).toBe(false);
    });

    it('drops anything else in the body, so a caller can’t choose their own city', () => {
        expect(householdBodySchema.parse({ posterRole: HouseholdRole.Leaver, cityId: 'cty-1' })).toEqual({
            posterRole: 'leaver',
        });
    });
});

describe('toHouseholdCreatedEvent', () => {
    const stored = { id: 'hh-0000000000000000000a', createdAt: '2026-12-11T10:00:00.123456Z' };
    const traceparent = '00-0af7651916cd43dd8448eb211c80319c-b7ad6b7169203331-01';
    const event = toHouseholdCreatedEvent({ eventId: 'evt-0000000000000000000b', household: stored, traceparent });

    it('builds a version 1 event carrying the household and the trace it was created in', () => {
        expect(event).toEqual({
            version: 1,
            eventId: 'evt-0000000000000000000b',
            householdId: 'hh-0000000000000000000a',
            createdAt: '2026-12-11T10:00:00.123456Z',
            traceparent,
        });
    });

    it('builds an event its own schema accepts', () => {
        expect(householdCreatedEventSchema.parse(event)).toEqual(event);
    });

    it('is told on whatsapp as a line that names the household and says it is a stand-in', () => {
        expect(toStandInText(event)).toBe('stand-in message: household hh-0000000000000000000a was created');
    });
});
