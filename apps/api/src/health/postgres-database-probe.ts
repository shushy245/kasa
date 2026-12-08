import type { Pool } from 'pg';

import { ProbeStatus } from './database-probe.port.js';
import type { DatabaseProbe, ProbeResult } from './database-probe.port.js';

const describeError = (error: unknown): string => (error instanceof Error ? error.message : String(error));

// asks postgres on every call, never a cached answer, so health can't report up while the database is gone.
export const makePostgresDatabaseProbe = (pool: Pool): DatabaseProbe => ({
    check: async (): Promise<ProbeResult> => {
        try {
            await pool.query('select 1');

            return { status: ProbeStatus.Up };
        } catch (error) {
            return { status: ProbeStatus.Down, reason: describeError(error) };
        }
    },
});
