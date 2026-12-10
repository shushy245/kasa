import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('request logging', () => {
    const driver = makeAppDriver();
    const { assert, get, given } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('logs each of many overlapping requests under its own correlation id, never a neighbour’s', async () => {
        given.databaseUpAnsweringAfter([40, 30, 20, 10, 0]);
        await given.appStarted();

        await get.pathConcurrently({ path: '/health', correlationIds: ['c-1', 'c-2', 'c-3', 'c-4', 'c-5'] });

        assert.eachCorrelationIdLoggedOnce({
            message: 'HealthController.check: postgres up',
            correlationIds: ['c-1', 'c-2', 'c-3', 'c-4', 'c-5'],
        });
    });

    it('answers with the caller’s correlation id', async () => {
        given.databaseUp();
        await given.appStarted();

        await get.pathWithCorrelationId({ path: '/health', correlationId: 'web-abc123' });

        assert.correlationIdHeader('web-abc123');
    });

    it('starts a req- correlation id when the caller sent none', async () => {
        given.databaseUp();
        await given.appStarted();

        await get.path('/health');

        assert.correlationIdHeader(/^req-[0-9A-Za-z]{20}$/);
    });

    it('logs why postgres is down, under the request’s correlation id', async () => {
        given.databaseDown();
        await given.appStarted();

        await get.pathWithCorrelationId({ path: '/health', correlationId: 'web-down1' });

        assert.logged({
            msg: 'HealthController.check: postgres unreachable, answering 503',
            correlationId: 'web-down1',
            reason: 'fake: database down',
        });
    });

    it("logs each request's method, url and status, and never its headers", async () => {
        given.databaseUp();
        await given.appStarted();

        await get.pathWithHeader({ path: '/health', name: 'authorization', value: 'Bearer secret-token-123' });

        assert.logged({ req: { method: 'GET', url: '/health' } });
        assert.logged({ res: { statusCode: 200 } });
        assert.logNeverContains('secret-token-123');
    });

    it("writes nest's own start-up lines to the same json log", async () => {
        given.databaseUp();
        await given.appStarted();

        assert.logged({ context: 'NestApplication', msg: 'Nest application successfully started' });
    });
});
