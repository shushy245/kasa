import pg from 'pg';
import { afterAll } from 'vitest';
import { toPoolConfig } from '@kasa/db';

import { makePostgresDatabaseProbe } from './postgres-database-probe.js';
import { describeDatabaseProbeContract } from './database-probe.contract.js';

// the compose postgres, and a port nothing listens on.
const livePool = new pg.Pool(toPoolConfig(process.env));
const deadPool = new pg.Pool({ ...toPoolConfig(process.env), port: 1 });

afterAll(async () => {
    await Promise.all([livePool.end(), deadPool.end()]);
});

describeDatabaseProbeContract({
    name: 'postgres',
    subjects: {
        reachable: () => makePostgresDatabaseProbe(livePool),
        unreachable: () => makePostgresDatabaseProbe(deadPool),
    },
});
