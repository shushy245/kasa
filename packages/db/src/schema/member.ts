import { sql } from 'drizzle-orm';
import { pgPolicy, pgTable, text } from 'drizzle-orm/pg-core';

import { city } from './city.js';
import { timestamps } from './timestamps.js';
import { currentMemberId, kasaApi } from './row-rules.js';

// a person approved into kasa. their city lives only here, and every other rule reads it from this row (adr 0010).
export const member = pgTable(
    'member',
    {
        id: text('id').primaryKey(),
        cityId: text('city_id')
            .notNull()
            .references(() => city.id),
        ...timestamps,
    },
    ({ id }) => [pgPolicy('member_reads_self', { for: 'select', to: kasaApi, using: sql`${id} = ${currentMemberId}` })],
);
