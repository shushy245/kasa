import { describe, expect, it } from 'vitest';

import { generateUniqueId, isUniqueId } from './index.js';

describe('isUniqueId', () => {
    it('accepts an id made with that prefix', () => {
        expect(isUniqueId({ prefix: 'mem', value: generateUniqueId('mem') })).toBe(true);
    });

    it.each([
        ['an empty string', ''],
        ['the prefix alone', 'mem-'],
        ['an id of another prefix', generateUniqueId('hh')],
        ['an id one character short', generateUniqueId('mem').slice(0, -1)],
        ['an id one character long', `${generateUniqueId('mem')}a`],
        ['a character outside the alphabet', `${generateUniqueId('mem').slice(0, -1)}!`],
        ['a line break in place of the last character', `${generateUniqueId('mem').slice(0, -1)}\n`],
    ])('refuses %s', (_, value) => {
        expect(isUniqueId({ prefix: 'mem', value })).toBe(false);
    });
});
