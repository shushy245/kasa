import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('the database pool', () => {
    const driver = makeAppDriver();

    afterEach(async () => {
        await driver.stop();
    });

    it('survives postgres dropping its idle connections, and reconnects', async () => {
        driver.given.liveDatabase();
        await driver.given.appStarted();
        await driver.get.path('/health');

        await driver.when.databaseDroppedConnections();
        await driver.get.path('/health');

        driver.assert.status(200);
    });
});
