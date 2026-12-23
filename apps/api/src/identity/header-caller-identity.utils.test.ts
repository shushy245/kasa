import { generateUniqueId } from '@kasa/ids';
import { describe, expect, it } from 'vitest';

import { callerHeader, makeHeaderCallerIdentity } from './header-caller-identity.js';

describe('the stand-in caller identity', () => {
    const identity = makeHeaderCallerIdentity();

    it('names the member whose id is in the header', async () => {
        const memberId = generateUniqueId('mem');

        expect(await identity.identify({ [callerHeader]: memberId })).toBe(memberId);
    });

    it.each([
        ['no header', {}],
        ['an empty header', { [callerHeader]: '' }],
        ['an id that isn’t a member’s', { [callerHeader]: generateUniqueId('hh') }],
        ['two ids at once', { [callerHeader]: `${generateUniqueId('mem')}, ${generateUniqueId('mem')}` }],
    ])('names nobody for %s', async (_, headers) => {
        expect(await identity.identify(headers)).toBeUndefined();
    });
});
