import { Logger } from '@nestjs/common';

import { withSpan } from '../tracing/with-span.js';
import type { WhatsappSender } from './whatsapp-sender.port.js';
import { ReplacedBy, replacedByAttribute } from '../tracing/stand-in.utils.js';

// startFailing lets a test make whatsapp unreachable; nothing in the api calls it.
export type FakeWhatsappSender = WhatsappSender & { sentTexts: () => string[]; startFailing: () => void };

enum FakeMode {
    Sending = 'sending',
    Failing = 'failing',
}

const logger = new Logger('FakeWhatsappSender');

const isFailing = (mode: FakeMode): boolean => mode === FakeMode.Failing;

// records texts in memory instead of sending them, and says so in its log line and its span, so a boot with the fake
// is never mistaken for a real send. one instance per test, so no test sees another's texts.
export const makeFakeWhatsappSender = (): FakeWhatsappSender => {
    const state: { texts: string[]; mode: FakeMode } = { texts: [], mode: FakeMode.Sending };

    return {
        send: async (text) =>
            withSpan({
                name: 'WhatsappSender.send',
                attributes: { [replacedByAttribute]: ReplacedBy.WhatsappAdapter, 'kasa.whatsapp.sender': 'fake' },
                work: async () => {
                    if (isFailing(state.mode))
                        throw new Error(
                            `FakeWhatsappSender.send: fake whatsapp sender told to fail — length=${text.length}`,
                        );
                    logger.log(`send: fake sender, nothing leaves the api — length=${text.length}`);
                    state.texts = [...state.texts, text];
                },
            }),
        sentTexts: () => state.texts,
        startFailing: () => {
            state.mode = FakeMode.Failing;
        },
    };
};
