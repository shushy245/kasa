import { makeFakeDatabaseProbe } from '../testkit/fake-database-probe.js';
import { describeDatabaseProbeContract } from './database-probe.contract.js';

describeDatabaseProbeContract({
    name: 'fake',
    subjects: {
        reachable: () => makeFakeDatabaseProbe({ reachable: true, delaysMs: [] }),
        unreachable: () => makeFakeDatabaseProbe({ reachable: false, delaysMs: [] }),
    },
});
