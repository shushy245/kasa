import pg from 'pg';
import { z } from 'zod';
import { expect } from 'vitest';
import request from 'supertest';
import type { PoolConfig } from 'pg';
import { Test } from '@nestjs/testing';
import { toPoolConfig } from '@kasa/db';
import { randomBytes } from 'node:crypto';
import type { Response } from 'supertest';
import type { INestApplication } from '@nestjs/common';

import { setUpApp } from './app.setup.js';
import { AppModule } from './app.module.js';
import { DATABASE_PROBE } from './health/database-probe.port.js';
import type { DatabaseProbe } from './health/database-probe.port.js';
import { correlationIdHeader } from './logging/correlation-id.utils.js';
import { makeFakeDatabaseProbe } from './testkit/fake-database-probe.js';

// nothing listens on port 1, so the real postgres probe sees a refused connection.
const noPostgresListening = { host: '127.0.0.1', port: 1, user: 'kasa', database: 'kasa', password: 'unused' };

// tags this run's connections, so dropping them can't touch other suites sharing the database.
const testApplicationName = `kasa-api-test-${randomBytes(4).toString('hex')}`;

const logLineSchema = z.looseObject({ msg: z.string(), correlationId: z.string().optional() });

type LogLine = z.infer<typeof logLineSchema>;

type AppDriverState = {
    logs: LogLine[];
    poolConfig: PoolConfig;
    probe: DatabaseProbe | undefined;
    app: INestApplication | undefined;
    response: Response | undefined;
};

export type AppDriver = {
    given: {
        databaseUp: () => void;
        databaseDown: () => void;
        databaseUpAnsweringAfter: (delaysMs: number[]) => void;
        liveDatabase: () => void;
        appStarted: () => Promise<void>;
    };
    when: { databaseDroppedConnections: () => Promise<void> };
    get: {
        path: (path: string) => Promise<void>;
        pathWithCorrelationId: (request: { path: string; correlationId: string }) => Promise<void>;
        pathConcurrently: (request: { path: string; correlationIds: string[] }) => Promise<void>;
    };
    assert: {
        status: (expected: number) => void;
        body: (expected: unknown) => void;
        correlationIdHeader: (expected: string | RegExp) => void;
        eachCorrelationIdLoggedOnce: (expected: { message: string; correlationIds: string[] }) => void;
        loggedWithCorrelationId: (expected: { message: string; correlationId: string }) => void;
    };
    stop: () => Promise<void>;
};

const initialState = (): AppDriverState => ({
    logs: [],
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

    const requireApp = (): INestApplication => {
        if (state.app === undefined) throw new Error('appDriver: no app — call given.appStarted() first');

        return state.app;
    };

    const requireResponse = (): Response => {
        if (state.response === undefined) throw new Error('appDriver: no response — send a request first');

        return state.response;
    };

    const compile = async (): Promise<INestApplication> => {
        const builder = Test.createTestingModule({
            imports: [AppModule.register({ poolConfig: state.poolConfig, logDestination })],
        });
        const moduleRef = await (state.probe === undefined
            ? builder.compile()
            : builder.overrideProvider(DATABASE_PROBE).useValue(state.probe).compile());
        const app = moduleRef.createNestApplication({ bufferLogs: true });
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
                state.poolConfig = { ...toPoolConfig(process.env), application_name: testApplicationName };
            },
            appStarted: async () => {
                state.app = await compile();
                await state.app.init();
            },
        },
        when: {
            // what a postgres restart or failover does to the api's idle pooled connections.
            databaseDroppedConnections: async () => {
                const admin = new pg.Pool(toPoolConfig(process.env));
                await admin.query(
                    'select pg_terminate_backend(pid) from pg_stat_activity where application_name = $1',
                    [testApplicationName],
                );
                await admin.end();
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
            pathConcurrently: async ({ path, correlationIds }) => {
                const server = requireApp().getHttpServer();
                await Promise.all(
                    correlationIds.map(async (id) => request(server).get(path).set(correlationIdHeader, id)),
                );
            },
        },
        assert: {
            status: (expected) => {
                expect(requireResponse().status).toBe(expected);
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
        },
        stop: async () => {
            if (state.app !== undefined) await state.app.close();
            Object.assign(state, initialState());
        },
    };
};
