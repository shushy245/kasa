import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('the database pool', () => {
    const driver = makeAppDriver();
    const { assert, get, given, when } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('survives postgres dropping its idle connections, and reconnects', async () => {
        given.liveDatabase();
        await given.appStarted();
        await get.path('/health');

        await when.databaseDroppedConnections();
        await get.path('/health');

        assert.status(200);
    });
});
