import { afterEach, describe, it } from 'vitest';

import { makeMigrationsDriver } from './migrations.driver.js';

describe('the migration history', () => {
    const driver = makeMigrationsDriver();

    afterEach(async () => {
        await driver.stop();
    });

    it('builds the flags tables on an empty database', async () => {
        await driver.given.emptyDatabase();

        await driver.when.migrated();

        await driver.assert.hasTables(['feature_flags', 'r_feature_flags']);
    });

    it('keeps the read table in step with every saved flag version', async () => {
        await driver.given.emptyDatabase();
        await driver.when.migrated();

        await driver.when.flagVersionSaved('new-search');

        await driver.assert.readTableHolds('new-search');
    });

    it('changes nothing when migrated a second time', async () => {
        await driver.given.emptyDatabase();
        await driver.when.migrated();

        await driver.when.migrated();

        await driver.assert.sameSchemaAsFromEmpty();
    });

    it.each(Array.from({ length: driver.migrationCount() - 1 }, (_, index) => index + 1))(
        'ends in the same schema when upgraded from migration %i as when built from empty',
        async (count) => {
            await driver.given.migratedUpTo(count);

            await driver.when.migrated();

            await driver.assert.sameSchemaAsFromEmpty();
        },
    );
});
