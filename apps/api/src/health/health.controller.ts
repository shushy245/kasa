import { Controller, Get } from '@nestjs/common';

import type { HealthBody } from './health.utils.js';

@Controller('health')
export class HealthController {
    @Get()
    check(): HealthBody {
        return { status: 'ok' };
    }
}
