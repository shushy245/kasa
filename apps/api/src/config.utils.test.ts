import { describe, expect, it } from 'vitest';

import { toApiPoolConfig, toApiPort, toWhatsappSenderKind, WhatsappSenderKind } from './config.utils.js';

describe('toApiPort', () => {
    it('listens on 3030 when API_PORT is not set', () => {
        expect(toApiPort({})).toBe(3030);
    });

    it('listens on API_PORT when set', () => {
        expect(toApiPort({ API_PORT: '4100' })).toBe(4100);
    });

    it('refuses a port that is not a number', () => {
        expect(() => toApiPort({ API_PORT: 'abc' })).toThrow(/toApiPort: invalid API_PORT — .*number/);
    });
});

describe('toApiPoolConfig', () => {
    it('has postgres stop a query after five seconds, so a slow one fails the request instead of hanging it', () => {
        expect(toApiPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({ statement_timeout: 5000 });
    });

    it('stops waiting itself half a second later, for a database that went silent and can’t stop anything', () => {
        expect(toApiPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({ query_timeout: 5500 });
    });

    it('keeps idle connections alive at the tcp level, so a dead peer is noticed', () => {
        expect(toApiPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({ keepAlive: true });
    });

    it('names itself to postgres as the api', () => {
        expect(toApiPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({ application_name: 'kasa-api' });
    });
});

describe('toWhatsappSenderKind', () => {
    it('uses the fake sender when nothing is set', () => {
        expect(toWhatsappSenderKind({})).toBe(WhatsappSenderKind.Fake);
    });

    it('uses the fake sender when asked to, locally', () => {
        expect(toWhatsappSenderKind({ KASA_ENV: 'local', WHATSAPP_SENDER: 'fake' })).toBe(WhatsappSenderKind.Fake);
    });

    it('refuses to boot with the fake sender in production', () => {
        expect(() => toWhatsappSenderKind({ KASA_ENV: 'production' })).toThrow(
            /toWhatsappSenderKind: the fake whatsapp sender can't run in production/,
        );
    });

    it('refuses a sender it doesn’t know', () => {
        expect(() => toWhatsappSenderKind({ WHATSAPP_SENDER: 'twilio' })).toThrow(/toWhatsappSenderKind: invalid/);
    });

    it('refuses an environment it doesn’t know', () => {
        expect(() => toWhatsappSenderKind({ KASA_ENV: 'staging' })).toThrow(/toWhatsappSenderKind: invalid/);
    });
});
