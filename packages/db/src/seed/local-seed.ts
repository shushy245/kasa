import type { Pool } from 'pg';

// made-up people for the local database, so the skeleton page has someone to be. fixed ids, so the page can name them.
export const localCityId = 'cty-00000000000000000001';
export const localMemberId = 'mem-00000000000000000001';

// safe to repeat: rows that are already there stay as they are.
export const seedLocal = async ({ pool }: { pool: Pool }): Promise<void> => {
    await pool.query('insert into city (id, name) values ($1, $2) on conflict (id) do nothing', [
        localCityId,
        'tel aviv',
    ]);
    await pool.query('insert into member (id, city_id) values ($1, $2) on conflict (id) do nothing', [
        localMemberId,
        localCityId,
    ]);
};
