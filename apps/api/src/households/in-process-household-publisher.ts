import { withSpan, runWithoutAmbientTrace } from '../tracing/with-span.js';
import { ReplacedBy, replacedByAttribute } from '../tracing/stand-in.utils.js';
import type { HouseholdConsumer, HouseholdPublisher } from './household-publisher.port.js';

// stand-in for the outbox and the broker (replaced in 0.5 and 0.6): calls the consumer directly, and waits for it.
// the consumer runs with the request's trace context dropped, as it will in another process, so it can rejoin the
// trace only through the event's traceparent.
export const makeInProcessHouseholdPublisher = ({ consume }: { consume: HouseholdConsumer }): HouseholdPublisher => ({
    publish: async (event) =>
        withSpan({
            name: 'HouseholdPublisher.publish',
            attributes: { [replacedByAttribute]: ReplacedBy.Outbox, 'kasa.event_id': event.eventId },
            work: async () => runWithoutAmbientTrace(async () => consume(event)),
        }),
});
