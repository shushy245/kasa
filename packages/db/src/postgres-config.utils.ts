import { z } from 'zod';
import type { PoolConfig } from 'pg';

// where postgres is: the same variables and defaults as python's kasa_conninfo (packages/flags), so both languages
// reach one database.
const serverEnvSchema = z.object({
    POSTGRES_HOST: z.string().min(1).default('127.0.0.1'),
    POSTGRES_PORT: z.coerce.number().int().min(1).max(65_535).default(5433),
});

const ownerEnvSchema = z.object({ POSTGRES_PASSWORD: z.string().min(1), ...serverEnvSchema.shape });

const apiUserEnvSchema = z.object({ POSTGRES_API_PASSWORD: z.string().min(1), ...serverEnvSchema.shape });

type Environ = Record<string, string | undefined>;

// one line per problem, joined, so the whole message fits one log line.
const describeIssues = (error: z.ZodError): string =>
    error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ');

const parseEnviron = <Env>({
    schema,
    environ,
    caller,
}: {
    schema: z.ZodType<Env>;
    environ: Environ;
    caller: string;
}): Env => {
    const parsed = schema.safeParse(environ);
    if (!parsed.success) {
        throw new Error(`${caller}: invalid postgres environment — ${describeIssues(parsed.error)} (set it in .env)`);
    }

    return parsed.data;
};

// a dead database answers "unreachable" in this long, instead of hanging every caller.
const connectionTimeoutMillis = 2000;

const toServerConfig = ({ POSTGRES_HOST, POSTGRES_PORT }: z.infer<typeof serverEnvSchema>): PoolConfig => ({
    host: POSTGRES_HOST,
    port: POSTGRES_PORT,
    database: 'kasa',
    connectionTimeoutMillis,
});

// the owner of every table: migrations and tests' own setup. row rules don't apply to it.
export const toPoolConfig = (environ: Environ): PoolConfig => {
    const env = parseEnviron({ schema: ownerEnvSchema, environ, caller: 'toPoolConfig' });

    return { ...toServerConfig(env), user: 'kasa', password: env.POSTGRES_PASSWORD };
};

export type ApiUserPoolConfig = PoolConfig & { password: string };

// the api's own user (adr 0009): owns nothing, so every row rule applies to it.
export const toApiUserPoolConfig = (environ: Environ): ApiUserPoolConfig => {
    const env = parseEnviron({ schema: apiUserEnvSchema, environ, caller: 'toApiUserPoolConfig' });

    return { ...toServerConfig(env), user: 'kasa_api', password: env.POSTGRES_API_PASSWORD };
};
