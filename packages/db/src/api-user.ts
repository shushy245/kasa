import { z } from 'zod';
import type { Pool } from 'pg';

const statementRowsSchema = z.array(z.object({ statement: z.string() })).length(1);

// lets the api's user log in with this password. safe to repeat: a changed password simply replaces the old one.
// `alter role` takes no bound parameters, so postgres itself quotes the password into the statement (format's %L).
export const allowApiLogin = async ({ pool, password }: { pool: Pool; password: string }): Promise<void> => {
    const { rows } = await pool.query(`select format('alter role kasa_api login password %L', $1::text) as statement`, [
        password,
    ]);
    const [row] = statementRowsSchema.parse(rows);
    if (row === undefined) throw new Error('allowApiLogin: postgres returned no statement for kasa_api');
    await pool.query(row.statement);
};
