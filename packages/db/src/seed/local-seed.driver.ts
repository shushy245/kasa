import { expect } from 'vitest';

import { runMigrations, migrationsFolder } from '../migrate.js';
import type { ScratchDatabase } from '../testkit/scratch-database.js';
import { createScratchDatabase } from '../testkit/scratch-database.js';
import { localCityId, localMemberId, seedLocal } from './local-seed.js';

export type LocalSeedDriver = {
    given: { migratedDatabase: () => Promise<void> };
    when: { seeded: () => Promise<void> };
    assert: { oneMemberInTelAviv: () => Promise<void> };
    stop: () => Promise<void>;
};

export const makeLocalSeedDriver = (): LocalSeedDriver => {
    const state: { database: ScratchDatabase | undefined } = { database: undefined };

    const requireDatabase = (): ScratchDatabase => {
        if (state.database === undefined)
            throw new Error('localSeedDriver: no database — call given.migratedDatabase() first');

        return state.database;
    };

    return {
        given: {
            migratedDatabase: async () => {
                const database = await createScratchDatabase();
                state.database = database;
                await runMigrations({ pool: database.pool, folder: migrationsFolder });
            },
        },
        when: {
            seeded: async () => {
                const { pool } = requireDatabase();
                await seedLocal({ pool });
            },
        },
        assert: {
            oneMemberInTelAviv: async () => {
                const { pool } = requireDatabase();
                const { rows } = await pool.query(
                    'select member.id, city.id as city_id, city.name from member join city on city.id = member.city_id',
                );
                expect(rows).toEqual([{ id: localMemberId, city_id: localCityId, name: 'tel aviv' }]);
            },
        },
        stop: async () => {
            const { database } = state;
            if (database !== undefined) await database.drop();
            state.database = undefined;
        },
    };
};
