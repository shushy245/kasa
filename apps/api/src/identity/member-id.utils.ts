import { z } from 'zod';

// a member's id, checked and branded: a plain string isn't one, so an unchecked value can't become who is asking.
export const memberIdSchema = z
    .string()
    .regex(/^mem-[0-9A-Za-z]{20}$/)
    .brand<'MemberId'>();

export type MemberId = z.infer<typeof memberIdSchema>;
