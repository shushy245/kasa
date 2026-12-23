import { afterEach, describe, it } from 'vitest';

import { makeMigrationsDriver } from './migrations.driver.js';

describe('the migration history', () => {
    const driver = makeMigrationsDriver();
    const { assert, given, when } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('builds the flags tables on an empty database', async () => {
        await given.emptyDatabase();

        await when.migrated();

        await assert.hasTables(['feature_flags', 'r_feature_flags']);
    });

    it('leaves no trace of the walking skeleton’s throwaway ping table', async () => {
        await given.emptyDatabase();

        await when.migrated();

        await assert.hasNoTable('ping');
    });

    it('creates the api’s own database user, which can’t bypass row rules and owns nothing', async () => {
        await given.emptyDatabase();

        await when.migrated();

        await assert.apiUserIsPowerless();
        await assert.apiUserOwnsNothing();
    });

    it('migrates two databases at the same moment, though they share one api user', async () => {
        await given.emptyDatabase();
        await given.emptyDatabase();

        await when.allMigratedAtOnce();

        await assert.apiUserIsPowerless();
    });

    it('lets the api’s user log in with the password from the environment, as itself', async () => {
        await given.emptyDatabase();
        await when.migrated();

        await when.apiLoginAllowed();

        await assert.apiUserLogsInAsItself();
    });

    it('keeps the read table in step with every saved flag version', async () => {
        await given.emptyDatabase();
        await when.migrated();

        await when.flagVersionSaved('new-search');

        await assert.readTableHolds('new-search');
    });

    it('changes nothing when migrated a second time', async () => {
        await given.emptyDatabase();
        await when.migrated();

        await when.migrated();

        await assert.sameSchemaAsFromEmpty();
    });

    it.each(Array.from({ length: driver.migrationCount() - 1 }, (_, index) => index + 1))(
        'ends in the same schema when upgraded from migration %i as when built from empty',
        async (count) => {
            await given.migratedUpTo(count);

            await when.migrated();

            await assert.sameSchemaAsFromEmpty();
        },
    );
});
