import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('request logging', () => {
    const driver = makeAppDriver();

    afterEach(async () => {
        await driver.stop();
    });

    it('logs each of many overlapping requests under its own correlation id, never a neighbour’s', async () => {
        driver.given.databaseUpAnsweringAfter([40, 30, 20, 10, 0]);
        await driver.given.appStarted();

        await driver.get.pathConcurrently({ path: '/health', correlationIds: ['c-1', 'c-2', 'c-3', 'c-4', 'c-5'] });

        driver.assert.eachCorrelationIdLoggedOnce({
            message: 'HealthController.check: postgres up',
            correlationIds: ['c-1', 'c-2', 'c-3', 'c-4', 'c-5'],
        });
    });

    it('answers with the caller’s correlation id', async () => {
        driver.given.databaseUp();
        await driver.given.appStarted();

        await driver.get.pathWithCorrelationId({ path: '/health', correlationId: 'web-abc123' });

        driver.assert.correlationIdHeader('web-abc123');
    });

    it('starts a req- correlation id when the caller sent none', async () => {
        driver.given.databaseUp();
        await driver.given.appStarted();

        await driver.get.path('/health');

        driver.assert.correlationIdHeader(/^req-[0-9A-Za-z]{20}$/);
    });

    it('logs why postgres is down, under the request’s correlation id', async () => {
        driver.given.databaseDown();
        await driver.given.appStarted();

        await driver.get.pathWithCorrelationId({ path: '/health', correlationId: 'web-down1' });

        driver.assert.loggedWithCorrelationId({
            message: 'HealthController.check: postgres unreachable, answering 503',
            correlationId: 'web-down1',
        });
    });
});
