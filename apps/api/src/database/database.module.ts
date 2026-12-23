import pg from 'pg';
import type { PoolConfig } from 'pg';
import { Inject, Logger, Module } from '@nestjs/common';
import type { DynamicModule, OnApplicationShutdown } from '@nestjs/common';

import { DATABASE_PROBE } from '../health/database-probe.port.js';
import { makeMemberDatabase, MEMBER_DATABASE } from './member-database.js';
import { makePostgresDatabaseProbe } from '../health/postgres-database-probe.js';

const logger = new Logger('DatabaseModule');

// private to this file: code elsewhere can't name the pool, so it can't query without saying who is asking (adr 0009).
const PG_POOL = Symbol('PgPool');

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
// it hands out two things: database work as one member, and the health check, which reads no table.
@Module({})
export class DatabaseModule implements OnApplicationShutdown {
    constructor(@Inject(PG_POOL) private readonly pool: pg.Pool) {}

    static register({ poolConfig }: { poolConfig: PoolConfig }): DynamicModule {
        return {
            module: DatabaseModule,
            global: true,
            providers: [
                { provide: PG_POOL, useFactory: () => makePool(poolConfig) },
                {
                    provide: MEMBER_DATABASE,
                    useFactory: (pool: pg.Pool) => makeMemberDatabase({ pool }),
                    inject: [PG_POOL],
                },
                {
                    provide: DATABASE_PROBE,
                    useFactory: (pool: pg.Pool) => makePostgresDatabaseProbe(pool),
                    inject: [PG_POOL],
                },
            ],
            exports: [MEMBER_DATABASE, DATABASE_PROBE],
        };
    }

    async onApplicationShutdown(): Promise<void> {
        await this.pool.end();
    }
}
