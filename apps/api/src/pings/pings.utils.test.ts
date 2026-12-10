import { describe, expect, it } from 'vitest';

import { whatsappTextLimit } from '../whatsapp/whatsapp-sender.port.js';
import { pingBodySchema, pingEventSchema, toPingEvent } from './pings.utils.js';

describe('pingBodySchema', () => {
    it('accepts a one-character text', () => {
        expect(pingBodySchema.safeParse({ text: 'a' }).success).toBe(true);
    });

    it('accepts a text at whatsapp’s length limit', () => {
        expect(pingBodySchema.safeParse({ text: 'a'.repeat(whatsappTextLimit) }).success).toBe(true);
    });

    it('refuses a text one character over whatsapp’s limit', () => {
        expect(pingBodySchema.safeParse({ text: 'a'.repeat(whatsappTextLimit + 1) }).success).toBe(false);
    });

    it('refuses an empty text', () => {
        expect(pingBodySchema.safeParse({ text: '' }).success).toBe(false);
    });

    it('refuses a body with no text', () => {
        expect(pingBodySchema.safeParse({}).success).toBe(false);
    });
});

describe('toPingEvent', () => {
    const stored = { id: 'png-0000000000000000000a', text: 'hello', createdAt: '2026-12-11T10:00:00.000Z' };
    const traceparent = '00-0af7651916cd43dd8448eb211c80319c-b7ad6b7169203331-01';

    it('builds a version 1 event carrying the ping and the trace it was sent from', () => {
        expect(toPingEvent({ eventId: 'evt-0000000000000000000b', ping: stored, traceparent })).toEqual({
            version: 1,
            eventId: 'evt-0000000000000000000b',
            pingId: 'png-0000000000000000000a',
            text: 'hello',
            createdAt: '2026-12-11T10:00:00.000Z',
            traceparent,
        });
    });

    it('builds an event its own schema accepts', () => {
        const event = toPingEvent({ eventId: 'evt-0000000000000000000b', ping: stored, traceparent });

        expect(pingEventSchema.parse(event)).toEqual(event);
    });
});
