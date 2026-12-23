import { z } from 'zod';
import type { PoolConfig } from 'pg';
import { toApiUserPoolConfig } from '@kasa/db';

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

// the api's pool: its own powerless user (adr 0009), on top of the shared connection settings.
// the timeouts are the api's own: connectionTimeoutMillis only covers opening a connection. postgres stops a slow
// statement first, which leaves the connection usable. the client's own limit sits just behind it, for a database that
// went silent and can't stop anything. the migrator keeps no timeout, because a long migration is allowed to run long.
const apiStatementTimeoutMillis = 5000;
const apiQueryTimeoutMillis = 5500;

export const toApiPoolConfig = (environ: Record<string, string | undefined>): PoolConfig => ({
    ...toApiUserPoolConfig(environ),
    application_name: 'kasa-api',
    statement_timeout: apiStatementTimeoutMillis,
    query_timeout: apiQueryTimeoutMillis,
    keepAlive: true,
});

export enum WhatsappSenderKind {
    Fake = 'fake',
}

enum KasaEnv {
    Local = 'local',
    Production = 'production',
}

// only the fake exists until 1.2a. it keeps texts in memory, so a production boot with it would drop every message.
const senderEnvSchema = z.object({
    KASA_ENV: z.enum(KasaEnv).default(KasaEnv.Local),
    WHATSAPP_SENDER: z.enum(WhatsappSenderKind).default(WhatsappSenderKind.Fake),
});

type SenderEnv = z.infer<typeof senderEnvSchema>;

// both stand-ins below refuse production. 1.2a narrows the sender's refusal to the fake alone.
const isProduction = ({ KASA_ENV }: Pick<SenderEnv, 'KASA_ENV'>): boolean => KASA_ENV === KasaEnv.Production;

const describeIssues = (issues: z.core.$ZodIssue[]): string =>
    issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ');

export const toWhatsappSenderKind = (environ: Record<string, string | undefined>): WhatsappSenderKind => {
    const parsed = senderEnvSchema.safeParse(environ);
    if (!parsed.success) {
        const { issues } = parsed.error;
        throw new Error(`toWhatsappSenderKind: invalid KASA_ENV or WHATSAPP_SENDER — ${describeIssues(issues)}`);
    }
    const { data } = parsed;
    if (isProduction(data))
        throw new Error(
            `toWhatsappSenderKind: the fake whatsapp sender can't run in production — KASA_ENV=${data.KASA_ENV}, WHATSAPP_SENDER=${data.WHATSAPP_SENDER}`,
        );

    return data.WHATSAPP_SENDER;
};

export enum CallerIdentityKind {
    Header = 'header',
}

const identityEnvSchema = z.object({ KASA_ENV: z.enum(KasaEnv).default(KasaEnv.Local) });

// only the stand-in header exists until 1.1's sign-in. it believes any member id it is given, so in production anyone
// could be anyone.
export const toCallerIdentityKind = (environ: Record<string, string | undefined>): CallerIdentityKind => {
    const parsed = identityEnvSchema.safeParse(environ);
    if (!parsed.success) {
        const { issues } = parsed.error;
        throw new Error(`toCallerIdentityKind: invalid KASA_ENV — ${describeIssues(issues)}`);
    }
    const { data } = parsed;
    if (isProduction(data))
        throw new Error(
            `toCallerIdentityKind: the stand-in caller identity can't run in production — KASA_ENV=${data.KASA_ENV}`,
        );

    return CallerIdentityKind.Header;
};
