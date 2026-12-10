import { describe, expect, it } from 'vitest';

import { toPoolConfig } from './postgres-config.utils.js';

describe('toPoolConfig', () => {
    it('connects to the local compose postgres when only the password is set', () => {
        expect(toPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({
            host: '127.0.0.1',
            port: 5433,
            user: 'kasa',
            database: 'kasa',
            password: 'secret',
        });
    });

    it('uses the host and port from the environment when set', () => {
        expect(toPoolConfig({ POSTGRES_PASSWORD: 'secret', POSTGRES_HOST: 'db', POSTGRES_PORT: '5432' })).toMatchObject(
            {
                host: 'db',
                port: 5432,
            },
        );
    });

    it('gives up on a connection after two seconds, so a dead database fails fast', () => {
        expect(toPoolConfig({ POSTGRES_PASSWORD: 'secret' })).toMatchObject({ connectionTimeoutMillis: 2000 });
    });

    it('names the missing password and how to supply it', () => {
        expect(() => toPoolConfig({})).toThrow(/toPoolConfig: .*POSTGRES_PASSWORD.*\.env/);
    });

    it('refuses a port that is not a number', () => {
        expect(() => toPoolConfig({ POSTGRES_PASSWORD: 'secret', POSTGRES_PORT: 'abc' })).toThrow(/POSTGRES_PORT/);
    });

    it('names every problem in one line, separated by "; "', () => {
        expect(() => toPoolConfig({ POSTGRES_PORT: 'abc' })).toThrow(/POSTGRES_PASSWORD: [^;]+; POSTGRES_PORT: /);
    });
});
