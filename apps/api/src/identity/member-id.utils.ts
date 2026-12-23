import { z } from 'zod';
import { isUniqueId } from '@kasa/ids';

// a member's id, checked and branded: a plain string isn't one, so an unchecked value can't become who is asking.
export const memberIdSchema = z
    .string()
    .refine((value) => isUniqueId({ prefix: 'mem', value }), 'not a member id')
    .brand<'MemberId'>();

export type MemberId = z.infer<typeof memberIdSchema>;
