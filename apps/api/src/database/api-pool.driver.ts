import pg from 'pg';
import { z } from 'zod';
import { expect } from 'vitest';

import { toApiPoolConfig } from '../config.utils.js';

// postgres's own code for a statement it stopped. the client's timeout carries no code.
const queryCanceled = '57014';

const databaseErrorSchema = z.object({ code: z.string().optional() });

export type ApiPoolDriver = {
    when: { querySleptFor: (seconds: number) => Promise<void> };
    assert: { postgresStoppedQueryWithin: (millis: number) => void };
    stop: () => Promise<void>;
};

// the api's real pool settings against the compose postgres: proves pg honours them, not just that we set them.
export const makeApiPoolDriver = (): ApiPoolDriver => {
    const pool = new pg.Pool(toApiPoolConfig(process.env));
    const state: { outcome: { errorCode: string | undefined; millis: number } | undefined } = { outcome: undefined };

    return {
        when: {
            querySleptFor: async (seconds) => {
                const started = performance.now();
                const errorCode = await pool.query('select pg_sleep($1)', [seconds]).then(
                    () => undefined,
                    (error: unknown) => databaseErrorSchema.parse(error).code,
                );
                state.outcome = { errorCode, millis: performance.now() - started };
            },
        },
        assert: {
            postgresStoppedQueryWithin: (millis) => {
                const { outcome } = state;
                if (outcome === undefined)
                    throw new Error('apiPoolDriver: no query ran — call when.querySleptFor first');
                expect(outcome).toMatchObject({ errorCode: queryCanceled });
                expect(outcome.millis).toBeLessThan(millis);
            },
        },
        stop: async () => {
            await pool.end();
        },
    };
};
