import { afterAll, afterEach, describe, it } from 'vitest';

import { makeMemberDatabaseDriver } from './member-database.driver.js';

// the pool holds one connection, so every run reuses the one before it unless that one was thrown away.
describe('running database work as one member', () => {
    const driver = makeMemberDatabaseDriver();
    const { assert, given, when } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    afterAll(async () => {
        await driver.close();
    });

    it('shows the work only that member’s own row, and hands back what it returned', async () => {
        await given.members(['dana', 'noam']);

        await when.readsMembersAs('dana');

        assert.saw([['dana']]);
    });

    it('keeps two members apart when they run at the same moment on one connection', async () => {
        await given.members(['dana', 'noam']);

        await when.readsMembersAtOnceAs(['dana', 'noam', 'dana', 'noam']);

        assert.saw([['dana'], ['noam'], ['dana'], ['noam']]);
    });

    it('leaves no identity on the connection it gives back', async () => {
        await given.members(['dana']);

        await when.readsMembersAs('dana');

        await assert.connectionKept();
        await assert.connectionHoldsNoIdentity();
    });

    it('undoes everything the work wrote when the work fails, and passes its error on', async () => {
        await given.members(['dana']);

        await when.createsHouseholdThenFailsAs('dana');

        assert.failedWith('the work failed');
        await assert.noHouseholdStored();
    });

    it('throws the connection away after a failure', async () => {
        await given.members(['dana']);

        await when.createsHouseholdThenFailsAs('dana');

        await assert.connectionReplaced();
        await assert.connectionHoldsNoIdentity();
    });

    it('throws the connection away when a query runs past the client’s limit, transaction still open', async () => {
        await given.members(['dana']);
        given.clientGivesUpAfterMillis(300);

        await when.sleepsAs({ member: 'dana', seconds: 2 });

        assert.failed();
        await assert.connectionReplaced();
        await assert.connectionHoldsNoIdentity();
    });

    it('survives losing the connection halfway, when even the rollback can’t run', async () => {
        await given.members(['dana']);

        await when.losesConnectionHalfwayAs('dana');
        assert.failed();

        await when.readsMembersAs('dana');
        assert.saw([['dana']]);
    });
});
