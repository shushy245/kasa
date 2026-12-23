import pg from 'pg';
import { z } from 'zod';
import { expect } from 'vitest';
import { sql } from 'drizzle-orm';
import type { PoolConfig } from 'pg';
import { generateUniqueId } from '@kasa/ids';
import { setTimeout } from 'node:timers/promises';
import { household, member, toApiUserPoolConfig, toPoolConfig } from '@kasa/db';

import { toApiPoolConfig } from '../config.utils.js';
import { makeMemberDatabase } from './member-database.js';
import type { MemberDatabase } from './member-database.js';
import type { MemberId } from '../identity/member-id.utils.js';
import { memberIdSchema } from '../identity/member-id.utils.js';

type MemberDatabaseDriverState = {
    pool: pg.Pool | undefined;
    poolConfig: PoolConfig;
    cityId: string;
    members: Map<string, MemberId>;
    seen: string[][];
    error: unknown;
    pidUsed: number | undefined;
};

export type MemberDatabaseDriver = {
    given: { members: (names: string[]) => Promise<void>; clientGivesUpAfterMillis: (millis: number) => void };
    when: {
        readsMembersAs: (name: string) => Promise<void>;
        readsMembersAtOnceAs: (names: string[]) => Promise<void>;
        createsHouseholdThenFailsAs: (name: string) => Promise<void>;
        sleepsAs: (request: { member: string; seconds: number }) => Promise<void>;
        losesConnectionHalfwayAs: (name: string) => Promise<void>;
    };
    assert: {
        saw: (expected: string[][]) => void;
        failed: () => void;
        failedWith: (message: string) => void;
        noHouseholdStored: () => Promise<void>;
        connectionKept: () => Promise<void>;
        connectionReplaced: () => Promise<void>;
        connectionHoldsNoIdentity: () => Promise<void>;
    };
    stop: () => Promise<void>;
    // ends the driver's own owner pool, once the suite is done with it.
    close: () => Promise<void>;
};

const connectionSchema = z.object({ pid: z.number(), identity: z.string().nullable() });

const pidRowsSchema = z.array(z.object({ pid: z.number() })).length(1);

// the api's real settings, logged in as its own user, on a single connection.
const initialPoolConfig = (): PoolConfig => ({
    ...toApiPoolConfig(process.env),
    ...toApiUserPoolConfig(process.env),
    max: 1,
});

const initialState = (): MemberDatabaseDriverState => ({
    pool: undefined,
    poolConfig: initialPoolConfig(),
    cityId: generateUniqueId('cty'),
    members: new Map(),
    seen: [],
    error: undefined,
    pidUsed: undefined,
});

export const makeMemberDatabaseDriver = (): MemberDatabaseDriver => {
    const state: MemberDatabaseDriverState = initialState();
    const owner = new pg.Pool(toPoolConfig(process.env));

    const pool = (): pg.Pool => {
        const existing = state.pool;
        if (existing !== undefined) return existing;
        const opened = new pg.Pool(state.poolConfig);
        // the api's own pool listens the same way (database.module.ts).
        opened.on('error', () => {});
        state.pool = opened;

        return opened;
    };

    const database = (): MemberDatabase => makeMemberDatabase({ pool: pool() });

    const idOf = (name: string): MemberId => {
        const id = state.members.get(name);
        if (id === undefined) throw new Error(`memberDatabaseDriver: no member ${name} — call given.members() first`);

        return id;
    };

    const nameOf = (id: string): string => {
        const [name] = [...state.members].find(([, memberId]) => memberId === id) ?? [`stranger ${id}`];

        return name;
    };

    const readMembers = async (name: string): Promise<string[]> =>
        database().run({
            memberId: idOf(name),
            work: async (transaction) => {
                const rows = await transaction.select({ id: member.id }).from(member);

                return rows.map(({ id }) => nameOf(id));
            },
        });

    const readConnection = async (): Promise<z.infer<typeof connectionSchema>> => {
        const { rows } = await pool().query(
            `select pg_backend_pid() as pid, nullif(current_setting('app.member_id', true), '') as identity`,
        );

        return connectionSchema.parse(rows[0]);
    };

    // remembers which connection the run is about to use, then keeps whatever error the run ends with.
    const attempt = async (run: () => Promise<unknown>): Promise<void> => {
        state.pidUsed = (await readConnection()).pid;
        state.error = await run().then(
            () => undefined,
            (error: unknown) => error,
        );
    };

    return {
        given: {
            members: async (names) => {
                state.members = new Map(names.map((name) => [name, memberIdSchema.parse(generateUniqueId('mem'))]));
                await owner.query('insert into city (id, name) values ($1, $1)', [state.cityId]);
                await owner.query('insert into member (id, city_id) select unnest($1::text[]), $2', [
                    [...state.members.values()],
                    state.cityId,
                ]);
            },
            clientGivesUpAfterMillis: (millis) => {
                state.poolConfig = { ...state.poolConfig, query_timeout: millis };
            },
        },
        when: {
            readsMembersAs: async (name) => {
                await attempt(async () => {
                    state.seen = [await readMembers(name)];
                });
            },
            readsMembersAtOnceAs: async (names) => {
                state.seen = await Promise.all(names.map(readMembers));
            },
            createsHouseholdThenFailsAs: async (name) => {
                await attempt(async () =>
                    database().run({
                        memberId: idOf(name),
                        work: async (transaction) => {
                            await transaction
                                .insert(household)
                                .values({ id: generateUniqueId('hh'), cityId: state.cityId });
                            throw new Error('the work failed');
                        },
                    }),
                );
            },
            sleepsAs: async ({ member: name, seconds }) => {
                await attempt(async () =>
                    database().run({
                        memberId: idOf(name),
                        work: async (transaction) => transaction.execute(sql`select pg_sleep(${seconds})`),
                    }),
                );
            },
            // the connection dies between two queries, when nothing is waiting on it to hear about it.
            losesConnectionHalfwayAs: async (name) => {
                await attempt(async () =>
                    database().run({
                        memberId: idOf(name),
                        work: async (transaction) => {
                            const { rows } = await transaction.execute(sql`select pg_backend_pid() as pid`);
                            const [row] = pidRowsSchema.parse(rows);
                            await owner.query('select pg_terminate_backend($1)', [row === undefined ? 0 : row.pid]);
                            await setTimeout(100);
                            await transaction.execute(sql`select 1`);
                        },
                    }),
                );
            },
        },
        assert: {
            saw: (expected) => {
                expect(state.error).toBeUndefined();
                expect(state.seen).toEqual(expected);
            },
            failed: () => {
                expect(state.error).toBeInstanceOf(Error);
            },
            failedWith: (message) => {
                expect(state.error).toEqual(new Error(message));
            },
            noHouseholdStored: async () => {
                const { rows } = await owner.query('select id from household where city_id = $1', [state.cityId]);
                expect(rows).toEqual([]);
            },
            connectionKept: async () => {
                expect((await readConnection()).pid).toBe(state.pidUsed);
            },
            connectionReplaced: async () => {
                expect((await readConnection()).pid).not.toBe(state.pidUsed);
            },
            connectionHoldsNoIdentity: async () => {
                expect((await readConnection()).identity).toBeNull();
            },
        },
        stop: async () => {
            const { pool: opened } = state;
            if (opened !== undefined) await opened.end();
            Object.assign(state, initialState());
        },
        close: async () => {
            await owner.end();
        },
    };
};
