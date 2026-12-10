import pg from 'pg';
import { z } from 'zod';
import { expect } from 'vitest';
import request from 'supertest';
import { Test } from '@nestjs/testing';
import { toPoolConfig } from '@kasa/db';
import type { Response } from 'supertest';
import type { NestExpressApplication } from '@nestjs/platform-express';

import { setUpApp } from '../app.setup.js';
import { AppModule } from '../app.module.js';
import type { SpanSummary } from './pings.driver.utils.js';
import { summarizeRequestTrace } from './pings.driver.utils.js';
import { readTestSpanExporter } from '../testkit/test-telemetry.utils.js';
import { makeFakeWhatsappSender } from '../whatsapp/fake-whatsapp-sender.js';
import type { FakeWhatsappSender } from '../whatsapp/fake-whatsapp-sender.js';

const createdBodySchema = z.strictObject({ id: z.string(), createdAt: z.iso.datetime(), updatedAt: z.iso.datetime() });

const storedPingSchema = z.object({ text: z.string() });

type PingsDriverState = {
    sender: FakeWhatsappSender;
    app: NestExpressApplication | undefined;
    response: Response | undefined;
};

export type PingsDriver = {
    given: { appStarted: () => Promise<void> };
    post: { ping: (text: string) => Promise<void> };
    assert: {
        created: () => void;
        pingStored: (expectedText: string) => Promise<void>;
        sentTexts: (expected: string[]) => void;
        requestTraceHolds: (expected: SpanSummary[]) => void;
    };
    stop: () => Promise<void>;
    // ends the driver's own postgres pool, once the suite is done with it.
    close: () => Promise<void>;
};

const initialState = (): PingsDriverState => ({
    sender: makeFakeWhatsappSender(),
    app: undefined,
    response: undefined,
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

    return {
        given: {
            appStarted: async () => {
                const moduleRef = await Test.createTestingModule({
                    imports: [
                        AppModule.register({
                            poolConfig: toPoolConfig(process.env),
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
        },
        post: {
            ping: async (text) => {
                state.response = await request(requireApp().getHttpServer()).post('/pings').send({ text });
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
            pingStored: async (expectedText) => {
                const { rows } = await admin.query('select text from ping where id = $1', [requireCreatedId()]);
                expect(z.array(storedPingSchema).parse(rows)).toEqual([{ text: expectedText }]);
            },
            sentTexts: (expected) => {
                const { sender } = state;
                expect(sender.sentTexts()).toEqual(expected);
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
