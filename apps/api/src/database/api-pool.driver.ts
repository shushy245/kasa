import pg from 'pg';
import { expect } from 'vitest';

import { toApiPoolConfig } from '../config.utils.js';

export type ApiPoolDriver = {
    when: { querySleptFor: (seconds: number) => Promise<void> };
    assert: { queryCutOffWithin: (millis: number) => void };
    stop: () => Promise<void>;
};

// the api's real pool settings against the compose postgres: proves pg honours them, not just that we set them.
export const makeApiPoolDriver = (): ApiPoolDriver => {
    const pool = new pg.Pool(toApiPoolConfig(process.env));
    const state: { outcome: { failed: boolean; millis: number } | undefined } = { outcome: undefined };

    return {
        when: {
            querySleptFor: async (seconds) => {
                const started = performance.now();
                const failed = await pool.query('select pg_sleep($1)', [seconds]).then(
                    () => false,
                    () => true,
                );
                state.outcome = { failed, millis: performance.now() - started };
            },
        },
        assert: {
            queryCutOffWithin: (millis) => {
                const { outcome } = state;
                if (outcome === undefined)
                    throw new Error('apiPoolDriver: no query ran — call when.querySleptFor first');
                expect(outcome).toMatchObject({ failed: true });
                expect(outcome.millis).toBeLessThan(millis);
            },
        },
        stop: async () => {
            await pool.end();
        },
    };
};
