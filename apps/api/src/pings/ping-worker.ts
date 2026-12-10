import { Logger } from '@nestjs/common';

import type { PingEvent } from './pings.utils.js';
import { runInTraceOf, withSpan } from '../tracing/with-span.js';
import type { WhatsappSender } from '../whatsapp/whatsapp-sender.port.js';
import { ReplacedBy, replacedByAttribute } from '../tracing/stand-in.utils.js';

const logger = new Logger('PingWorker');

// stand-in for the python worker (replaced in 0.6): sends the ping's text on whatsapp, inside the trace the event
// carries.
export const makePingWorker = ({
    sender,
}: {
    sender: WhatsappSender;
}): { handle: (event: PingEvent) => Promise<void> } => ({
    handle: async (event) =>
        runInTraceOf({
            traceparent: event.traceparent,
            work: async () =>
                withSpan({
                    name: 'PingWorker.handle',
                    attributes: { [replacedByAttribute]: ReplacedBy.PythonWorker, 'kasa.ping_id': event.pingId },
                    work: async () => {
                        logger.log(
                            `handle: sending ping on whatsapp — pingId=${event.pingId} eventId=${event.eventId}`,
                        );
                        await sender.send(event.text);
                    },
                }),
        }),
});
