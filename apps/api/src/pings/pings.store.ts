import { z } from 'zod';
import type { Pool } from 'pg';

const insertedRowSchema = z.object({ created_at: z.date(), updated_at: z.date() });

// one parameterized insert through the api's pool; postgres sets both timestamps (adr 0007 keeps clocks in the db).
export const insertPing = async ({
    pool,
    id,
    text,
}: {
    pool: Pool;
    id: string;
    text: string;
}): Promise<{ createdAt: string; updatedAt: string }> => {
    const { rows } = await pool.query('insert into ping (id, text) values ($1, $2) returning created_at, updated_at', [
        id,
        text,
    ]);
    const [row] = z.array(insertedRowSchema).length(1).parse(rows);
    if (row === undefined) throw new Error(`insertPing: insert returned no row — id=${id}`);

    return { createdAt: row.created_at.toISOString(), updatedAt: row.updated_at.toISOString() };
};
