import { z } from 'zod';

const apiEnvSchema = z.object({ API_PORT: z.coerce.number().int().min(1).max(65_535).default(3000) });

export const toApiPort = (environ: Record<string, string | undefined>): number => {
    const parsed = apiEnvSchema.safeParse(environ);
    if (!parsed.success) {
        throw new Error(
            `toApiPort: invalid API_PORT — ${parsed.error.issues.map((issue) => issue.message).join('; ')}`,
        );
    }

    return parsed.data.API_PORT;
};
