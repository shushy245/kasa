import type { Response } from 'express';
import { InjectPinoLogger, PinoLogger } from 'nestjs-pino';
import { ExceptionFilter, Catch, HttpException, HttpStatus, ArgumentsHost } from '@nestjs/common';

@Catch()
export class ErrorResponseFilter implements ExceptionFilter {
    constructor(@InjectPinoLogger(ErrorResponseFilter.name) private readonly logger: PinoLogger) {}

    catch(exception: unknown, host: ArgumentsHost): void {
        const response = host.switchToHttp().getResponse<Response>();

        if (!(exception instanceof HttpException)) {
            this.logger.error({ err: exception }, 'ErrorResponseFilter.catch: unhandled error, answering 500');
            response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ error: 'internal server error' });

            return;
        }

        const status = exception.getStatus();
        this.logger.warn({ status, message: exception.message }, `ErrorResponseFilter.catch: answering ${status}`);
        response.status(status).json({ error: exception.message });
    }
}
