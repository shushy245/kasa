import { describe, expect, it } from 'vitest';

import { makeIdGenerator } from './id-generator.utils.js';
import { fixedRandomBytes, makeFakeClock } from './testkit/fake-clock.js';

describe('makeIdGenerator', () => {
    it('starts every id with its prefix and a dash', () => {
        const generateUniqueId = makeIdGenerator({
            now: makeFakeClock(1_765_000_000_000).now,
            randomBytes: fixedRandomBytes,
        });

        expect(generateUniqueId('mem').startsWith('mem-')).toBe(true);
    });

    it('sorts an id from a later millisecond after an earlier one', () => {
        const clock = makeFakeClock(1_765_000_000_000);
        const generateUniqueId = makeIdGenerator({ now: clock.now, randomBytes: fixedRandomBytes });

        const earlier = generateUniqueId('mem');
        clock.set(1_765_000_000_001);
        const later = generateUniqueId('mem');

        expect(earlier < later).toBe(true);
    });

    it('keeps creation order and never repeats for many ids in the same millisecond', () => {
        const generateUniqueId = makeIdGenerator({
            now: makeFakeClock(1_765_000_000_000).now,
            randomBytes: fixedRandomBytes,
        });

        const ids = Array.from({ length: 1000 }, () => generateUniqueId('mem'));

        expect(new Set(ids).size).toBe(ids.length);
        expect([...ids].sort()).toEqual(ids);
    });

    it('still sorts after the previous id when the clock moves backwards', () => {
        const clock = makeFakeClock(1_765_000_000_500);
        const generateUniqueId = makeIdGenerator({ now: clock.now, randomBytes: fixedRandomBytes });

        const before = generateUniqueId('mem');
        clock.set(1_765_000_000_000);
        const after = generateUniqueId('mem');

        expect(before < after).toBe(true);
    });

    it.each(['', 'm', 'Mem', 'mem-1', 'mem_x', 'toolongprefix'])('refuses the prefix %j', (prefix) => {
        const generateUniqueId = makeIdGenerator({
            now: makeFakeClock(1_765_000_000_000).now,
            randomBytes: fixedRandomBytes,
        });

        expect(() => generateUniqueId(prefix)).toThrow(/generateUniqueId: invalid prefix/);
    });
});
