import { HttpStatus, HttpException } from '@nestjs/common';

import { PublicError } from './public-error.js';

export type ErrorResponse = { status: number; error: string };

const internalErrorMessage = 'internal server error';
const fallbackMessage = 'request failed';

// what a client reads for an http exception we didn't write: never the framework's or a parser's text.
const fixedMessageMap: Partial<Record<number, string>> = {
    [HttpStatus.BAD_REQUEST]: 'malformed request',
    [HttpStatus.NOT_FOUND]: 'not found',
    [HttpStatus.PAYLOAD_TOO_LARGE]: 'request body too large',
};

export const isPublicError = (exception: unknown): exception is PublicError => exception instanceof PublicError;

export const isHttpException = (exception: unknown): exception is HttpException => exception instanceof HttpException;

// the one decision behind every non-2xx answer: which status, and which words the client may see.
export const toErrorResponse = (exception: unknown): ErrorResponse => {
    if (isPublicError(exception)) return { status: exception.getStatus(), error: exception.message };
    if (!isHttpException(exception)) return { status: HttpStatus.INTERNAL_SERVER_ERROR, error: internalErrorMessage };
    const status = exception.getStatus();

    return { status, error: fixedMessageMap[status] ?? fallbackMessage };
};
