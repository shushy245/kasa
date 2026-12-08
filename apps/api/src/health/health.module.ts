import type { Pool } from 'pg';
import { Module } from '@nestjs/common';

import { PG_POOL } from '../database/database.utils.js';
import { DATABASE_PROBE } from './database-probe.port.js';
import { HealthController } from './health.controller.js';
import { makePostgresDatabaseProbe } from './postgres-database-probe.js';

@Module({
    controllers: [HealthController],
    providers: [
        { provide: DATABASE_PROBE, useFactory: (pool: Pool) => makePostgresDatabaseProbe(pool), inject: [PG_POOL] },
    ],
})
export class HealthModule {}
