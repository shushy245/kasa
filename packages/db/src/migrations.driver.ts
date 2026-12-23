import pg from 'pg';
import { expect } from 'vitest';

import { allowApiLogin } from './api-user.js';
import { migrationsFolder, runMigrations } from './migrate.js';
import { toApiUserPoolConfig } from './postgres-config.utils.js';
import { takeSchemaSnapshot } from './testkit/schema-snapshot.js';
import type { SchemaSnapshot } from './testkit/schema-snapshot.js';
import type { ScratchDatabase } from './testkit/scratch-database.js';
import { createScratchDatabase } from './testkit/scratch-database.js';
import { copyFirstMigrations, countMigrations } from './testkit/partial-migrations.js';

export type MigrationsDriver = {
    given: { emptyDatabase: () => Promise<void>; migratedUpTo: (count: number) => Promise<void> };
    when: {
        migrated: () => Promise<void>;
        allMigratedAtOnce: () => Promise<void>;
        apiLoginAllowed: () => Promise<void>;
        flagVersionSaved: (key: string) => Promise<void>;
    };
    assert: {
        sameSchemaAsFromEmpty: () => Promise<void>;
        hasTables: (names: string[]) => Promise<void>;
        hasNoTable: (name: string) => Promise<void>;
        readTableHolds: (key: string) => Promise<void>;
        apiUserIsPowerless: () => Promise<void>;
        apiUserOwnsNothing: () => Promise<void>;
        apiUserLogsInAsItself: () => Promise<void>;
    };
    migrationCount: () => number;
    stop: () => Promise<void>;
};

// the test's view of the migration history: throwaway databases on the compose postgres.
export const makeMigrationsDriver = (): MigrationsDriver => {
    const state: { databases: ScratchDatabase[] } = { databases: [] };

    const current = (): ScratchDatabase => {
        const database = state.databases.at(-1);
        if (database === undefined) throw new Error('migrationsDriver: no database — call a given.* first');

        return database;
    };

    const fromEmptySnapshot = async (): Promise<SchemaSnapshot> => {
        const reference = await createScratchDatabase();
        state.databases = [reference, ...state.databases];
        await runMigrations({ pool: reference.pool, folder: migrationsFolder });

        return takeSchemaSnapshot(reference.pool);
    };

    const tableNames = async (): Promise<string[]> => {
        const { pool } = current();
        const { rows } = await pool.query<{ table_name: string }>(
            `select table_name from information_schema.tables where table_schema = 'public'`,
        );

        return rows.map((row) => row.table_name);
    };

    return {
        given: {
            emptyDatabase: async () => {
                state.databases = [...state.databases, await createScratchDatabase()];
            },
            migratedUpTo: async (count) => {
                const database = await createScratchDatabase();
                state.databases = [...state.databases, database];
                await runMigrations({
                    pool: database.pool,
                    folder: copyFirstMigrations({ folder: migrationsFolder, count }),
                });
            },
        },
        when: {
            migrated: async () => {
                const { pool } = current();
                await runMigrations({ pool, folder: migrationsFolder });
            },
            allMigratedAtOnce: async () => {
                await Promise.all(
                    state.databases.map(async ({ pool }) => runMigrations({ pool, folder: migrationsFolder })),
                );
            },
            // the user is shared by the whole server, so this sets the same password the api itself logs in with.
            apiLoginAllowed: async () => {
                const { pool } = current();
                const { password } = toApiUserPoolConfig(process.env);
                await allowApiLogin({ pool, password });
            },
            flagVersionSaved: async (key) => {
                const { pool } = current();
                await pool.query(
                    `insert into feature_flags (id, key, name, description, default_value, deleted, updated_by)
                     values ($1, $2, 'a flag', 'a test flag', false, false, 'migrations-test')`,
                    [`flg-${key}`, key],
                );
            },
        },
        assert: {
            sameSchemaAsFromEmpty: async () => {
                const actual = await takeSchemaSnapshot(current().pool);
                expect(actual).toEqual(await fromEmptySnapshot());
            },
            hasTables: async (names) => {
                expect(await tableNames()).toEqual(expect.arrayContaining(names));
            },
            hasNoTable: async (name) => {
                expect(await tableNames()).not.toContain(name);
            },
            readTableHolds: async (key) => {
                const { pool } = current();
                const result = await pool.query<{ key: string }>('select key from r_feature_flags where key = $1', [
                    key,
                ]);
                expect(result.rows).toEqual([{ key }]);
            },
            apiUserIsPowerless: async () => {
                const { pool } = current();
                const result = await pool.query(
                    `select rolsuper, rolbypassrls, rolcreatedb, rolcreaterole, rolreplication
                     from pg_roles where rolname = 'kasa_api'`,
                );
                expect(result.rows).toEqual([
                    {
                        rolsuper: false,
                        rolbypassrls: false,
                        rolcreatedb: false,
                        rolcreaterole: false,
                        rolreplication: false,
                    },
                ]);
                const memberships = await pool.query(
                    `select roleid::regrole::text from pg_auth_members where member = 'kasa_api'::regrole`,
                );
                expect(memberships.rows).toEqual([]);
            },
            apiUserOwnsNothing: async () => {
                const { pool } = current();
                const result = await pool.query(`select relname from pg_class where relowner = 'kasa_api'::regrole`);
                expect(result.rows).toEqual([]);
            },
            apiUserLogsInAsItself: async () => {
                const { name } = current();
                const api = new pg.Pool({ ...toApiUserPoolConfig(process.env), database: name });
                try {
                    const result = await api.query('select current_user::text as name');
                    expect(result.rows).toEqual([{ name: 'kasa_api' }]);
                } finally {
                    await api.end();
                }
            },
        },
        migrationCount: () => countMigrations(migrationsFolder),
        stop: async () => {
            await Promise.all(state.databases.map((database) => database.drop()));
            state.databases = [];
        },
    };
};
