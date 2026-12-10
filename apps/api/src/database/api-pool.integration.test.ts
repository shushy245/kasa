import { afterEach, describe, it } from 'vitest';

import { makeApiPoolDriver } from './api-pool.driver.js';

describe("the api's database pool", () => {
    const driver = makeApiPoolDriver();
    const { assert, when } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('cuts off a query that runs past its timeout instead of waiting for it', async () => {
        await when.querySleptFor(8);

        assert.queryCutOffWithin(6500);
    });
});
