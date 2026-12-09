import { z } from 'zod';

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
