import { describe, expect, it } from 'vitest';

import { toApiPoolConfig, toApiPort } from './config.utils.js';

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
    it('cuts off a query after five seconds, so a database that goes silent fails the request instead of hanging it', () => {
        expect(toApiPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({ query_timeout: 5000 });
    });

    it('keeps idle connections alive at the tcp level, so a dead peer is noticed', () => {
        expect(toApiPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({ keepAlive: true });
    });

    it('names itself to postgres as the api', () => {
        expect(toApiPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({ application_name: 'kasa-api' });
    });
});
