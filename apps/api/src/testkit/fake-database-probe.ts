import { setTimeout as sleep } from 'node:timers/promises';

import { ProbeStatus } from '../health/database-probe.port.js';
import type { DatabaseProbe } from '../health/database-probe.port.js';

// answers after the next delay in the list (then immediately), so tests can make concurrent requests overlap.
export const makeFakeDatabaseProbe = ({
    reachable,
    delaysMs,
}: {
    reachable: boolean;
    delaysMs: number[];
}): DatabaseProbe => {
    const state = { remaining: delaysMs };

    return {
        check: async () => {
            const [delay = 0, ...rest] = state.remaining;
            state.remaining = rest;
            await sleep(delay);

            return reachable ? { status: ProbeStatus.Up } : { status: ProbeStatus.Down, reason: 'fake: database down' };
        },
    };
};
