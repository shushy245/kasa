import { describe, expect, it } from 'vitest';

import type { HouseholdCreatedEvent } from './households.utils.js';
import type { HouseholdConsumer, HouseholdPublisher } from './household-publisher.port.js';

const anEvent: HouseholdCreatedEvent = {
    version: 1,
    eventId: 'evt-0000000000000000000b',
    householdId: 'hh-0000000000000000000a',
    createdAt: '2026-12-11T10:00:00.000Z',
    traceparent: '00-0af7651916cd43dd8448eb211c80319c-b7ad6b7169203331-01',
};

// what every HouseholdPublisher promises: the in-process stand-in now, the outbox (0.5) and the broker (0.6) later.
export const describeHouseholdPublisherContract = ({
    name,
    subject,
}: {
    name: string;
    subject: (consume: HouseholdConsumer) => HouseholdPublisher;
}): void => {
    describe(`HouseholdPublisher contract: ${name}`, () => {
        it('delivers a published event to its consumer once, unchanged', async () => {
            const received: HouseholdCreatedEvent[] = [];
            const publisher = subject(async (event) => {
                received.push(event);
            });

            await publisher.publish(anEvent);

            expect(received).toEqual([anEvent]);
        });
    });
};
