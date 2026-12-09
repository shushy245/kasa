import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';

describe('the { error } shape and the validation pipe, through the real http stack', () => {
    const driver = makeAppDriver();

    afterEach(async () => {
        await driver.stop();
    });

    it('hands the handler a parsed body when the request is valid', async () => {
        driver.given.testRoutes();
        await driver.given.appStarted();

        await driver.post.json({ path: '/test/things', body: { name: 'balcony flat', extra: 'dropped' } });

        driver.assert.status(201);
        driver.assert.handlerReceived([{ name: 'balcony flat' }]);
    });

    it('answers 400 { error } to an empty body, and the handler never runs', async () => {
        driver.given.testRoutes();
        await driver.given.appStarted();

        await driver.post.nothing('/test/things');

        driver.assert.status(400);
        driver.assert.errorBody(/^body: /);
        driver.assert.handlerReceived([]);
    });

    it("answers 400 { error } to malformed json, never the parser's own message", async () => {
        driver.given.testRoutes();
        await driver.given.appStarted();

        await driver.post.rawJson({ path: '/test/things', text: '{"name": ' });

        driver.assert.status(400);
        driver.assert.errorBody('malformed request');
        driver.assert.handlerReceived([]);
    });

    it('accepts a body exactly at the size limit', async () => {
        driver.given.testRoutes();
        await driver.given.appStarted();

        await driver.post.thingAtSizeLimit();

        driver.assert.status(201);
    });

    it('answers 413 { error } to a body one byte over the size limit', async () => {
        driver.given.testRoutes();
        await driver.given.appStarted();

        await driver.post.thingOneByteOverSizeLimit();

        driver.assert.status(413);
        driver.assert.errorBody('request body too large');
    });

    it('answers 404 { error } to an unknown route, not an html page', async () => {
        driver.given.databaseUp();
        await driver.given.appStarted();

        await driver.get.path('/no-such-route');

        driver.assert.status(404);
        driver.assert.errorBody('not found');
    });

    it('answers 503 { error } when postgres is down', async () => {
        driver.given.databaseDown();
        await driver.given.appStarted();

        await driver.get.path('/health');

        driver.assert.status(503);
        driver.assert.errorBody('postgres unreachable');
    });

    it('answers 500 with a safe message when a handler throws, never the real one', async () => {
        driver.given.testRoutes();
        await driver.given.appStarted();

        await driver.get.path('/test/fail');

        driver.assert.status(500);
        driver.assert.errorBody('internal server error');
        driver.assert.bodyDoesNotContain('secret internal detail');
    });

    it('logs a thrown error with its stack, under the request’s correlation id', async () => {
        driver.given.testRoutes();
        await driver.given.appStarted();

        await driver.get.path('/test/fail');

        driver.assert.failureLoggedWithStack();
    });
});
