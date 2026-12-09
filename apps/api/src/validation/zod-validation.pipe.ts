import { z } from 'zod';
import { HttpStatus, PipeTransform } from '@nestjs/common';

import { PublicError } from '../errors/public-error.js';

// an empty path means the problem is the whole value, e.g. a request with no body at all.
const describePath = (path: PropertyKey[]): string => (path.length === 0 ? 'body' : path.join('.'));

export class ZodValidationPipe implements PipeTransform {
    constructor(private readonly schema: z.ZodType) {}

    transform(value: unknown, _metadata: unknown): unknown {
        const parsed = this.schema.safeParse(value);

        if (!parsed.success) {
            const { issues } = parsed.error;
            throw new PublicError({
                status: HttpStatus.BAD_REQUEST,
                message: issues.map((issue) => `${describePath(issue.path)}: ${issue.message}`).join(`; `),
            });
        }

        return parsed.data;
    }
}
