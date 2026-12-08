export type FakeClock = { now: () => number; set: (ms: number) => void };

// a clock the test moves by hand.
export const makeFakeClock = (start: number): FakeClock => {
    const state = { ms: start };

    return {
        now: () => state.ms,
        set: (ms: number) => {
            state.ms = ms;
        },
    };
};

// randomness that is always the same bytes, so only the generator's own logic can tell ids apart.
export const fixedRandomBytes = (size: number): Uint8Array => new Uint8Array(size).fill(7);
