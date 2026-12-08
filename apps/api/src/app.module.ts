import type { PoolConfig } from 'pg';
import { Module } from '@nestjs/common';
import type { DynamicModule } from '@nestjs/common';

import { HealthModule } from './health/health.module.js';
import { DatabaseModule } from './database/database.module.js';

export type AppConfig = { poolConfig: PoolConfig };

// config arrives from the composition root (main.ts); no module reads the environment itself.
@Module({})
export class AppModule {
    static register({ poolConfig }: AppConfig): DynamicModule {
        return { module: AppModule, imports: [DatabaseModule.register({ poolConfig }), HealthModule] };
    }
}
