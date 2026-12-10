import { Module } from '@nestjs/common';
import type { DynamicModule } from '@nestjs/common';

import { makePingWorker } from './ping-worker.js';
import { PingsController } from './pings.controller.js';
import { PING_PUBLISHER } from './ping-publisher.port.js';
import type { WhatsappSender } from '../whatsapp/whatsapp-sender.port.js';
import { makeInProcessPingPublisher } from './in-process-ping-publisher.js';

// the walking skeleton's path (phase 0.3b). the sender arrives from the composition root.
@Module({})
export class PingsModule {
    static register({ whatsappSender }: { whatsappSender: WhatsappSender }): DynamicModule {
        const worker = makePingWorker({ sender: whatsappSender });

        return {
            module: PingsModule,
            controllers: [PingsController],
            providers: [{ provide: PING_PUBLISHER, useValue: makeInProcessPingPublisher({ consume: worker.handle }) }],
        };
    }
}
