import { afterEach, describe, it } from 'vitest';

import { makeAppDriver } from '../app.driver.js';
import { pinoWarnLevel } from '../app.driver.utils.js';

describe('the { error } shape and the validation pipe, through the real http stack', () => {
    const driver = makeAppDriver();
    const { assert, get, given, post } = driver;

    afterEach(async () => {
        await driver.stop();
    });

    it('hands the handler a parsed body when the request is valid', async () => {
        given.testRoutes();
        await given.appStarted();

        await post.json({ path: '/test/things', body: { name: 'balcony flat', extra: 'dropped' } });

        assert.status(201);
        assert.handlerReceived([{ name: 'balcony flat' }]);
    });

    it('answers 400 { error } to an empty body, and the handler never runs', async () => {
        given.testRoutes();
        await given.appStarted();

        await post.nothing('/test/things');

        assert.status(400);
        assert.errorBody(/^body: /);
        assert.handlerReceived([]);
    });

    it("answers 400 { error } to malformed json, never the parser's own message", async () => {
        given.testRoutes();
        await given.appStarted();

        await post.rawJson({ path: '/test/things', text: '{"name": ' });

        assert.status(400);
        assert.errorBody('malformed request');
        assert.handlerReceived([]);
    });

    it('accepts a body exactly at the size limit', async () => {
        given.testRoutes();
        await given.appStarted();

        await post.thingAtSizeLimit();

        assert.status(201);
    });

    it('answers 413 { error } to a body one byte over the size limit', async () => {
        given.testRoutes();
        await given.appStarted();

        await post.thingOneByteOverSizeLimit();

        assert.status(413);
        assert.errorBody('request body too large');
    });

    it('answers 404 { error } to an unknown route, not an html page', async () => {
        given.databaseUp();
        await given.appStarted();

        await get.path('/no-such-route');

        assert.status(404);
        assert.errorBody('not found');
    });

    it('answers 503 { error } when postgres is down', async () => {
        given.databaseDown();
        await given.appStarted();

        await get.path('/health');

        assert.status(503);
        assert.errorBody('postgres unreachable');
    });

    it('logs an answered 503 as a warning, not an error', async () => {
        given.databaseDown();
        await given.appStarted();

        await get.path('/health');

        assert.logged({ msg: 'ErrorResponseFilter.catch: answering 503', level: pinoWarnLevel, status: 503 });
    });

    it("doesn't announce the framework in an x-powered-by header", async () => {
        given.databaseUp();
        await given.appStarted();

        await get.path('/health');

        assert.noHeader('x-powered-by');
    });

    it('answers 500 with a safe message when a handler throws, never the real one', async () => {
        given.testRoutes();
        await given.appStarted();

        await get.path('/test/fail');

        assert.status(500);
        assert.errorBody('internal server error');
        assert.bodyDoesNotContain('secret internal detail');
    });

    it('logs a thrown error with its stack, under the request’s correlation id', async () => {
        given.testRoutes();
        await given.appStarted();

        await get.path('/test/fail');

        assert.failureLoggedWithStack();
    });
});
