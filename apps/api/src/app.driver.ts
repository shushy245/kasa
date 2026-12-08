import pg from 'pg';
import { expect } from 'vitest';
import request from 'supertest';
import type { PoolConfig } from 'pg';
import { Test } from '@nestjs/testing';
import { toPoolConfig } from '@kasa/db';
import { randomBytes } from 'node:crypto';
import type { Response } from 'supertest';
import type { INestApplication } from '@nestjs/common';

import { AppModule } from './app.module.js';
import { DATABASE_PROBE } from './health/database-probe.port.js';
import type { DatabaseProbe } from './health/database-probe.port.js';
import { makeFakeDatabaseProbe } from './testkit/fake-database-probe.js';

// nothing listens on port 1, so the real postgres probe sees a refused connection.
const noPostgresListening = { host: '127.0.0.1', port: 1, user: 'kasa', database: 'kasa', password: 'unused' };

// tags this run's connections, so dropping them can't touch other suites sharing the database.
const testApplicationName = `kasa-api-test-${randomBytes(4).toString('hex')}`;

type AppDriverState = {
    poolConfig: PoolConfig;
    probe: DatabaseProbe | undefined;
    app: INestApplication | undefined;
    response: Response | undefined;
};

export type AppDriver = {
    given: {
        databaseUp: () => void;
        databaseDown: () => void;
        liveDatabase: () => void;
        appStarted: () => Promise<void>;
    };
    when: { databaseDroppedConnections: () => Promise<void> };
    get: { path: (path: string) => Promise<void> };
    assert: { status: (expected: number) => void; body: (expected: unknown) => void };
    stop: () => Promise<void>;
};

// the test's view of the api: boots the real module tree and talks to it over http.
// without a given.database* call, the real postgres probe runs against a port nothing listens on.
export const makeAppDriver = (): AppDriver => {
    const state: AppDriverState = {
        poolConfig: noPostgresListening,
        probe: undefined,
        app: undefined,
        response: undefined,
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
            imports: [AppModule.register({ poolConfig: state.poolConfig })],
        });
        const moduleRef = await (state.probe === undefined
            ? builder.compile()
            : builder.overrideProvider(DATABASE_PROBE).useValue(state.probe).compile());

        return moduleRef.createNestApplication();
    };

    return {
        given: {
            databaseUp: () => {
                state.probe = makeFakeDatabaseProbe({ reachable: true });
            },
            databaseDown: () => {
                state.probe = makeFakeDatabaseProbe({ reachable: false });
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
                    `select pg_terminate_backend(pid) from pg_stat_activity
                     where application_name = $1`,
                    [testApplicationName],
                );
                await admin.end();
            },
        },
        get: {
            path: async (path) => {
                state.response = await request(requireApp().getHttpServer()).get(path);
            },
        },
        assert: {
            status: (expected) => {
                expect(requireResponse().status).toBe(expected);
            },
            body: (expected) => {
                expect(requireResponse().body).toEqual(expected);
            },
        },
        stop: async () => {
            if (state.app === undefined) return;
            await state.app.close();
            state.app = undefined;
            state.probe = undefined;
            state.poolConfig = noPostgresListening;
        },
    };
};
