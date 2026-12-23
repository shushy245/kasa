import pg from 'pg';
import { z } from 'zod';
import { expect } from 'vitest';
import request from 'supertest';
import type { PoolConfig } from 'pg';
import { Test } from '@nestjs/testing';
import { toPoolConfig } from '@kasa/db';
import { randomBytes } from 'node:crypto';
import type { Response } from 'supertest';
import type { DynamicModule } from '@nestjs/common';
import type { NestExpressApplication } from '@nestjs/platform-express';

import { setUpApp } from './app.setup.js';
import { AppModule } from './app.module.js';
import { toApiPoolConfig } from './config.utils.js';
import type { Thing } from './testkit/test-routes.module.js';
import { DATABASE_PROBE } from './health/database-probe.port.js';
import type { DatabaseProbe } from './health/database-probe.port.js';
import { correlationIdHeader } from './logging/correlation-id.utils.js';
import { makeFakeDatabaseProbe } from './testkit/fake-database-probe.js';
import { makeFakeWhatsappSender } from './whatsapp/fake-whatsapp-sender.js';
import { makeHeaderCallerIdentity } from './identity/header-caller-identity.js';
import { bodyOfBytes, pinoErrorLevel, jsonBodyLimitBytes } from './app.driver.utils.js';
import { secretFailureDetail, TestRoutesModule } from './testkit/test-routes.module.js';

// nothing listens on port 1, so the real postgres probe sees a refused connection.
const noPostgresListening = { host: '127.0.0.1', port: 1, user: 'kasa', database: 'kasa', password: 'unused' };

// tags this run's connections, so dropping them can't touch other suites sharing the database.
const testApplicationName = `kasa-api-test-${randomBytes(4).toString('hex')}`;

const logLineSchema = z.looseObject({
    level: z.number(),
    msg: z.string(),
    correlationId: z.string().optional(),
    err: z.looseObject({ stack: z.string() }).optional(),
});

type LogLine = z.infer<typeof logLineSchema>;

type AppDriverState = {
    logs: LogLine[];
    extraModules: DynamicModule[];
    things: Thing[];
    poolConfig: PoolConfig;
    probe: DatabaseProbe | undefined;
    app: NestExpressApplication | undefined;
    response: Response | undefined;
};

export type AppDriver = {
    given: {
        databaseUp: () => void;
        databaseDown: () => void;
        databaseUpAnsweringAfter: (delaysMs: number[]) => void;
        liveDatabase: () => void;
        testRoutes: () => void;
        appStarted: () => Promise<void>;
    };
    when: { databaseDroppedConnections: () => Promise<void> };
    get: {
        path: (path: string) => Promise<void>;
        pathWithCorrelationId: (request: { path: string; correlationId: string }) => Promise<void>;
        pathConcurrently: (request: { path: string; correlationIds: string[] }) => Promise<void>;
        pathWithHeader: (request: { path: string; name: string; value: string }) => Promise<void>;
    };
    post: {
        json: (request: { path: string; body: object }) => Promise<void>;
        rawJson: (request: { path: string; text: string }) => Promise<void>;
        nothing: (path: string) => Promise<void>;
        thingAtSizeLimit: () => Promise<void>;
        thingOneByteOverSizeLimit: () => Promise<void>;
    };
    assert: {
        status: (expected: number) => void;
        errorBody: (expected: string | RegExp) => void;
        handlerReceived: (expected: Thing[]) => void;
        bodyDoesNotContain: (text: string) => void;
        failureLoggedWithStack: () => void;
        body: (expected: unknown) => void;
        correlationIdHeader: (expected: string | RegExp) => void;
        eachCorrelationIdLoggedOnce: (expected: { message: string; correlationIds: string[] }) => void;
        loggedWithCorrelationId: (expected: { message: string; correlationId: string }) => void;
        logged: (expected: Record<string, unknown>) => void;
        logNeverContains: (text: string) => void;
        noHeader: (name: string) => void;
        contentType: (expected: RegExp) => void;
        bodyContains: (text: string) => void;
        connectedToPostgresOnlyAs: (user: string) => Promise<void>;
    };
    stop: () => Promise<void>;
};

const initialState = (): AppDriverState => ({
    logs: [],
    extraModules: [],
    things: [],
    poolConfig: noPostgresListening,
    probe: undefined,
    app: undefined,
    response: undefined,
});

// the test's view of the api: boots the real module tree and talks to it over http.
// without a given.database* call, the real postgres probe runs against a port nothing listens on.
export const makeAppDriver = (): AppDriver => {
    const state: AppDriverState = initialState();

    // pino writes one json line per log; the test reads them back.
    const logDestination = {
        write: (line: string): void => {
            state.logs = [...state.logs, logLineSchema.parse(JSON.parse(line))];
        },
    };

    const recorder = {
        record: (thing: Thing): void => {
            state.things = [...state.things, thing];
        },
    };

    const requireApp = (): NestExpressApplication => {
        if (state.app === undefined) throw new Error('appDriver: no app — call given.appStarted() first');

        return state.app;
    };

    const requireResponse = (): Response => {
        if (state.response === undefined) throw new Error('appDriver: no response — send a request first');

        return state.response;
    };

    // one question about this run's own connections, asked as the owner: only a superuser sees everyone's.
    const asOwner = async (question: string): Promise<pg.QueryResult> => {
        const owner = new pg.Pool(toPoolConfig(process.env));
        const result = await owner.query(question, [testApplicationName]);
        await owner.end();

        return result;
    };

    const postThingOfBytes = async (bytes: number): Promise<void> => {
        state.response = await request(requireApp().getHttpServer())
            .post('/test/things')
            .set('content-type', 'application/json')
            .send(bodyOfBytes(bytes));
    };

    const compile = async (): Promise<NestExpressApplication> => {
        const appModule = AppModule.register({
            poolConfig: state.poolConfig,
            logDestination,
            whatsappSender: makeFakeWhatsappSender(),
            callerIdentity: makeHeaderCallerIdentity(),
        });
        const builder = Test.createTestingModule({
            imports: [appModule, ...state.extraModules],
        });
        const moduleRef = await (state.probe === undefined
            ? builder.compile()
            : builder.overrideProvider(DATABASE_PROBE).useValue(state.probe).compile());
        const app = moduleRef.createNestApplication<NestExpressApplication>({ bufferLogs: true });
        setUpApp(app);

        return app;
    };

    return {
        given: {
            databaseUp: () => {
                state.probe = makeFakeDatabaseProbe({ reachable: true, delaysMs: [] });
            },
            databaseDown: () => {
                state.probe = makeFakeDatabaseProbe({ reachable: false, delaysMs: [] });
            },
            databaseUpAnsweringAfter: (delaysMs) => {
                state.probe = makeFakeDatabaseProbe({ reachable: true, delaysMs });
            },
            liveDatabase: () => {
                state.poolConfig = { ...toApiPoolConfig(process.env), application_name: testApplicationName };
            },
            testRoutes: () => {
                state.extraModules = [...state.extraModules, TestRoutesModule.register({ recorder })];
            },
            appStarted: async () => {
                const app = await compile();
                state.app = app;
                await app.init();
            },
        },
        when: {
            // what a postgres restart or failover does to the api's idle pooled connections.
            databaseDroppedConnections: async () => {
                await asOwner('select pg_terminate_backend(pid) from pg_stat_activity where application_name = $1');
            },
        },
        get: {
            path: async (path) => {
                state.response = await request(requireApp().getHttpServer()).get(path);
            },
            pathWithCorrelationId: async ({ path, correlationId }) => {
                state.response = await request(requireApp().getHttpServer())
                    .get(path)
                    .set(correlationIdHeader, correlationId);
            },
            pathWithHeader: async ({ path, name, value }) => {
                state.response = await request(requireApp().getHttpServer()).get(path).set(name, value);
            },
            pathConcurrently: async ({ path, correlationIds }) => {
                const server = requireApp().getHttpServer();
                await Promise.all(
                    correlationIds.map(async (id) => request(server).get(path).set(correlationIdHeader, id)),
                );
            },
        },
        post: {
            json: async ({ path, body }) => {
                state.response = await request(requireApp().getHttpServer()).post(path).send(body);
            },
            rawJson: async ({ path, text }) => {
                state.response = await request(requireApp().getHttpServer())
                    .post(path)
                    .set('content-type', 'application/json')
                    .send(text);
            },
            nothing: async (path) => {
                state.response = await request(requireApp().getHttpServer()).post(path);
            },
            thingAtSizeLimit: async () => {
                await postThingOfBytes(jsonBodyLimitBytes);
            },
            thingOneByteOverSizeLimit: async () => {
                await postThingOfBytes(jsonBodyLimitBytes + 1);
            },
        },
        assert: {
            status: (expected) => {
                expect(requireResponse().status).toBe(expected);
            },
            // exactly one key, `error`, holding a string: the shape every non-2xx answer has.
            errorBody: (expected) => {
                expect(requireResponse().body).toEqual({
                    error: typeof expected === 'string' ? expected : expect.stringMatching(expected),
                });
            },
            handlerReceived: (expected) => {
                expect(state.things).toEqual(expected);
            },
            bodyDoesNotContain: (text) => {
                expect(requireResponse().text).not.toContain(text);
            },
            failureLoggedWithStack: () => {
                const correlationId = requireResponse().headers[correlationIdHeader];
                expect(state.logs).toContainEqual(
                    expect.objectContaining({
                        level: pinoErrorLevel,
                        correlationId,
                        err: expect.objectContaining({ stack: expect.stringContaining(secretFailureDetail) }),
                    }),
                );
            },
            body: (expected) => {
                expect(requireResponse().body).toEqual(expected);
            },
            correlationIdHeader: (expected) => {
                expect(requireResponse().headers[correlationIdHeader]).toMatch(expected);
            },
            eachCorrelationIdLoggedOnce: ({ message, correlationIds }) => {
                const logged = state.logs.filter((line) => line.msg === message).map((line) => line.correlationId);
                expect([...logged].sort()).toEqual([...correlationIds].sort());
            },
            loggedWithCorrelationId: ({ message, correlationId }) => {
                expect(state.logs).toContainEqual(expect.objectContaining({ msg: message, correlationId }));
            },
            logged: (expected) => {
                expect(state.logs).toContainEqual(expect.objectContaining(expected));
            },
            logNeverContains: (text) => {
                expect(JSON.stringify(state.logs)).not.toContain(text);
            },
            noHeader: (name) => {
                expect(requireResponse().headers).not.toHaveProperty(name);
            },
            contentType: (expected) => {
                expect(requireResponse().headers['content-type']).toMatch(expected);
            },
            bodyContains: (text) => {
                expect(requireResponse().text).toContain(text);
            },
            connectedToPostgresOnlyAs: async (user) => {
                const { rows } = await asOwner(
                    'select distinct usename as user from pg_stat_activity where application_name = $1',
                );
                expect(rows).toEqual([{ user }]);
            },
        },
        stop: async () => {
            const { app } = state;
            if (app !== undefined) await app.close();
            Object.assign(state, initialState());
        },
    };
};
