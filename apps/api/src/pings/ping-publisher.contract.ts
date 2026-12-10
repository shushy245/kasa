import { describe, expect, it } from 'vitest';

import type { PingEvent } from './pings.utils.js';
import type { PingConsumer, PingPublisher } from './ping-publisher.port.js';

const anEvent: PingEvent = {
    version: 1,
    eventId: 'evt-0000000000000000000b',
    pingId: 'png-0000000000000000000a',
    text: 'hello',
    createdAt: '2026-12-11T10:00:00.000Z',
    traceparent: '00-0af7651916cd43dd8448eb211c80319c-b7ad6b7169203331-01',
};

// what every PingPublisher promises: the in-process stand-in now, the outbox (0.5) and the broker (0.6) later.
export const describePingPublisherContract = ({
    name,
    subject,
}: {
    name: string;
    subject: (consume: PingConsumer) => PingPublisher;
}): void => {
    describe(`PingPublisher contract: ${name}`, () => {
        it('delivers a published event to its consumer once, unchanged', async () => {
            const received: PingEvent[] = [];
            const publisher = subject(async (event) => {
                received.push(event);
            });

            await publisher.publish(anEvent);

            expect(received).toEqual([anEvent]);
        });
    });
};
