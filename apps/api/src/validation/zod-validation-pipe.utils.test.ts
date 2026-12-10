import { z } from 'zod';
import { describe, expect, it } from 'vitest';
import type { ArgumentMetadata } from '@nestjs/common';

import { PublicError } from '../errors/public-error.js';
import { ZodValidationPipe } from './zod-validation.pipe.js';

const bodyMetadata: ArgumentMetadata = { type: 'body' };
const signupSchema = z.object({ name: z.string().min(1), age: z.number().int() });
const addressSchema = z.object({ address: z.object({ city: z.string() }) });

describe('ZodValidationPipe', () => {
    it('hands back the parsed value when it fits the schema', () => {
        const pipe = new ZodValidationPipe(signupSchema);

        expect(pipe.transform({ name: 'noa', age: 29 }, bodyMetadata)).toEqual({ name: 'noa', age: 29 });
    });

    it('drops keys the schema does not know', () => {
        const pipe = new ZodValidationPipe(signupSchema);

        expect(pipe.transform({ name: 'noa', age: 29, isAdmin: true }, bodyMetadata)).toEqual({ name: 'noa', age: 29 });
    });

    it('refuses a value that does not fit with a 400', () => {
        const pipe = new ZodValidationPipe(signupSchema);

        expect(() => pipe.transform({ name: 'noa', age: 'old' }, bodyMetadata)).toThrow(PublicError);
    });

    it('names the bad field and what is wrong with it', () => {
        const pipe = new ZodValidationPipe(signupSchema);

        expect(() => pipe.transform({ name: 'noa', age: 'old' }, bodyMetadata)).toThrow(/^age: .+/);
    });

    it('names every bad field, separated by "; "', () => {
        const pipe = new ZodValidationPipe(signupSchema);

        expect(() => pipe.transform({ name: '', age: 'old' }, bodyMetadata)).toThrow(/^name: .+; age: .+$/);
    });

    it('refuses a missing body with a 400', () => {
        const pipe = new ZodValidationPipe(signupSchema);

        expect(() => pipe.transform(undefined, bodyMetadata)).toThrow(PublicError);
    });

    it('names the whole body when it is missing', () => {
        const pipe = new ZodValidationPipe(signupSchema);

        expect(() => pipe.transform(undefined, bodyMetadata)).toThrow(/^body: .+/);
    });

    it('names a nested field by its dotted path', () => {
        const pipe = new ZodValidationPipe(addressSchema);

        expect(() => pipe.transform({ address: { city: 7 } }, bodyMetadata)).toThrow(/^address\.city: /);
    });
});
