import { HttpException } from '@nestjs/common';

// an error whose message was written for the client. only these reach a caller word for word;
// every other http exception (framework, body parser, library) gets a fixed message per status.
export class PublicError extends HttpException {
    constructor({ status, message }: { status: number; message: string }) {
        super(message, status);
    }
}
