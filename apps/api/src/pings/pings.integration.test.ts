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

    it('keeps two overlapping pings apart: two rows, two messages, and each trace holding only its own ping', async () => {
        await given.appStarted();

        await post.pingsConcurrently(['first overlapping ping', 'second overlapping ping']);

        await assert.eachCreatedPingStored(['first overlapping ping', 'second overlapping ping']);
        assert.sentTextsInAnyOrder(['first overlapping ping', 'second overlapping ping']);
        assert.eachRequestTraceHoldsOnlyItsOwnPing();
    });

    it('answers 400 { error } to an empty body: nothing written, nothing sent', async () => {
        await given.appStarted();

        await post.emptyBody();

        assert.status(400);
        assert.errorBody(/^body: /);
        assert.nothingInserted();
        assert.sentTexts([]);
    });

    it('accepts a text at whatsapp’s 4096-character limit', async () => {
        await given.appStarted();

        await post.ping('a'.repeat(4096));

        assert.created();
    });

    it('answers 400 { error } to a text one character over the limit, and to an empty text', async () => {
        await given.appStarted();

        await post.ping('a'.repeat(4097));
        assert.status(400);
        assert.errorBody(/^text: /);

        await post.ping('');
        assert.status(400);
        assert.errorBody(/^text: /);
        assert.nothingInserted();
    });

    it('known gap until 0.5: a failed send answers 500 { error }, marks the send span as failed, and leaves the row written', async () => {
        given.whatsappSenderFailing();
        await given.appStarted();

        await post.ping('a ping whose send fails');

        assert.status(500);
        assert.errorBody('internal server error');
        assert.spanFailed('WhatsappSender.send');
        await assert.tracedPingStored('a ping whose send fails');
    });

    it('answers 500 { error } when postgres is down, and publishes nothing', async () => {
        given.databaseDown();
        await given.appStarted();

        await post.ping('a ping with nowhere to go');

        assert.status(500);
        assert.errorBody('internal server error');
        assert.nothingPublished();
        assert.sentTexts([]);
    });
});
