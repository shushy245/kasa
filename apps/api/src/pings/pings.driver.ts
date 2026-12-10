import pg from 'pg';
import { z } from 'zod';
import { expect } from 'vitest';
import request from 'supertest';
import type { PoolConfig } from 'pg';
import { Test } from '@nestjs/testing';
import { toPoolConfig } from '@kasa/db';
import type { Response } from 'supertest';
import type { NestExpressApplication } from '@nestjs/platform-express';

import { setUpApp } from '../app.setup.js';
import { AppModule } from '../app.module.js';
import type { SpanSummary } from './pings.driver.utils.js';
import { readTestSpanExporter } from '../testkit/test-telemetry.utils.js';
import { makeFakeWhatsappSender } from '../whatsapp/fake-whatsapp-sender.js';
import type { FakeWhatsappSender } from '../whatsapp/fake-whatsapp-sender.js';
import { isInsertSpanName, spanNames, summarizeRequestTrace, summarizeRequestTraces } from './pings.driver.utils.js';

const createdBodySchema = z.strictObject({ id: z.string(), createdAt: z.iso.datetime(), updatedAt: z.iso.datetime() });

const storedPingSchema = z.object({ text: z.string() });

const errorBodySchema = z.strictObject({ error: z.string() });

// nothing listens on port 1, so every query fails with a refused connection.
const noPostgresListening = { host: '127.0.0.1', port: 1, user: 'kasa', database: 'kasa', password: 'unused' };

type PingsDriverState = {
    sender: FakeWhatsappSender;
    poolConfig: PoolConfig;
    app: NestExpressApplication | undefined;
    response: Response | undefined;
    concurrentResponses: Response[];
};

export type PingsDriver = {
    given: { appStarted: () => Promise<void>; databaseDown: () => void; whatsappSenderFailing: () => void };
    post: {
        ping: (text: string) => Promise<void>;
        pingsConcurrently: (texts: string[]) => Promise<void>;
        emptyBody: () => Promise<void>;
    };
    assert: {
        created: () => void;
        status: (expected: number) => void;
        errorBody: (expected: string | RegExp) => void;
        pingStored: (expectedText: string) => Promise<void>;
        eachCreatedPingStored: (expectedTexts: string[]) => Promise<void>;
        tracedPingStored: (expectedText: string) => Promise<void>;
        sentTexts: (expected: string[]) => void;
        sentTextsInAnyOrder: (expected: string[]) => void;
        requestTraceHolds: (expected: Pick<SpanSummary, 'name' | 'replacedBy'>[]) => void;
        eachRequestTraceHoldsOnlyItsOwnPing: () => void;
        spanFailed: (name: string) => void;
        nothingInserted: () => void;
        nothingPublished: () => void;
    };
    stop: () => Promise<void>;
    // ends the driver's own postgres pool, once the suite is done with it.
    close: () => Promise<void>;
};

const initialState = (): PingsDriverState => ({
    sender: makeFakeWhatsappSender(),
    poolConfig: toPoolConfig(process.env),
    app: undefined,
    response: undefined,
    concurrentResponses: [],
});

// the test's view of the ping path: the real module tree against the compose postgres, a fresh fake sender per test,
// and the spans the preloaded sdk recorded (src/testkit/test-telemetry.ts).
export const makePingsDriver = (): PingsDriver => {
    const state: PingsDriverState = initialState();
    const exporter = readTestSpanExporter();
    const admin = new pg.Pool(toPoolConfig(process.env));
    const discardLogs = { write: (): void => {} };

    const requireApp = (): NestExpressApplication => {
        if (state.app === undefined) throw new Error('pingsDriver: no app — call given.appStarted() first');

        return state.app;
    };

    const requireResponse = (): Response => {
        const { response } = state;
        if (response === undefined) throw new Error('pingsDriver: no response — call post.ping() first');

        return response;
    };

    const requireCreatedId = (): string => {
        const { body } = requireResponse();

        return createdBodySchema.parse(body).id;
    };

    const readStoredTexts = async (ids: string[]): Promise<string[]> => {
        const { rows } = await admin.query('select text from ping where id = any($1)', [ids]);

        return z
            .array(storedPingSchema)
            .parse(rows)
            .map(({ text }) => text);
    };

    const recordedSpanNames = (): string[] => spanNames(exporter.getFinishedSpans());

    return {
        given: {
            appStarted: async () => {
                const moduleRef = await Test.createTestingModule({
                    imports: [
                        AppModule.register({
                            poolConfig: state.poolConfig,
                            logDestination: discardLogs,
                            whatsappSender: state.sender,
                        }),
                    ],
                }).compile();
                const app = moduleRef.createNestApplication<NestExpressApplication>({ bufferLogs: true });
                setUpApp(app);
                await app.init();
                state.app = app;
                exporter.reset();
            },
            databaseDown: () => {
                state.poolConfig = noPostgresListening;
            },
            whatsappSenderFailing: () => {
                const { sender } = state;
                sender.startFailing();
            },
        },
        post: {
            ping: async (text) => {
                state.response = await request(requireApp().getHttpServer()).post('/pings').send({ text });
            },
            pingsConcurrently: async (texts) => {
                const server = requireApp().getHttpServer();
                state.concurrentResponses = await Promise.all(
                    texts.map(async (text) => request(server).post('/pings').send({ text })),
                );
            },
            emptyBody: async () => {
                state.response = await request(requireApp().getHttpServer()).post('/pings');
            },
        },
        assert: {
            created: () => {
                const { status, body } = requireResponse();
                expect(status).toBe(201);
                expect(createdBodySchema.parse(body)).toMatchObject({
                    id: expect.stringMatching(/^png-[0-9A-Za-z]{20}$/),
                });
            },
            status: (expected) => {
                expect(requireResponse().status).toBe(expected);
            },
            errorBody: (expected) => {
                const { body } = requireResponse();
                expect(errorBodySchema.parse(body)).toEqual({
                    error: typeof expected === 'string' ? expected : expect.stringMatching(expected),
                });
            },
            eachCreatedPingStored: async (expectedTexts) => {
                const ids = state.concurrentResponses.map(({ body }) => createdBodySchema.parse(body).id);
                expect([...(await readStoredTexts(ids))].sort()).toEqual([...expectedTexts].sort());
            },
            tracedPingStored: async (expectedText) => {
                const pingIds = summarizeRequestTrace(exporter.getFinishedSpans())
                    .map(({ pingId }) => pingId)
                    .filter((pingId) => typeof pingId === 'string');
                expect(pingIds).toHaveLength(1);
                expect(await readStoredTexts(pingIds)).toEqual([expectedText]);
            },
            pingStored: async (expectedText) => {
                const { rows } = await admin.query('select text from ping where id = $1', [requireCreatedId()]);
                expect(z.array(storedPingSchema).parse(rows)).toEqual([{ text: expectedText }]);
            },
            sentTexts: (expected) => {
                const { sender } = state;
                expect(sender.sentTexts()).toEqual(expected);
            },
            sentTextsInAnyOrder: (expected) => {
                const { sender } = state;
                expect([...sender.sentTexts()].sort()).toEqual([...expected].sort());
            },
            eachRequestTraceHoldsOnlyItsOwnPing: () => {
                const createdIds = state.concurrentResponses.map(({ body }) => createdBodySchema.parse(body).id);
                const traces = summarizeRequestTraces(exporter.getFinishedSpans());
                expect(traces).toHaveLength(createdIds.length);
                const tracedIds = traces.map((trace) =>
                    trace.filter(({ name }) => name === 'PingWorker.handle').map(({ pingId }) => pingId),
                );
                expect([...tracedIds].sort()).toEqual(createdIds.map((id) => [id]).sort());
                traces.forEach((trace) => {
                    expect(trace.filter(({ name }) => name === 'WhatsappSender.send')).toHaveLength(1);
                });
            },
            spanFailed: (name) => {
                expect(summarizeRequestTrace(exporter.getFinishedSpans())).toContainEqual(
                    expect.objectContaining({ name, failed: true }),
                );
            },
            nothingInserted: () => {
                expect(recordedSpanNames().filter(isInsertSpanName)).toEqual([]);
            },
            nothingPublished: () => {
                expect(recordedSpanNames()).not.toContain('PingPublisher.publish');
            },
            requestTraceHolds: (expected) => {
                expect(summarizeRequestTrace(exporter.getFinishedSpans())).toEqual(
                    expect.arrayContaining(expected.map((span) => expect.objectContaining(span))),
                );
            },
        },
        stop: async () => {
            const { app } = state;
            if (app !== undefined) await app.close();
            Object.assign(state, initialState());
        },
        close: async () => {
            await admin.end();
        },
    };
};
