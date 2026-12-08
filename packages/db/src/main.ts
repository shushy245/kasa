import pg from 'pg';

import { toPoolConfig } from './postgres-config.utils.js';
import { migrationsFolder, runMigrations } from './migrate.js';

// the migrate command's composition root: `nx run db:migrate`. migrations never run on api boot,
// so several api processes starting at once can't race each other over the schema.
const pool = new pg.Pool(toPoolConfig(process.env));
try {
    console.info(`db:migrate: applying migrations from ${migrationsFolder}`);
    await runMigrations({ pool, folder: migrationsFolder });
    console.info('db:migrate: up to date');
} finally {
    await pool.end();
}
