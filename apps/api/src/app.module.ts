import type { PoolConfig } from 'pg';
import { Module } from '@nestjs/common';
import type { DestinationStream } from 'pino';
import type { DynamicModule } from '@nestjs/common';

import { HealthModule } from './health/health.module.js';
import { LoggingModule } from './logging/logging.module.js';
import { DatabaseModule } from './database/database.module.js';

export type AppConfig = { poolConfig: PoolConfig; logDestination: DestinationStream };

// config arrives from the composition root (main.ts); no module reads the environment itself.
@Module({})
export class AppModule {
    static register({ poolConfig, logDestination }: AppConfig): DynamicModule {
        return {
            module: AppModule,
            imports: [
                LoggingModule.register({ destination: logDestination }),
                DatabaseModule.register({ poolConfig }),
                HealthModule,
            ],
        };
    }
}
