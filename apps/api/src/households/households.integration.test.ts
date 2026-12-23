import { afterAll, afterEach, describe, it } from 'vitest';

import { makeHouseholdsDriver } from './households.driver.js';

describe('a poster creates a household, through every layer', () => {
    const driver = makeHouseholdsDriver();
    const { assert, given, post } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    afterAll(async () => {
        await driver.close();
    });

    it('stores the household with the caller as its poster, sends one whatsapp message, and leaves one connected trace', async () => {
        await given.members(['dana']);
        await given.appStarted();

        await post.householdAs({ caller: 'dana', posterRole: 'leaver' });

        assert.created();
        await assert.householdStoredInCityOf('dana');
        await assert.onlyMember({ name: 'dana', role: 'leaver', seat: undefined, isPoster: true });
        assert.oneMessageSentPerHousehold();
        assert.requestTraceHolds([
            { name: 'pg.query:INSERT kasa', replacedBy: undefined },
            { name: 'HouseholdPublisher.publish', replacedBy: '0.5' },
            { name: 'HouseholdWorker.handle', replacedBy: '0.6' },
            { name: 'WhatsappSender.send', replacedBy: '1.2a' },
        ]);
    });

    it('gives a poster who is staying the first seat', async () => {
        await given.members(['dana']);
        await given.appStarted();

        await post.householdAs({ caller: 'dana', posterRole: 'stayer' });

        assert.created();
        await assert.onlyMember({ name: 'dana', role: 'stayer', seat: 1, isPoster: true });
    });

    it('answers with the exact times postgres stored, so they can serve as the lock token later', async () => {
        await given.members(['dana']);
        await given.appStarted();

        await post.householdAs({ caller: 'dana', posterRole: 'leaver' });

        await assert.answeredTimesMatchStoredOnes();
    });

    it('keeps two overlapping requests apart: each household has its own poster, message and trace', async () => {
        await given.members(['dana', 'noam']);
        await given.appStarted();

        await post.householdsConcurrentlyAs(['dana', 'noam']);

        await assert.eachCallerPostedOnlyTheirOwn(['dana', 'noam']);
        assert.oneMessageSentPerHousehold();
        assert.eachRequestTraceHoldsOnlyItsOwnHousehold();
    });

    it.each(['no caller', 'a malformed caller', 'a caller nobody knows'] as const)(
        'answers 401 { error } to %s: nothing written, nothing sent',
        async (stranger) => {
            await given.appStarted();

            await post.householdAsStranger(stranger);

            assert.status(401);
            assert.errorBody('not signed in');
            assert.nothingInserted();
            assert.nothingPublished();
            assert.sentTexts([]);
        },
    );

    it('asks who is calling before it reads the body', async () => {
        await given.appStarted();

        await post.emptyBodyWithNoCaller();

        assert.status(401);
        assert.errorBody('not signed in');
    });

    it('answers 400 { error } to an empty body: nothing written, nothing sent', async () => {
        await given.members(['dana']);
        await given.appStarted();

        await post.emptyBodyAs('dana');

        assert.status(400);
        assert.errorBody(/^body: /);
        assert.nothingInserted();
        assert.sentTexts([]);
    });

    it('answers 400 { error } to a role that isn’t stayer or leaver', async () => {
        await given.members(['dana']);
        await given.appStarted();

        await post.householdAs({ caller: 'dana', posterRole: 'landlord' });

        assert.status(400);
        assert.errorBody(/^posterRole: /);
        assert.nothingInserted();
    });

    it('known gap until 0.5: a failed send answers 500 { error }, marks the send span as failed, and leaves the household stored', async () => {
        await given.members(['dana']);
        given.whatsappSenderFailing();
        await given.appStarted();

        await post.householdAs({ caller: 'dana', posterRole: 'leaver' });

        assert.status(500);
        assert.errorBody('internal server error');
        assert.spanFailed('WhatsappSender.send');
        await assert.tracedHouseholdStored();
    });

    it('answers 500 { error } when postgres is down, and publishes nothing', async () => {
        await given.members(['dana']);
        given.databaseDown();
        await given.appStarted();

        await post.householdAs({ caller: 'dana', posterRole: 'leaver' });

        assert.status(500);
        assert.errorBody('internal server error');
        assert.nothingPublished();
        assert.sentTexts([]);
    });
});
