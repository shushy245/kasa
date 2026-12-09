import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { Controller, Get, HttpStatus, Inject } from '@nestjs/common';

import { isDown } from './health.utils.js';
import type { HealthBody } from './health.utils.js';
import { PublicError } from '../errors/public-error.js';
import { DATABASE_PROBE } from './database-probe.port.js';
import type { DatabaseProbe } from './database-probe.port.js';

@Controller('health')
export class HealthController {
    constructor(
        @Inject(DATABASE_PROBE) private readonly database: DatabaseProbe,
        @InjectPinoLogger(HealthController.name) private readonly logger: PinoLogger,
    ) {}

    @Get()
    async check(): Promise<HealthBody> {
        const result = await this.database.check();
        if (isDown(result)) {
            this.logger.warn({ reason: result.reason }, 'HealthController.check: postgres unreachable, answering 503');
            throw new PublicError({ status: HttpStatus.SERVICE_UNAVAILABLE, message: 'postgres unreachable' });
        }
        this.logger.info('HealthController.check: postgres up');

        return { status: 'ok' };
    }
}
