import { Controller, Get, Inject, ServiceUnavailableException } from '@nestjs/common';

import { isDown } from './health.utils.js';
import type { HealthBody } from './health.utils.js';
import { DATABASE_PROBE } from './database-probe.port.js';
import type { DatabaseProbe } from './database-probe.port.js';

@Controller('health')
export class HealthController {
    constructor(@Inject(DATABASE_PROBE) private readonly database: DatabaseProbe) {}

    @Get()
    async check(): Promise<HealthBody> {
        const result = await this.database.check();
        if (isDown(result)) throw new ServiceUnavailableException('postgres unreachable');

        return { status: 'ok' };
    }
}
