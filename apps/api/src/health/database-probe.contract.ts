import { describe, expect, it } from 'vitest';

import { ProbeStatus } from './database-probe.port.js';
import type { DatabaseProbe } from './database-probe.port.js';

export type DatabaseProbeContractSubjects = {
    reachable: () => DatabaseProbe;
    unreachable: () => DatabaseProbe;
};

// what every DatabaseProbe promises; run against the fake in unit tests and the real adapter in integration.
export const describeDatabaseProbeContract = ({
    name,
    subjects,
}: {
    name: string;
    subjects: DatabaseProbeContractSubjects;
}): void => {
    describe(`DatabaseProbe contract: ${name}`, () => {
        it('reports up when the database answers', async () => {
            expect(await subjects.reachable().check()).toEqual({ status: ProbeStatus.Up });
        });

        it('reports down, with a reason, when the database does not answer', async () => {
            expect(await subjects.unreachable().check()).toEqual({
                status: ProbeStatus.Down,
                reason: expect.any(String),
            });
        });
    });
};
