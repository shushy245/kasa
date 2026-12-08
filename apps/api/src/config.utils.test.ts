import { describe, expect, it } from 'vitest';

import { toApiPort } from './config.utils.js';

describe('toApiPort', () => {
    it('listens on 3000 when API_PORT is not set', () => {
        expect(toApiPort({})).toBe(3000);
    });

    it('listens on API_PORT when set', () => {
        expect(toApiPort({ API_PORT: '4100' })).toBe(4100);
    });

    it('refuses a port that is not a number', () => {
        expect(() => toApiPort({ API_PORT: 'abc' })).toThrow(/toApiPort: invalid API_PORT/);
    });
});
