import { afterEach, describe, it } from 'vitest';

import { makeApiPoolDriver } from './api-pool.driver.js';

describe("the api's database pool", () => {
    const driver = makeApiPoolDriver();
    const { assert, when } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('has postgres itself stop a query that runs too long, so it doesn’t keep running with nobody waiting', async () => {
        await when.querySleptFor(8);

        assert.postgresStoppedQueryWithin(5500);
    });
});
