import type { IncomingHttpHeaders } from 'node:http';

import type { MemberId } from './member-id.utils.js';

// works out which member sent a request, or undefined when it can't tell. today a stand-in reads a header
// (header-caller-identity.ts); 1.1's sign-in replaces it behind this same shape.
export type CallerIdentity = { identify: (headers: IncomingHttpHeaders) => Promise<MemberId | undefined> };

export const CALLER_IDENTITY = Symbol('CallerIdentity');
