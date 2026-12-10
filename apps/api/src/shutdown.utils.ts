export type ShutdownSteps = {
    closeApp: () => Promise<void>;
    flushLogs: () => void;
    shutDownTelemetry: () => Promise<void>;
    exit: (code: number) => void;
    log: (message: string) => void;
};

const describeError = (error: unknown): string => (error instanceof Error ? error.message : String(error));

// one place owns the stop order: the app closes first (its pool and last log lines), then pino's buffer is
// written out, then otel exports what it holds, and only then does the process exit. with two signal handlers,
// nest re-sent the signal and killed the process while otel was still exporting.
export const makeShutdown = (steps: ShutdownSteps): ((signal: string) => Promise<void>) => {
    const state: { running: Promise<void> | undefined } = { running: undefined };

    const run = async (signal: string): Promise<void> => {
        steps.log(`shutDown: started — signal=${signal}`);
        const closed = await steps.closeApp().then(
            () => true,
            (error: unknown) => {
                steps.log(`shutDown: closing the app failed — ${describeError(error)}`);

                return false;
            },
        );
        steps.flushLogs();
        await steps.shutDownTelemetry();
        steps.exit(closed ? 0 : 1);
    };

    return (signal) => {
        state.running ??= run(signal);

        return state.running;
    };
};
