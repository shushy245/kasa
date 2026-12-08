import pg from 'pg';
import type { PoolConfig } from 'pg';
import { Inject, Logger, Module } from '@nestjs/common';
import type { DynamicModule, OnApplicationShutdown } from '@nestjs/common';

import { PG_POOL } from './database.utils.js';

const logger = new Logger('DatabaseModule');

// pg-pool emits 'error' when postgres drops an idle connection (a restart, a failover). with no listener,
// node treats it as unhandled and kills the process; with one, the pool discards that client and opens a new one later.
const makePool = (poolConfig: PoolConfig): pg.Pool => {
    const pool = new pg.Pool(poolConfig);
    pool.on('error', (error) => {
        logger.error(`makePool: idle postgres connection lost, the pool will reconnect — ${error.message}`);
    });

    return pool;
};

// one pool for the whole api. the pool connects lazily, so the api boots even when postgres is down.
@Module({})
export class DatabaseModule implements OnApplicationShutdown {
    constructor(@Inject(PG_POOL) private readonly pool: pg.Pool) {}

    static register({ poolConfig }: { poolConfig: PoolConfig }): DynamicModule {
        return {
            module: DatabaseModule,
            global: true,
            providers: [{ provide: PG_POOL, useFactory: () => makePool(poolConfig) }],
            exports: [PG_POOL],
        };
    }

    async onApplicationShutdown(): Promise<void> {
        await this.pool.end();
    }
}
