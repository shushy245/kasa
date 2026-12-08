import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('health route', () => {
    const driver = makeAppDriver();

    afterEach(async () => {
        await driver.stop();
    });

    it('answers 200 with an ok status when the database is up and holds nothing', async () => {
        driver.given.databaseUp();
        await driver.given.appStarted();

        await driver.get.path('/health');

        driver.assert.status(200);
        driver.assert.body({ status: 'ok' });
    });

    it('answers 503 when the database is down', async () => {
        driver.given.databaseDown();
        await driver.given.appStarted();

        await driver.get.path('/health');

        driver.assert.status(503);
    });

    it('still boots, and answers 503, when nothing listens on the postgres port', async () => {
        await driver.given.appStarted();

        await driver.get.path('/health');

        driver.assert.status(503);
    });
});
