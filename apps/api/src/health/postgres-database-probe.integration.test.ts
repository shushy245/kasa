import pg from 'pg';
import { afterAll } from 'vitest';

import { toApiPoolConfig } from '../config.utils.js';
import { makePostgresDatabaseProbe } from './postgres-database-probe.js';
import { describeDatabaseProbeContract } from './database-probe.contract.js';

// the compose postgres, and a port nothing listens on.
const livePool = new pg.Pool(toApiPoolConfig(process.env));
const deadPool = new pg.Pool({ ...toApiPoolConfig(process.env), port: 1 });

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
