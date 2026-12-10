import type { Pool } from 'pg';
import { generateUniqueId } from '@kasa/ids';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { Body, Controller, HttpCode, HttpStatus, Inject, Post } from '@nestjs/common';

import { insertPing } from './pings.store.js';
import { PG_POOL } from '../database/database.utils.js';
import { PING_PUBLISHER } from './ping-publisher.port.js';
import { currentTraceparent } from '../tracing/with-span.js';
import type { PingPublisher } from './ping-publisher.port.js';
import { pingBodySchema, toPingEvent } from './pings.utils.js';
import type { PingBody, PingCreatedBody } from './pings.utils.js';
import { ZodValidationPipe } from '../validation/zod-validation.pipe.js';

@Controller('pings')
export class PingsController {
    constructor(
        @Inject(PG_POOL) private readonly pool: Pool,
        @Inject(PING_PUBLISHER) private readonly publisher: PingPublisher,
        @InjectPinoLogger(PingsController.name) private readonly logger: PinoLogger,
    ) {}

    // write first, then publish: a failed insert publishes nothing. a failed publish after the insert leaves the row
    // written and the client told 500, the dual-write gap 0.5's outbox closes.
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body(new ZodValidationPipe(pingBodySchema)) { text }: PingBody): Promise<PingCreatedBody> {
        const id = generateUniqueId('png');
        this.logger.info({ pingId: id, length: text.length }, 'PingsController.create: started');
        const { createdAt, updatedAt } = await insertPing({ pool: this.pool, id, text });
        const event = toPingEvent({
            eventId: generateUniqueId('evt'),
            ping: { id, text, createdAt },
            traceparent: currentTraceparent(),
        });
        this.logger.info(
            { pingId: id, eventId: event.eventId },
            'PingsController.create: stored, publishing the ping event',
        );
        await this.publisher.publish(event);

        return { id, createdAt, updatedAt };
    }
}
