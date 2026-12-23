import pg from 'pg';
import { z } from 'zod';
import { expect } from 'vitest';

import { migrationsFolder, runMigrations } from './migrate.js';
import { findUnguardedTables } from './testkit/unguarded-tables.js';
import type { ScratchDatabase } from './testkit/scratch-database.js';
import { createScratchDatabase } from './testkit/scratch-database.js';

type MemberTable = 'member' | 'household' | 'household_member' | 'viewing';

type Caller = string | undefined;

type Row = { household: string; member: string; role: 'stayer' | 'leaver'; seat: number | undefined };

type Viewing = { viewing: string; household: string; finder: string };

type Statement = { text: string; values: (string | number | boolean | undefined)[] };

type Outcome = { kind: 'accepted' } | { kind: 'refused'; code: string; constraint: string | undefined };

export type RowRulesDriver = {
    start: () => Promise<void>;
    given: {
        members: (names: string[]) => Promise<void>;
        emptyHousehold: (household: string) => Promise<void>;
        // the poster is the leaver, so all three seats stay free.
        householdOf: (request: { household: string; poster: string }) => Promise<void>;
        stayer: (request: { household: string; member: string; seat: number }) => Promise<void>;
        viewing: (request: Viewing) => Promise<void>;
        movedToAnotherCity: (member: string) => Promise<void>;
        forgottenTable: () => Promise<void>;
        forgottenTableWithRuleButNoCity: () => Promise<void>;
    };
    when: {
        reads: (request: { caller: Caller; table: MemberTable }) => Promise<void>;
        readsEveryMemberTableAnonymously: () => Promise<void>;
        createsHousehold: (request: { caller: Caller; household: string }) => Promise<void>;
        createsHouseholdInAnotherCity: (request: { caller: Caller; household: string }) => Promise<void>;
        addsPoster: (request: { caller: Caller; household: string; member: string }) => Promise<void>;
        addsSelfAsStayer: (request: { caller: string; household: string }) => Promise<void>;
        addsViewing: (request: Viewing & { caller: string }) => Promise<void>;
        triesToChangeOrDeleteEveryRow: (caller: string) => Promise<void>;
        rowStored: (row: Row) => Promise<void>;
        rowStoredWithAnotherCity: (request: { household: string; member: string }) => Promise<void>;
        viewingStoredWithAnotherCity: (request: Viewing) => Promise<void>;
    };
    assert: {
        saw: (names: string[]) => void;
        sawNothingAnywhere: () => void;
        accepted: () => void;
        refusedByRowRule: () => void;
        refusedBy: (constraint: string) => void;
        lackedPermission: () => void;
        everyAttemptLackedPermission: () => void;
        unguardedTables: (expected: string[]) => Promise<void>;
    };
    reset: () => Promise<void>;
    stop: () => Promise<void>;
};

const memberTables: MemberTable[] = ['member', 'household', 'household_member', 'viewing'];

// the column that says whose row it is.
const nameColumnMap: Record<MemberTable, string> = {
    member: 'id',
    household: 'id',
    household_member: 'member_id',
    viewing: 'id',
};

// postgres's code for both "no grant" and "a row rule said no"; the message tells them apart.
const insufficientPrivilege = '42501';

const databaseErrorSchema = z.object({ code: z.string(), message: z.string(), constraint: z.string().optional() });

const nameRowsSchema = z.array(z.object({ name: z.string() }));

const homeCity = 'tel-aviv';
const otherCity = 'beersheba';

type State = { database: ScratchDatabase | undefined; api: pg.Pool | undefined; seen: string[][]; outcomes: Outcome[] };

// one migrated throwaway database per suite, emptied between tests. ids are plain names, so a failure reads itself.
export const makeRowRulesDriver = (): RowRulesDriver => {
    const state: State = { database: undefined, api: undefined, seen: [], outcomes: [] };

    const owner = (): pg.Pool => {
        const { database } = state;
        if (database === undefined) throw new Error('rowRulesDriver: no database — call start() first');

        return database.pool;
    };

    const api = (): pg.Pool => {
        if (state.api === undefined) throw new Error('rowRulesDriver: no api pool — call start() first');

        return state.api;
    };

    // one transaction that says who is asking, or says nothing, exactly as a request does (adr 0009).
    const asCaller = async <Result>({
        caller,
        work,
    }: {
        caller: Caller;
        work: (client: pg.PoolClient) => Promise<Result>;
    }): Promise<Result> => {
        const client = await api().connect();
        try {
            await client.query('begin');
            if (caller !== undefined) await client.query(`select set_config('app.member_id', $1, true)`, [caller]);
            const result = await work(client);
            await client.query('commit');

            return result;
        } catch (error) {
            await client.query('rollback');
            throw error;
        } finally {
            client.release();
        }
    };

    const readNames = async ({ caller, table }: { caller: Caller; table: MemberTable }): Promise<string[]> =>
        asCaller({
            caller,
            work: async (client) => {
                const { rows } = await client.query(`select ${nameColumnMap[table]} as name from ${table} order by 1`);

                return nameRowsSchema.parse(rows).map(({ name }) => name);
            },
        });

    const record = async (attempt: () => Promise<unknown>): Promise<void> => {
        const outcome = await attempt().then(
            (): Outcome => ({ kind: 'accepted' }),
            (error: unknown): Outcome => {
                const { code, message, constraint } = databaseErrorSchema.parse(error);
                const isRowRule = message.includes('row-level security');

                return { kind: 'refused', code: isRowRule ? 'row rule' : code, constraint };
            },
        );
        state.outcomes = [...state.outcomes, outcome];
    };

    const attemptAs = async ({ caller, statement }: { caller: Caller; statement: Statement }): Promise<void> => {
        await record(async () =>
            asCaller({ caller, work: async (client) => client.query(statement.text, statement.values) }),
        );
    };

    const membership = ({
        household,
        member,
        role,
        seat,
        isPoster,
        cityId,
    }: Row & { isPoster: boolean; cityId: string }): Statement => ({
        text: `insert into household_member (household_id, member_id, role, seat, is_poster, city_id)
               values ($1, $2, $3, $4, $5, $6)`,
        values: [household, member, role, seat, isPoster, cityId],
    });

    const store = async ({ text, values }: Statement): Promise<void> => {
        await owner().query(text, values);
    };

    const household = ({ id, cityId }: { id: string; cityId: string }): Statement => ({
        text: 'insert into household (id, city_id) values ($1, $2)',
        values: [id, cityId],
    });

    const viewing = ({
        viewing: id,
        household: householdId,
        finder,
        cityId,
    }: Viewing & { cityId: string }): Statement => ({
        text: 'insert into viewing (id, household_id, finder_id, city_id) values ($1, $2, $3, $4)',
        values: [id, householdId, finder, cityId],
    });

    const cityOf = async (member: string): Promise<string> => {
        const { rows } = await owner().query('select city_id as name from member where id = $1', [member]);
        const [row] = nameRowsSchema.parse(rows);
        if (row === undefined) throw new Error(`rowRulesDriver: no member ${member} — call given.members() first`);

        return row.name;
    };

    const lastOutcome = (): Outcome => {
        const outcome = state.outcomes.at(-1);
        if (outcome === undefined) throw new Error('rowRulesDriver: nothing was attempted yet');

        return outcome;
    };

    return {
        start: async () => {
            const database = await createScratchDatabase();
            state.database = database;
            await runMigrations({ pool: database.pool, folder: migrationsFolder });
            // one connection, so every request reuses the one before it, and a leftover identity would show.
            state.api = database.openApiPool({ max: 1 });
        },
        given: {
            members: async (names) => {
                await owner().query('insert into city (id, name) values ($1, $1), ($2, $2) on conflict do nothing', [
                    homeCity,
                    otherCity,
                ]);
                await owner().query('insert into member (id, city_id) select unnest($1::text[]), $2', [
                    names,
                    homeCity,
                ]);
            },
            emptyHousehold: async (id) => {
                await store(household({ id, cityId: homeCity }));
            },
            householdOf: async ({ household: id, poster }) => {
                await store(household({ id, cityId: homeCity }));
                await store(
                    membership({
                        household: id,
                        member: poster,
                        role: 'leaver',
                        seat: undefined,
                        isPoster: true,
                        cityId: homeCity,
                    }),
                );
            },
            stayer: async (row) => {
                await store(membership({ ...row, role: 'stayer', isPoster: false, cityId: homeCity }));
            },
            viewing: async (row) => {
                await store(viewing({ ...row, cityId: homeCity }));
            },
            movedToAnotherCity: async (member) => {
                await owner().query('update member set city_id = $2 where id = $1', [member, otherCity]);
            },
            forgottenTable: async () => {
                await owner().query('create table forgotten (id text)');
            },
            forgottenTableWithRuleButNoCity: async () => {
                await owner().query('create table forgotten (id text)');
                await owner().query('alter table forgotten enable row level security');
                await owner().query('create policy open on forgotten using (true)');
            },
        },
        when: {
            reads: async (request) => {
                state.seen = [await readNames(request)];
            },
            readsEveryMemberTableAnonymously: async () => {
                state.seen = [];
                for (const table of memberTables)
                    state.seen = [...state.seen, await readNames({ caller: undefined, table })];
            },
            createsHousehold: async ({ caller, household: id }) => {
                await attemptAs({ caller, statement: household({ id, cityId: homeCity }) });
            },
            createsHouseholdInAnotherCity: async ({ caller, household: id }) => {
                await attemptAs({ caller, statement: household({ id, cityId: otherCity }) });
            },
            // the household's own city, not the caller's, so only a rule can refuse it.
            addsPoster: async ({ caller, household: id, member }) => {
                await attemptAs({
                    caller,
                    statement: membership({
                        household: id,
                        member,
                        role: 'leaver',
                        seat: undefined,
                        isPoster: true,
                        cityId: homeCity,
                    }),
                });
            },
            addsSelfAsStayer: async ({ caller, household: id }) => {
                await attemptAs({
                    caller,
                    statement: membership({
                        household: id,
                        member: caller,
                        role: 'stayer',
                        seat: 1,
                        isPoster: false,
                        cityId: await cityOf(caller),
                    }),
                });
            },
            addsViewing: async ({ caller, ...row }) => {
                await attemptAs({ caller, statement: viewing({ ...row, cityId: homeCity }) });
            },
            triesToChangeOrDeleteEveryRow: async (caller) => {
                for (const table of memberTables) {
                    await attemptAs({
                        caller,
                        statement: { text: `update ${table} set city_id = city_id`, values: [] },
                    });
                    await attemptAs({ caller, statement: { text: `delete from ${table}`, values: [] } });
                }
            },
            rowStored: async (row) => {
                await record(async () => store(membership({ ...row, isPoster: false, cityId: homeCity })));
            },
            rowStoredWithAnotherCity: async (row) => {
                await record(async () =>
                    store(membership({ ...row, role: 'stayer', seat: 1, isPoster: false, cityId: otherCity })),
                );
            },
            viewingStoredWithAnotherCity: async (row) => {
                await record(async () => store(viewing({ ...row, cityId: otherCity })));
            },
        },
        assert: {
            saw: (names) => {
                expect(state.seen).toEqual([names]);
            },
            sawNothingAnywhere: () => {
                expect(state.seen).toEqual(memberTables.map(() => []));
            },
            accepted: () => {
                expect(lastOutcome()).toEqual({ kind: 'accepted' });
            },
            refusedByRowRule: () => {
                expect(lastOutcome()).toMatchObject({ kind: 'refused', code: 'row rule' });
            },
            refusedBy: (constraint) => {
                expect(lastOutcome()).toMatchObject({ kind: 'refused', constraint });
            },
            lackedPermission: () => {
                expect(lastOutcome()).toEqual({
                    kind: 'refused',
                    code: insufficientPrivilege,
                    constraint: undefined,
                });
            },
            everyAttemptLackedPermission: () => {
                expect(state.outcomes).toEqual(
                    memberTables.flatMap(() =>
                        ['update', 'delete'].map(() => ({
                            kind: 'refused',
                            code: insufficientPrivilege,
                            constraint: undefined,
                        })),
                    ),
                );
            },
            unguardedTables: async (expected) => {
                expect(await findUnguardedTables(owner())).toEqual(expected);
            },
        },
        reset: async () => {
            await owner().query('drop table if exists forgotten');
            await owner().query('truncate viewing, household_member, household, member, city');
            state.seen = [];
            state.outcomes = [];
        },
        stop: async () => {
            const { api: apiPool, database } = state;
            if (apiPool !== undefined) await apiPool.end();
            if (database !== undefined) await database.drop();
        },
    };
};
