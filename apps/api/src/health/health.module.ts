import { Module } from '@nestjs/common';

import { HealthController } from './health.controller.js';

// the database probe comes from DatabaseModule, the only place that holds the pool.
@Module({ controllers: [HealthController] })
export class HealthModule {}
