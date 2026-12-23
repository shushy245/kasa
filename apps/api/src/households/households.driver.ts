import pg from 'pg';
import { z } from 'zod';
import { expect } from 'vitest';
import request from 'supertest';
import type { PoolConfig } from 'pg';
import { Test } from '@nestjs/testing';
import type { Response } from 'supertest';
import { HouseholdRole, toPoolConfig } from '@kasa/db';
import { generateUniqueId, isUniqueId } from '@kasa/ids';
import type { NestExpressApplication } from '@nestjs/platform-express';

import { setUpApp } from '../app.setup.js';
import { AppModule } from '../app.module.js';
import { toApiPoolConfig } from '../config.utils.js';
import type { SpanSummary } from './households.driver.utils.js';
import { readTestSpanExporter } from '../testkit/test-telemetry.utils.js';
import { makeFakeWhatsappSender } from '../whatsapp/fake-whatsapp-sender.js';
import type { FakeWhatsappSender } from '../whatsapp/fake-whatsapp-sender.js';
import { callerHeader, makeHeaderCallerIdentity } from '../identity/header-caller-identity.js';
import {
    isInsertSpanName,
    spanNames,
    summarizeRequestTrace,
    summarizeRequestTraces,
} from './households.driver.utils.js';

const createdBodySchema = z.strictObject({ id: z.string(), createdAt: z.string(), updatedAt: z.string() });

const storedHouseholdSchema = z.object({ city_id: z.string() });

// postgres answers null for "no seat"; the test speaks undefined, like the rest of the code.
const storedMembershipSchema = z
    .object({
        member_id: z.string(),
        role: z.string(),
        seat: z
            .number()
            .nullable()
            .transform((seat) => seat ?? undefined),
        is_poster: z.boolean(),
    })
    .transform(({ member_id, role, seat, is_poster }) => ({ memberId: member_id, role, seat, isPoster: is_poster }));

const errorBodySchema = z.strictObject({ error: z.string() });

// nothing listens on port 1, so every query fails with a refused connection.
const noPostgresListening = { host: '127.0.0.1', port: 1, user: 'kasa', database: 'kasa', password: 'unused' };

type Caller = { memberId: string; cityId: string };

type ExpectedMember = { name: string; role: string; seat: number | undefined; isPoster: boolean };

type Stranger = 'no caller' | 'a malformed caller' | 'a caller nobody knows';

// what each stranger sends as their identity. the last one is a real-looking id with no member behind it.
const strangerHeadersMap: Record<Stranger, () => Record<string, string>> = {
    'no caller': () => ({}),
    'a malformed caller': () => ({ [callerHeader]: 'mem-1' }),
    'a caller nobody knows': () => ({ [callerHeader]: generateUniqueId('mem') }),
};

type HouseholdsDriverState = {
    sender: FakeWhatsappSender;
    poolConfig: PoolConfig;
    callers: Map<string, Caller>;
    app: NestExpressApplication | undefined;
    responses: Response[];
};

export type HouseholdsDriver = {
    given: {
        members: (names: string[]) => Promise<void>;
        appStarted: () => Promise<void>;
        databaseDown: () => void;
        whatsappSenderFailing: () => void;
    };
    post: {
        householdAs: (request: { caller: string; posterRole: string }) => Promise<void>;
        householdsConcurrentlyAs: (callers: string[]) => Promise<void>;
        householdAsStranger: (stranger: Stranger) => Promise<void>;
        emptyBodyAs: (caller: string) => Promise<void>;
        emptyBodyWithNoCaller: () => Promise<void>;
    };
    assert: {
        created: () => void;
        status: (expected: number) => void;
        errorBody: (expected: string | RegExp) => void;
        householdStoredInCityOf: (name: string) => Promise<void>;
        onlyMember: (expected: ExpectedMember) => Promise<void>;
        answeredTimesMatchStoredOnes: () => Promise<void>;
        eachCallerPostedOnlyTheirOwn: (names: string[]) => Promise<void>;
        tracedHouseholdStored: () => Promise<void>;
        oneMessageSentPerHousehold: () => void;
        sentTexts: (expected: string[]) => void;
        requestTraceHolds: (expected: Pick<SpanSummary, 'name' | 'replacedBy'>[]) => void;
        eachRequestTraceHoldsOnlyItsOwnHousehold: () => void;
        spanFailed: (name: string) => void;
        nothingInserted: () => void;
        nothingPublished: () => void;
    };
    stop: () => Promise<void>;
    // ends the driver's own postgres pool, once the suite is done with it.
    close: () => Promise<void>;
};

const initialState = (): HouseholdsDriverState => ({
    sender: makeFakeWhatsappSender(),
    poolConfig: toApiPoolConfig(process.env),
    callers: new Map(),
    app: undefined,
    responses: [],
});

// the test's view of creating a household: the real module tree against the compose postgres, a fresh fake sender per
// test, and the spans the preloaded sdk recorded (src/testkit/test-telemetry.ts). the app starts with the same pool
// settings main.ts uses, so its row rules are the real ones. the owner's pool only seeds rows and reads back what was
// stored.
export const makeHouseholdsDriver = (): HouseholdsDriver => {
    const state: HouseholdsDriverState = initialState();
    const exporter = readTestSpanExporter();
    const owner = new pg.Pool(toPoolConfig(process.env));
    const discardLogs = { write: (): void => {} };

    const requireApp = (): NestExpressApplication => {
        if (state.app === undefined) throw new Error('householdsDriver: no app — call given.appStarted() first');

        return state.app;
    };

    const callerNamed = (name: string): Caller => {
        const caller = state.callers.get(name);
        if (caller === undefined) throw new Error(`householdsDriver: no member ${name} — call given.members() first`);

        return caller;
    };

    const requireResponse = (): Response => {
        const [response] = state.responses;
        if (response === undefined) throw new Error('householdsDriver: no response — call a post method first');

        return response;
    };

    const createdIds = (): string[] => state.responses.map(({ body }) => createdBodySchema.parse(body).id);

    const requireCreatedId = (): string => {
        const { body } = requireResponse();

        return createdBodySchema.parse(body).id;
    };

    const send = async ({ headers, body }: { headers: Record<string, string>; body?: object }): Promise<Response> => {
        const posting = request(requireApp().getHttpServer()).post('/households').set(headers);

        return body === undefined ? posting : posting.send(body);
    };

    const headersOf = (name: string): Record<string, string> => ({ [callerHeader]: callerNamed(name).memberId });

    const recordedSpanNames = (): string[] => spanNames(exporter.getFinishedSpans());

    return {
        given: {
            members: async (names) => {
                const callers = names.map((name): [string, Caller] => [
                    name,
                    { memberId: generateUniqueId('mem'), cityId: generateUniqueId('cty') },
                ]);
                state.callers = new Map(callers);
                await Promise.all(
                    callers.map(async ([, { memberId, cityId }]) => {
                        await owner.query('insert into city (id, name) values ($1, $1)', [cityId]);
                        await owner.query('insert into member (id, city_id) values ($1, $2)', [memberId, cityId]);
                    }),
                );
            },
            appStarted: async () => {
                const moduleRef = await Test.createTestingModule({
                    imports: [
                        AppModule.register({
                            poolConfig: state.poolConfig,
                            logDestination: discardLogs,
                            whatsappSender: state.sender,
                            callerIdentity: makeHeaderCallerIdentity(),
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
            householdAs: async ({ caller, posterRole }) => {
                state.responses = [await send({ headers: headersOf(caller), body: { posterRole } })];
            },
            householdsConcurrentlyAs: async (callers) => {
                state.responses = await Promise.all(
                    callers.map(async (caller) =>
                        send({ headers: headersOf(caller), body: { posterRole: HouseholdRole.Leaver } }),
                    ),
                );
            },
            householdAsStranger: async (stranger) => {
                state.responses = [
                    await send({
                        headers: strangerHeadersMap[stranger](),
                        body: { posterRole: HouseholdRole.Leaver },
                    }),
                ];
            },
            emptyBodyAs: async (caller) => {
                state.responses = [await send({ headers: headersOf(caller) })];
            },
            emptyBodyWithNoCaller: async () => {
                state.responses = [await send({ headers: {} })];
            },
        },
        assert: {
            created: () => {
                const { status, body } = requireResponse();
                expect(status).toBe(201);
                const { id } = createdBodySchema.parse(body);
                expect({ id, isHouseholdId: isUniqueId({ prefix: 'hh', value: id }) }).toEqual({
                    id,
                    isHouseholdId: true,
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
            householdStoredInCityOf: async (name) => {
                const { rows } = await owner.query('select city_id from household where id = $1', [requireCreatedId()]);
                expect(z.array(storedHouseholdSchema).parse(rows)).toEqual([{ city_id: callerNamed(name).cityId }]);
            },
            onlyMember: async ({ name, ...expected }) => {
                const { rows } = await owner.query(
                    'select member_id, role, seat, is_poster from household_member where household_id = $1',
                    [requireCreatedId()],
                );
                expect(z.array(storedMembershipSchema).parse(rows)).toEqual([
                    { memberId: callerNamed(name).memberId, ...expected },
                ]);
            },
            // postgres compares the answered text with its own column, so a lost decimal shows.
            answeredTimesMatchStoredOnes: async () => {
                const { body } = requireResponse();
                const { id, createdAt, updatedAt } = createdBodySchema.parse(body);
                const { rows } = await owner.query(
                    `select created_at = $2::timestamptz as created, updated_at = $3::timestamptz as updated
                     from household where id = $1`,
                    [id, createdAt, updatedAt],
                );
                expect(rows).toEqual([{ created: true, updated: true }]);
            },
            eachCallerPostedOnlyTheirOwn: async (names) => {
                const { rows } = await owner.query(
                    'select household_id, member_id from household_member where household_id = any($1)',
                    [createdIds()],
                );
                const expected = names.map((name, position) => ({
                    household_id: createdIds()[position],
                    member_id: callerNamed(name).memberId,
                }));
                expect(rows).toHaveLength(expected.length);
                expect(rows).toEqual(expect.arrayContaining(expected));
            },
            tracedHouseholdStored: async () => {
                const tracedIds = summarizeRequestTrace(exporter.getFinishedSpans())
                    .map(({ householdId }) => householdId)
                    .filter((householdId) => typeof householdId === 'string');
                expect(tracedIds).toHaveLength(1);
                const { rows } = await owner.query(
                    'select household_id from household_member where household_id = $1',
                    [tracedIds[0]],
                );
                expect(rows).toHaveLength(1);
            },
            oneMessageSentPerHousehold: () => {
                const { sender } = state;
                const ids = createdIds();
                expect(sender.sentTexts()).toHaveLength(ids.length);
                expect(sender.sentTexts()).toEqual(
                    expect.arrayContaining(ids.map((id) => expect.stringContaining(id))),
                );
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
            eachRequestTraceHoldsOnlyItsOwnHousehold: () => {
                const ids = createdIds();
                const traces = summarizeRequestTraces(exporter.getFinishedSpans());
                expect(traces).toHaveLength(ids.length);
                const tracedIds = traces.map((trace) =>
                    trace.filter(({ name }) => name === 'HouseholdWorker.handle').map(({ householdId }) => householdId),
                );
                expect([...tracedIds].sort()).toEqual(ids.map((id) => [id]).sort());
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
                expect(recordedSpanNames()).not.toContain('HouseholdPublisher.publish');
            },
        },
        stop: async () => {
            const { app } = state;
            if (app !== undefined) await app.close();
            Object.assign(state, initialState());
        },
        close: async () => {
            await owner.end();
        },
    };
};
