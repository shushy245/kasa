import { sql } from 'drizzle-orm';
import { timestamp } from 'drizzle-orm/pg-core';

// postgres sets both, so every row's times come from one clock (adr 0007).
export const timestamps = {
    createdAt: timestamp('created_at', { withTimezone: true })
        .notNull()
        .default(sql`clock_timestamp()`),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .notNull()
        .default(sql`clock_timestamp()`),
};
