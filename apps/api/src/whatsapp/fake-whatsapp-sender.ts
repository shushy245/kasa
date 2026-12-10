import type { WhatsappSender } from './whatsapp-sender.port.js';

export type FakeWhatsappSender = WhatsappSender & { sentTexts: () => string[] };

// records texts in memory instead of sending them. one instance per test, so no test sees another's texts.
export const makeFakeWhatsappSender = (): FakeWhatsappSender => {
    const state: { texts: string[] } = { texts: [] };

    return {
        send: async (text) => {
            state.texts = [...state.texts, text];
        },
        sentTexts: () => state.texts,
    };
};
