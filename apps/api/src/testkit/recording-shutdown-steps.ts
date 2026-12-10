import type { ShutdownSteps } from '../shutdown.utils.js';

// records each step by name, in the order shutdown ran it.
export const makeRecordingSteps = (
    failing: { closeApp: boolean } = { closeApp: false },
): {
    steps: ShutdownSteps;
    calls: string[];
} => {
    const calls: string[] = [];

    return {
        calls,
        steps: {
            closeApp: async () => {
                calls.push('closeApp');
                if (failing.closeApp) throw new Error('pool.end failed');
            },
            flushLogs: () => calls.push('flushLogs'),
            shutDownTelemetry: async () => {
                calls.push('shutDownTelemetry');
            },
            exit: (code) => calls.push(`exit ${code}`),
            log: (message) => calls.push(`log ${message}`),
        },
    };
};
