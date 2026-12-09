import { sql } from 'drizzle-orm';
import { bigint, boolean, index, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

// feature flags (adr 0005): an append-only history and a read table holding each flag's latest version.
// python (packages/flags) reads and writes these with raw sql; this file only owns their shape.
// the trigger that keeps the read table in step lives in a hand-written migration (drizzle has no trigger api).

export const featureFlags = pgTable(
    'feature_flags',
    {
        versionId: bigint('version_id', { mode: 'number' }).primaryKey().generatedAlwaysAsIdentity(),
        id: text('id').notNull(),
        key: text('key').notNull(),
        name: text('name').notNull(),
        description: text('description').notNull(),
        defaultValue: boolean('default_value').notNull(),
        deleted: boolean('deleted').notNull(),
        updatedBy: text('updated_by').notNull(),
        updatedAt: timestamp('updated_at', { withTimezone: true })
            .notNull()
            .default(sql`clock_timestamp()`),
    },
    ({ id, updatedAt }) => [index('feature_flags_id_updated_at').on(id, updatedAt.desc().nullsFirst())],
);

export const rFeatureFlags = pgTable('r_feature_flags', {
    id: text('id').primaryKey(),
    key: text('key').notNull().unique('r_feature_flags_key_key'),
    name: text('name').notNull(),
    description: text('description').notNull(),
    defaultValue: boolean('default_value').notNull(),
    deleted: boolean('deleted').notNull(),
    updatedBy: text('updated_by').notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull(),
});
