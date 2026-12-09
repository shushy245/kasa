import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('health route', () => {
    const driver = makeAppDriver();
    const { assert, get, given } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('answers 200 with an ok status when the database is up and holds nothing', async () => {
        given.databaseUp();
        await given.appStarted();

        await get.path('/health');

        assert.status(200);
        assert.body({ status: 'ok' });
    });

    it('answers 503 when the database is down', async () => {
        given.databaseDown();
        await given.appStarted();

        await get.path('/health');

        assert.status(503);
    });

    it('still boots, and answers 503, when nothing listens on the postgres port', async () => {
        await given.appStarted();

        await get.path('/health');

        assert.status(503);
    });
});
