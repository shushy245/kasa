export enum ProbeStatus {
    Up = 'up',
    Down = 'down',
}

// down carries why, so the caller can log it; the reason never reaches a client.
export type ProbeResult = { status: ProbeStatus.Up } | { status: ProbeStatus.Down; reason: string };

export type DatabaseProbe = { check: () => Promise<ProbeResult> };

export const DATABASE_PROBE = Symbol('DatabaseProbe');
