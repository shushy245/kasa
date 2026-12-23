import { sql } from 'drizzle-orm';
import { pgPolicy, pgTable, text, unique } from 'drizzle-orm/pg-core';

import { city } from './city.js';
import { timestamps } from './timestamps.js';
import { currentCityId, currentMemberId, kasaApi } from './row-rules.js';

// the people of one apartment (bible §10.1). who they are is in household_member.
export const household = pgTable(
    'household',
    {
        id: text('id').primaryKey(),
        cityId: text('city_id')
            .notNull()
            .references(() => city.id),
        ...timestamps,
    },
    ({ id, cityId }) => [
        // what household_member's two-column foreign key points at, so a membership can't name another city.
        unique('household_id_city').on(id, cityId),
        // the member check repeats household_member's own read rule on purpose: this rule stays right if that one is
        // ever widened, say to show housemates.
        // written as plain sql, not through the household_member object: that file imports this one.
        pgPolicy('household_read_by_its_members', {
            for: 'select',
            to: kasaApi,
            using: sql`${cityId} = ${currentCityId} and exists (
                select 1 from household_member
                where household_member.household_id = ${id} and household_member.member_id = ${currentMemberId}
            )`,
        }),
        pgPolicy('household_created_in_own_city', {
            for: 'insert',
            to: kasaApi,
            withCheck: sql`${cityId} = ${currentCityId}`,
        }),
    ],
);
