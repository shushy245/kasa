import { makeInProcessHouseholdPublisher } from './in-process-household-publisher.js';
import { describeHouseholdPublisherContract } from './household-publisher.contract.js';

describeHouseholdPublisherContract({
    name: 'in-process',
    subject: (consume) => makeInProcessHouseholdPublisher({ consume }),
});
