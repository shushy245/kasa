import { describe, expect, it } from 'vitest';

import { makeShutdown } from './shutdown.utils.js';
import { makeRecordingSteps } from './testkit/recording-shutdown-steps.js';

describe('makeShutdown', () => {
    it('closes the app, then flushes logs, then exports telemetry, then exits cleanly', async () => {
        const { steps, calls } = makeRecordingSteps();

        await makeShutdown(steps)('SIGTERM');

        expect(calls).toEqual([
            'log shutDown: started — signal=SIGTERM',
            'closeApp',
            'flushLogs',
            'shutDownTelemetry',
            'exit 0',
        ]);
    });

    it('ignores a second signal that arrives while shutting down', async () => {
        const { steps, calls } = makeRecordingSteps();
        const shutDown = makeShutdown(steps);

        await Promise.all([shutDown('SIGTERM'), shutDown('SIGINT')]);

        expect(calls.filter((call) => call === 'closeApp')).toHaveLength(1);
    });

    it('still flushes logs and telemetry when closing the app fails, and exits with an error', async () => {
        const { steps, calls } = makeRecordingSteps({ closeApp: true });

        await makeShutdown(steps)('SIGTERM');

        expect(calls).toEqual([
            'log shutDown: started — signal=SIGTERM',
            'closeApp',
            'log shutDown: closing the app failed — pool.end failed',
            'flushLogs',
            'shutDownTelemetry',
            'exit 1',
        ]);
    });
});
