import type { Request } from 'express';
import { CanActivate, createParamDecorator, ExecutionContext, Inject, Injectable } from '@nestjs/common';

import type { MemberId } from './member-id.utils.js';
import { NotSignedInError } from './not-signed-in.error.js';
import { CALLER_IDENTITY } from './caller-identity.port.js';
import type { CallerIdentity } from './caller-identity.port.js';

type IdentifiedRequest = Request & { callerId?: MemberId };

// a guard, because nest runs guards before it reads the body: a stranger gets 401, whatever they sent.
// it knows the caller's id is well formed. only the database knows whether that member exists.
@Injectable()
export class CallerGuard implements CanActivate {
    constructor(@Inject(CALLER_IDENTITY) private readonly identity: CallerIdentity) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<IdentifiedRequest>();
        const callerId = await this.identity.identify(request.headers);
        if (callerId === undefined) throw new NotSignedInError();
        request.callerId = callerId;

        return true;
    }
}

// the caller CallerGuard found. a route that asks for it without the guard fails loudly instead of running as nobody.
export const CallerId = createParamDecorator((_: unknown, context: ExecutionContext): MemberId => {
    const { callerId } = context.switchToHttp().getRequest<IdentifiedRequest>();
    if (callerId === undefined) throw new Error('CallerId: no caller on the request — is CallerGuard on this route?');

    return callerId;
});
