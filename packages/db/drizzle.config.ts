import { defineConfig } from 'drizzle-kit';

// drizzle-kit only generates migration files from the schema; applying them is src/migrate.ts, one code path everywhere.
export default defineConfig({
    dialect: 'postgresql',
    schema: './src/schema/index.ts',
    out: './migrations',
});
