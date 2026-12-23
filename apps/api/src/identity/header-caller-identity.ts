import { memberIdSchema } from './member-id.utils.js';
import type { CallerIdentity } from './caller-identity.port.js';

export const callerHeader = 'x-kasa-member-id';

// stand-in for sign-in (replaced in 1.1): believes whatever member id the caller writes. production refuses to boot
// with it (toCallerIdentityKind).
export const makeHeaderCallerIdentity = (): CallerIdentity => ({
    identify: async (headers) => memberIdSchema.safeParse(headers[callerHeader]).data,
});
