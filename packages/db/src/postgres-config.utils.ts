import { z } from 'zod';
import type { PoolConfig } from 'pg';

// the same variables and defaults as python's kasa_conninfo (packages/flags), so both languages reach one database.
const postgresEnvSchema = z.object({
    POSTGRES_PASSWORD: z.string().min(1),
    POSTGRES_HOST: z.string().min(1).default('127.0.0.1'),
    POSTGRES_PORT: z.coerce.number().int().min(1).max(65_535).default(5433),
});

// one line per problem, joined, so the whole message fits one log line.
const describeIssues = (error: z.ZodError): string =>
    error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ');

// a dead database answers "unreachable" in this long, instead of hanging every caller.
const connectionTimeoutMillis = 2000;

export const toPoolConfig = (environ: Record<string, string | undefined>): PoolConfig => {
    const parsed = postgresEnvSchema.safeParse(environ);
    if (!parsed.success) {
        throw new Error(
            `toPoolConfig: invalid postgres environment — ${describeIssues(parsed.error)} (set it in .env)`,
        );
    }
    const env = parsed.data;

    return {
        host: env.POSTGRES_HOST,
        port: env.POSTGRES_PORT,
        user: 'kasa',
        database: 'kasa',
        password: env.POSTGRES_PASSWORD,
        connectionTimeoutMillis,
    };
};
