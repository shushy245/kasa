import { pgTable, text } from 'drizzle-orm/pg-core';

// the cities kasa knows. the same list for everyone, so it has no row rules.
export const city = pgTable('city', {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
});
