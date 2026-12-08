import { afterEach, beforeEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('health route', () => {
    const driver = makeAppDriver();

    beforeEach(async () => {
        await driver.given.appStarted();
    });

    afterEach(async () => {
        await driver.stop();
    });

    it('answers 200 with an ok status when nothing is stored', async () => {
        await driver.get.path('/health');

        driver.assert.status(200);
        driver.assert.body({ status: 'ok' });
    });
});
