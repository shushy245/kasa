import { afterAll, afterEach, describe, it } from 'vitest';

import { makePingsDriver } from './pings.driver.js';

describe('one ping through every layer', () => {
    const driver = makePingsDriver();
    const { assert, given, post } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    afterAll(async () => {
        await driver.close();
    });

    it('stores the ping, sends its text once on the fake whatsapp, and leaves one connected trace', async () => {
        await given.appStarted();

        await post.ping('hello from the skeleton');

        assert.created();
        await assert.pingStored('hello from the skeleton');
        assert.sentTexts(['hello from the skeleton']);
        assert.requestTraceHolds([
            { name: 'pg.query:INSERT kasa', replacedBy: undefined },
            { name: 'PingPublisher.publish', replacedBy: '0.5' },
            { name: 'PingWorker.handle', replacedBy: '0.6' },
            { name: 'WhatsappSender.send', replacedBy: '1.2a' },
        ]);
    });
});
