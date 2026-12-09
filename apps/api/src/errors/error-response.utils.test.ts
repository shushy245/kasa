import { describe, expect, it } from 'vitest';
import {
    HttpStatus,
    HttpException,
    NotFoundException,
    BadRequestException,
    PayloadTooLargeException,
} from '@nestjs/common';

import { PublicError } from './public-error.js';
import { toErrorResponse } from './error-response.utils.js';

describe('toErrorResponse: only messages written for clients reach them', () => {
    it('passes a public error through with its own status and message', () => {
        expect(
            toErrorResponse(
                new PublicError({ status: HttpStatus.SERVICE_UNAVAILABLE, message: 'postgres unreachable' }),
            ),
        ).toEqual({
            status: 503,
            error: 'postgres unreachable',
        });
    });

    it('replaces a framework 400 message with a fixed one', () => {
        expect(toErrorResponse(new BadRequestException('Unexpected token a, "abc" is not valid JSON'))).toEqual({
            status: 400,
            error: 'malformed request',
        });
    });

    it('replaces a framework 404 message, so the path is not echoed', () => {
        expect(toErrorResponse(new NotFoundException('Cannot GET /admin'))).toEqual({
            status: 404,
            error: 'not found',
        });
    });

    it('names a too-large body plainly', () => {
        expect(toErrorResponse(new PayloadTooLargeException('request entity too large'))).toEqual({
            status: 413,
            error: 'request body too large',
        });
    });

    it('falls back to a generic message for a framework status with no fixed one', () => {
        expect(toErrorResponse(new HttpException('Method Not Allowed', HttpStatus.METHOD_NOT_ALLOWED))).toEqual({
            status: 405,
            error: 'request failed',
        });
    });

    it('answers 500 with a safe message for anything that is not an http exception', () => {
        expect(toErrorResponse(new Error('secret internal detail'))).toEqual({
            status: 500,
            error: 'internal server error',
        });
    });
});
