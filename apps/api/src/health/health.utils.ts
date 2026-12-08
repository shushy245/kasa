import { ProbeStatus } from './database-probe.port.js';
import type { ProbeResult } from './database-probe.port.js';

export type HealthBody = { status: 'ok' };

export const isDown = (result: ProbeResult): result is Extract<ProbeResult, { status: ProbeStatus.Down }> =>
    result.status === ProbeStatus.Down;
