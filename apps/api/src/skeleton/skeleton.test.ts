import { localMemberId } from '@kasa/db';
import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('the walking skeleton’s throwaway page', () => {
    const driver = makeAppDriver();
    const { assert, get, given } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('serves the page as html', async () => {
        await given.appStarted();

        await get.path('/skeleton');

        assert.status(200);
        assert.contentType(/^text\/html; charset=utf-8/);
        assert.bodyContains('/households');
        assert.bodyContains(localMemberId);
    });

    it('still answers an unknown route with 404 { error }, not html', async () => {
        await given.appStarted();

        await get.path('/skeleton/no-such-page');

        assert.status(404);
        assert.errorBody('not found');
    });
});
