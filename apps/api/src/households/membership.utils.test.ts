import { HouseholdRole } from '@kasa/db';
import { describe, expect, it } from 'vitest';

import { seatOf, toPosterMembership } from './membership.utils.js';

describe('a poster’s membership', () => {
    it('is a leaver with no seat', () => {
        const membership = toPosterMembership(HouseholdRole.Leaver);

        expect(membership).toEqual({ role: 'leaver' });
        expect(seatOf(membership)).toBeUndefined();
    });

    it('is a stayer in the first seat', () => {
        const membership = toPosterMembership(HouseholdRole.Stayer);

        expect(membership).toEqual({ role: 'stayer', seat: 1 });
        expect(seatOf(membership)).toBe(1);
    });
});
