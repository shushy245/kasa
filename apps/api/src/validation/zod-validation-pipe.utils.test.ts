import { z } from 'zod';
import { describe, expect, it } from 'vitest';
import { BadRequestException } from '@nestjs/common';
import type { ArgumentMetadata } from '@nestjs/common';

import { ZodValidationPipe } from './zod-validation.pipe.js';

const bodyMetadata: ArgumentMetadata = { type: 'body' };
const signupSchema = z.object({ name: z.string().min(1), age: z.number().int() });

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

        expect(() => pipe.transform({ name: 'noa', age: 'old' }, bodyMetadata)).toThrow(BadRequestException);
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

        expect(() => pipe.transform(undefined, bodyMetadata)).toThrow(BadRequestException);
    });

    it('names the whole body when it is missing', () => {
        const pipe = new ZodValidationPipe(signupSchema);

        expect(() => pipe.transform(undefined, bodyMetadata)).toThrow(/^body: .+/);
    });
});
