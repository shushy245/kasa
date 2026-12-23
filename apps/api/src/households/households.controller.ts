import { generateUniqueId } from '@kasa/ids';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { Body, Controller, HttpCode, HttpStatus, Inject, Post, UseGuards } from '@nestjs/common';

import { createHousehold } from './households.store.js';
import { toPosterMembership } from './membership.utils.js';
import { currentTraceparent } from '../tracing/with-span.js';
import type { MemberId } from '../identity/member-id.utils.js';
import { MEMBER_DATABASE } from '../database/member-database.js';
import { CallerGuard, CallerId } from '../identity/caller.guard.js';
import { HOUSEHOLD_PUBLISHER } from './household-publisher.port.js';
import type { MemberDatabase } from '../database/member-database.js';
import { NotSignedInError } from '../identity/not-signed-in.error.js';
import type { HouseholdPublisher } from './household-publisher.port.js';
import { ZodValidationPipe } from '../validation/zod-validation.pipe.js';
import type { HouseholdBody, HouseholdCreatedBody } from './households.utils.js';
import { householdBodySchema, toHouseholdCreatedEvent } from './households.utils.js';

@Controller('households')
@UseGuards(CallerGuard)
export class HouseholdsController {
    constructor(
        @Inject(MEMBER_DATABASE) private readonly database: MemberDatabase,
        @Inject(HOUSEHOLD_PUBLISHER) private readonly publisher: HouseholdPublisher,
        @InjectPinoLogger(HouseholdsController.name) private readonly logger: PinoLogger,
    ) {}

    // commit first, then publish: a failed write publishes nothing. a failed publish after the commit leaves the
    // household stored and the client told 500, the dual-write gap 0.5's outbox closes.
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(
        @CallerId() memberId: MemberId,
        @Body(new ZodValidationPipe(householdBodySchema)) { posterRole }: HouseholdBody,
    ): Promise<HouseholdCreatedBody> {
        const id = generateUniqueId('hh');
        const context = { householdId: id, memberId, posterRole };
        this.logger.info(context, 'HouseholdsController.create: started');
        const stored = await createHousehold({
            database: this.database,
            memberId,
            id,
            membership: toPosterMembership(posterRole),
        });
        if (stored === undefined) {
            this.logger.warn(context, 'HouseholdsController.create: no such member, nothing written');
            throw new NotSignedInError();
        }
        const event = toHouseholdCreatedEvent({
            eventId: generateUniqueId('evt'),
            household: { id, createdAt: stored.createdAt },
            traceparent: currentTraceparent(),
        });
        this.logger.info(
            { ...context, eventId: event.eventId },
            'HouseholdsController.create: stored, publishing the household event',
        );
        await this.publisher.publish(event);

        return { id, ...stored };
    }
}
