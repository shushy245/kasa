// pure helpers behind the app driver.

// the largest json body express reads by default: 100 KiB. the api keeps the default; the size-limit
// tests pin it, so a change in express shows up as a failing test.
export const jsonBodyLimitBytes = 100 * 1024;

// pino's numeric levels.
export const pinoErrorLevel = 50;
export const pinoWarnLevel = 40;

// a json body whose serialized size is exactly `bytes`: {"name":"aaa…"}.
export const bodyOfBytes = (bytes: number): string => {
    const wrapper = '{"name":""}';

    return `{"name":"${'a'.repeat(bytes - wrapper.length)}"}`;
};
