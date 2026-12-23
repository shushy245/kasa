import pg from 'pg';
import { randomBytes } from 'node:crypto';

import { toPoolConfig } from '../postgres-config.utils.js';

export type ScratchDatabase = { name: string; pool: pg.Pool; drop: () => Promise<void> };

// a fresh, empty database on the compose postgres, dropped after the test.
export const createScratchDatabase = async (): Promise<ScratchDatabase> => {
    const config = toPoolConfig(process.env);
    const name = `kasa_scratch_${randomBytes(6).toString('hex')}`;
    const admin = new pg.Pool(config);
    await admin.query(`create database ${name}`);
    const pool = new pg.Pool({ ...config, database: name });

    return {
        name,
        pool,
        drop: async () => {
            await pool.end();
            // no `with (force)`: end() resolves while postgres is still closing the connections, and force would kill
            // them mid-close, an error nobody is left to catch. a plain drop waits up to five seconds for them.
            await admin.query(`drop database ${name}`);
            await admin.end();
        },
    };
};
