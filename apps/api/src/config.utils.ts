import { z } from 'zod';
import type { PoolConfig } from 'pg';
import { toPoolConfig } from '@kasa/db';

// 3030: grafana holds 3000 on this laptop (docker-compose.yml).
const apiEnvSchema = z.object({ API_PORT: z.coerce.number().int().min(1).max(65_535).default(3030) });

export const toApiPort = (environ: Record<string, string | undefined>): number => {
    const parsed = apiEnvSchema.safeParse(environ);
    if (!parsed.success) {
        const { issues } = parsed.error;
        throw new Error(`toApiPort: invalid API_PORT — ${issues.map((issue) => issue.message).join('; ')}`);
    }
    const { data } = parsed;

    return data.API_PORT;
};

// the api's pool on top of the shared connection settings. the timeout is the api's own: connectionTimeoutMillis only
// covers opening a connection, so a database that stops answering on an open one would hang a request for minutes.
// the migrator keeps no timeout, because a long migration is allowed to run long.
const apiQueryTimeoutMillis = 5000;

export const toApiPoolConfig = (environ: Record<string, string | undefined>): PoolConfig => ({
    ...toPoolConfig(environ),
    application_name: 'kasa-api',
    query_timeout: apiQueryTimeoutMillis,
    keepAlive: true,
});
