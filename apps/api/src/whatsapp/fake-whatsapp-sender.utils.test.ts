import { describe, expect, it } from 'vitest';

import { makeFakeWhatsappSender } from './fake-whatsapp-sender.js';
import { describeWhatsappSenderContract } from './whatsapp-sender.contract.js';

describeWhatsappSenderContract({ name: 'fake', subject: makeFakeWhatsappSender });

describe('the fake whatsapp sender', () => {
    it('starts with nothing sent', () => {
        expect(makeFakeWhatsappSender().sentTexts()).toEqual([]);
    });

    it('records each text it sends, in order', async () => {
        const sender = makeFakeWhatsappSender();

        await sender.send('first');
        await sender.send('second');

        expect(sender.sentTexts()).toEqual(['first', 'second']);
    });

    it('keeps each instance’s texts apart', async () => {
        const used = makeFakeWhatsappSender();
        await used.send('hello');

        expect(makeFakeWhatsappSender().sentTexts()).toEqual([]);
    });

    it('rejects every send once told to fail, and records none of them', async () => {
        const sender = makeFakeWhatsappSender();
        sender.startFailing();

        await expect(sender.send('lost')).rejects.toThrow(/fake whatsapp sender told to fail/);
        expect(sender.sentTexts()).toEqual([]);
    });
});
