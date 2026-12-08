import { ProbeStatus } from '../health/database-probe.port.js';
import type { DatabaseProbe } from '../health/database-probe.port.js';

export const makeFakeDatabaseProbe = ({ reachable }: { reachable: boolean }): DatabaseProbe => ({
    check: async () =>
        Promise.resolve(
            reachable ? { status: ProbeStatus.Up } : { status: ProbeStatus.Down, reason: 'fake: database down' },
        ),
});
