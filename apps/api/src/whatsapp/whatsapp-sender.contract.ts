import { describe, expect, it } from 'vitest';

import { whatsappTextLimit } from './whatsapp-sender.port.js';
import type { WhatsappSender } from './whatsapp-sender.port.js';

// what every WhatsappSender promises; the fake runs it now, and the real adapter (1.2a) is held to the same suite.
export const describeWhatsappSenderContract = ({
    name,
    subject,
}: {
    name: string;
    subject: () => WhatsappSender;
}): void => {
    describe(`WhatsappSender contract: ${name}`, () => {
        it('accepts a one-character text', async () => {
            await expect(subject().send('a')).resolves.toBeUndefined();
        });

        it('accepts a text at whatsapp’s length limit', async () => {
            await expect(subject().send('a'.repeat(whatsappTextLimit))).resolves.toBeUndefined();
        });
    });
};
