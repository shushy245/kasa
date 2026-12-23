import { systemNow } from './clock.js';
import { makeIdGenerator } from './id-generator.utils.js';

export type { IdGeneratorDeps } from './id-generator.utils.js';
export { isUniqueId, makeIdGenerator } from './id-generator.utils.js';

// prefixed, sortable ids for every entity: `mem-` + 8 time digits + 12 random digits, base 62.
export const generateUniqueId: (prefix: string) => string = makeIdGenerator({
    now: systemNow,
    randomBytes: (size) => crypto.getRandomValues(new Uint8Array(size)),
});
