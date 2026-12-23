import type { PoolConfig } from 'pg';
import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import type { DestinationStream } from 'pino';
import type { DynamicModule } from '@nestjs/common';

import { HealthModule } from './health/health.module.js';
import { LoggingModule } from './logging/logging.module.js';
import { IdentityModule } from './identity/identity.module.js';
import { SkeletonModule } from './skeleton/skeleton.module.js';
import { DatabaseModule } from './database/database.module.js';
import { HouseholdsModule } from './households/households.module.js';
import { ErrorResponseFilter } from './errors/error-response.filter.js';
import type { CallerIdentity } from './identity/caller-identity.port.js';
import type { WhatsappSender } from './whatsapp/whatsapp-sender.port.js';

export type AppConfig = {
    poolConfig: PoolConfig;
    logDestination: DestinationStream;
    whatsappSender: WhatsappSender;
    callerIdentity: CallerIdentity;
};

// config arrives from the composition root (main.ts); no module reads the environment itself.
@Module({})
export class AppModule {
    static register({ poolConfig, logDestination, whatsappSender, callerIdentity }: AppConfig): DynamicModule {
        return {
            module: AppModule,
            imports: [
                LoggingModule.register({ destination: logDestination }),
                DatabaseModule.register({ poolConfig }),
                IdentityModule.register({ callerIdentity }),
                HealthModule,
                HouseholdsModule.register({ whatsappSender }),
                SkeletonModule,
            ],
            // every exception, from any module, leaves the api as `{ error }`.
            providers: [{ provide: APP_FILTER, useClass: ErrorResponseFilter }],
        };
    }
}
