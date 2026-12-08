import { describe, expect, it } from 'vitest';

import { generateUniqueId } from './index.js';

describe('generateUniqueId', () => {
    it('makes a prefix, a dash and 20 base-62 digits, each id after the last', () => {
        const first = generateUniqueId('mem');
        const second = generateUniqueId('mem');

        expect(first).toMatch(/^mem-[0-9A-Za-z]{20}$/);
        expect(first < second).toBe(true);
    });
});
