import { describe, expect, it } from 'vitest';

import { pickCorrelationId } from './correlation-id.utils.js';

const generate = (): string => 'req-generated';

describe('pickCorrelationId', () => {
    it('keeps the caller’s correlation id when it is well formed', () => {
        expect(pickCorrelationId({ header: 'web-0VdEGDGQNA6HHmZgXFEG', generate })).toBe('web-0VdEGDGQNA6HHmZgXFEG');
    });

    it('makes a new id when the caller sent none', () => {
        expect(pickCorrelationId({ header: undefined, generate })).toBe('req-generated');
    });

    it.each([
        ['a line break, which could forge log lines', 'abc\ninjected'],
        ['spaces', 'two words'],
        ['more than 100 characters', 'a'.repeat(101)],
        ['nothing', ''],
    ])('makes a new id when the caller’s id has %s', (_, header) => {
        expect(pickCorrelationId({ header, generate })).toBe('req-generated');
    });

    it('makes a new id when the header was sent twice', () => {
        expect(pickCorrelationId({ header: ['one', 'two'], generate })).toBe('req-generated');
    });
});
