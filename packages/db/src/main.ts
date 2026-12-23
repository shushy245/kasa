import pg from 'pg';

import { allowApiLogin } from './api-user.js';
import { migrationsFolder, runMigrations } from './migrate.js';
import { toApiUserPoolConfig, toPoolConfig } from './postgres-config.utils.js';

// the migrate command's composition root: `nx run db:migrate`. migrations never run on api boot,
// so several api processes starting at once can't race each other over the schema.
// both passwords are read before anything runs, so a missing one stops the command with the database untouched.
const { password } = toApiUserPoolConfig(process.env);
const pool = new pg.Pool(toPoolConfig(process.env));
try {
    console.info(`db:migrate: applying migrations from ${migrationsFolder}`);
    await runMigrations({ pool, folder: migrationsFolder });
    console.info('db:migrate: setting the login of kasa_api');
    await allowApiLogin({ pool, password });
    console.info('db:migrate: up to date');
} finally {
    await pool.end();
}
