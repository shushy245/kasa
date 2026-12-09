import { expect } from 'vitest';

import { migrationsFolder, runMigrations } from './migrate.js';
import { takeSchemaSnapshot } from './testkit/schema-snapshot.js';
import type { SchemaSnapshot } from './testkit/schema-snapshot.js';
import type { ScratchDatabase } from './testkit/scratch-database.js';
import { createScratchDatabase } from './testkit/scratch-database.js';
import { copyFirstMigrations, countMigrations } from './testkit/partial-migrations.js';

export type MigrationsDriver = {
    given: { emptyDatabase: () => Promise<void>; migratedUpTo: (count: number) => Promise<void> };
    when: { migrated: () => Promise<void>; flagVersionSaved: (key: string) => Promise<void> };
    assert: {
        sameSchemaAsFromEmpty: () => Promise<void>;
        hasTables: (names: string[]) => Promise<void>;
        readTableHolds: (key: string) => Promise<void>;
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
                const { pool } = current();
                const result = await pool.query<{ table_name: string }>(
                    `select table_name from information_schema.tables where table_schema = 'public'`,
                );
                expect(result.rows.map((row) => row.table_name)).toEqual(expect.arrayContaining(names));
            },
            readTableHolds: async (key) => {
                const { pool } = current();
                const result = await pool.query<{ key: string }>('select key from r_feature_flags where key = $1', [
                    key,
                ]);
                expect(result.rows).toEqual([{ key }]);
            },
        },
        migrationCount: () => countMigrations(migrationsFolder),
        stop: async () => {
            await Promise.all(state.databases.map((database) => database.drop()));
            state.databases = [];
        },
    };
};
