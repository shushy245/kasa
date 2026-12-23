import { Logger } from '@nestjs/common';

import { toStandInText } from './households.utils.js';
import { runInTraceOf, withSpan } from '../tracing/with-span.js';
import type { HouseholdCreatedEvent } from './households.utils.js';
import type { WhatsappSender } from '../whatsapp/whatsapp-sender.port.js';
import { ReplacedBy, replacedByAttribute } from '../tracing/stand-in.utils.js';

const logger = new Logger('HouseholdWorker');

// stand-in for the python worker (replaced in 0.6): tells whatsapp a household was created, inside the trace the event
// carries.
export const makeHouseholdWorker = ({
    sender,
}: {
    sender: WhatsappSender;
}): { handle: (event: HouseholdCreatedEvent) => Promise<void> } => ({
    handle: async (event) =>
        runInTraceOf({
            traceparent: event.traceparent,
            work: async () =>
                withSpan({
                    name: 'HouseholdWorker.handle',
                    attributes: {
                        [replacedByAttribute]: ReplacedBy.PythonWorker,
                        'kasa.household_id': event.householdId,
                    },
                    work: async () => {
                        logger.log(
                            `handle: sending household message on whatsapp — householdId=${event.householdId} eventId=${event.eventId}`,
                        );
                        await sender.send(toStandInText(event));
                    },
                }),
        }),
});
