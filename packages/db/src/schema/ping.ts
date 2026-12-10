import { sql } from 'drizzle-orm';
import { pgTable, text, timestamp } from 'drizzle-orm/pg-core';

// the walking skeleton's one row per ping (phase 0.3b). a throwaway: 0.4's domain model deletes it.
// the api writes it with raw sql through its pool; this file only owns its shape.
export const ping = pgTable('ping', {
    id: text('id').primaryKey(),
    text: text('text').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
        .notNull()
        .default(sql`clock_timestamp()`),
    updatedAt: timestamp('updated_at', { withTimezone: true })
        .notNull()
        .default(sql`clock_timestamp()`),
});
