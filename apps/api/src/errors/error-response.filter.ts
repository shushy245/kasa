import type { Response } from 'express';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { Catch, HttpStatus, ArgumentsHost, ExceptionFilter } from '@nestjs/common';

import { toErrorResponse } from './error-response.utils.js';

@Catch()
export class ErrorResponseFilter implements ExceptionFilter {
    constructor(@InjectPinoLogger(ErrorResponseFilter.name) private readonly logger: PinoLogger) {}

    catch(exception: unknown, host: ArgumentsHost): void {
        const { status, error } = toErrorResponse(exception);

        if (status === HttpStatus.INTERNAL_SERVER_ERROR)
            this.logger.error({ err: exception }, 'ErrorResponseFilter.catch: unhandled error, answering 500');
        else this.logger.warn({ status, err: exception }, `ErrorResponseFilter.catch: answering ${status}`);

        host.switchToHttp().getResponse<Response>().status(status).json({ error });
    }
}
