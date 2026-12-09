import type { Pool } from 'pg';
import { fileURLToPath } from 'node:url';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';

// the migrations folder sits beside src/ and dist/, so this resolves from either.
export const migrationsFolder: string = fileURLToPath(new URL('../migrations', import.meta.url));

// applies, in journal order, every migration dated after the newest one recorded in drizzle.__drizzle_migrations.
// drizzle compares dates, not names: an entry dated at or before that one is skipped silently (the 0.3 drill), and
// the upgrade-path integration test is what catches it.
export const runMigrations = async ({ pool, folder }: { pool: Pool; folder: string }): Promise<void> => {
    await migrate(drizzle({ client: pool }), { migrationsFolder: folder });
};
