import { generateUniqueId } from '@kasa/ids';
import { describe, expect, it } from 'vitest';

import { memberIdSchema } from './member-id.utils.js';

describe('memberIdSchema', () => {
    it('accepts an id made for a member', () => {
        expect(memberIdSchema.safeParse(generateUniqueId('mem')).success).toBe(true);
    });

    it.each([
        ['nothing', undefined],
        ['an empty string', ''],
        ['another entity’s id', generateUniqueId('hh')],
        ['an id one character short', generateUniqueId('mem').slice(0, -1)],
        ['an id one character long', `${generateUniqueId('mem')}a`],
        ['sql after a real id', `${generateUniqueId('mem')}'; drop table member`],
        ['a line break after a real id', `${generateUniqueId('mem')}\n`],
    ])('refuses %s', (_, value) => {
        expect(memberIdSchema.safeParse(value).success).toBe(false);
    });
});
