import { HttpStatus } from '@nestjs/common';

import { PublicError } from '../errors/public-error.js';

// one answer for a missing, malformed or unknown caller, so nobody can use it to find out which ids exist.
export class NotSignedInError extends PublicError {
    constructor() {
        super({ status: HttpStatus.UNAUTHORIZED, message: 'not signed in' });
    }
}
