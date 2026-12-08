import type { Pool } from 'pg';
import { fileURLToPath } from 'node:url';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';

// the migrations folder sits beside src/ and dist/, so this resolves from either.
export const migrationsFolder: string = fileURLToPath(new URL('../migrations', import.meta.url));

// applies every migration not yet recorded in drizzle.__drizzle_migrations, in journal order, forward only.
export const runMigrations = async ({ pool, folder }: { pool: Pool; folder: string }): Promise<void> => {
    await migrate(drizzle({ client: pool }), { migrationsFolder: folder });
};
