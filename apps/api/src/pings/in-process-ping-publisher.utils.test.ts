import { makeInProcessPingPublisher } from './in-process-ping-publisher.js';
import { describePingPublisherContract } from './ping-publisher.contract.js';

describePingPublisherContract({ name: 'in-process', subject: (consume) => makeInProcessPingPublisher({ consume }) });
