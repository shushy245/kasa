import { Module } from '@nestjs/common';
import type { DynamicModule } from '@nestjs/common';

import { makeHouseholdWorker } from './household-worker.js';
import { HouseholdsController } from './households.controller.js';
import { HOUSEHOLD_PUBLISHER } from './household-publisher.port.js';
import type { WhatsappSender } from '../whatsapp/whatsapp-sender.port.js';
import { makeInProcessHouseholdPublisher } from './in-process-household-publisher.js';

// creating a household, through the walking skeleton's stand-ins (phase 0.3b). the sender arrives from the
// composition root.
@Module({})
export class HouseholdsModule {
    static register({ whatsappSender }: { whatsappSender: WhatsappSender }): DynamicModule {
        const worker = makeHouseholdWorker({ sender: whatsappSender });

        return {
            module: HouseholdsModule,
            controllers: [HouseholdsController],
            providers: [
                { provide: HOUSEHOLD_PUBLISHER, useValue: makeInProcessHouseholdPublisher({ consume: worker.handle }) },
            ],
        };
    }
}
