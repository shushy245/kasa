import { afterEach, describe, it } from 'vitest';

import { makeLocalSeedDriver } from './local-seed.driver.js';

describe('the local seed', () => {
    const driver = makeLocalSeedDriver();
    const { assert, given, when } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('adds tel aviv and one member, and running it again changes nothing', async () => {
        await given.migratedDatabase();

        await when.seeded();
        await when.seeded();

        await assert.oneMemberInTelAviv();
    });
});
