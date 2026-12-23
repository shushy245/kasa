import { Module } from '@nestjs/common';
import type { DynamicModule } from '@nestjs/common';

import { CALLER_IDENTITY } from './caller-identity.port.js';
import type { CallerIdentity } from './caller-identity.port.js';

// global, so any module's routes can use CallerGuard.
@Module({})
export class IdentityModule {
    static register({ callerIdentity }: { callerIdentity: CallerIdentity }): DynamicModule {
        return {
            module: IdentityModule,
            global: true,
            providers: [{ provide: CALLER_IDENTITY, useValue: callerIdentity }],
            exports: [CALLER_IDENTITY],
        };
    }
}
