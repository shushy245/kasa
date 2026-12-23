import { sql } from 'drizzle-orm';
import { foreignKey, index, pgPolicy, pgTable, text, timestamp, unique } from 'drizzle-orm/pg-core';

import { member } from './member.js';
import { household } from './household.js';
import { timestamps } from './timestamps.js';
import { householdMember } from './household-member.js';
import { currentCityId, currentMemberId, kasaApi } from './row-rules.js';

// a finder's visit to a household (bible §11.2). booking, disputes and the rest of its states are phase 3.2; until
// then the api can read a viewing but not add one.
export const viewing = pgTable(
    'viewing',
    {
        id: text('id').primaryKey(),
        householdId: text('household_id').notNull(),
        finderId: text('finder_id')
            .notNull()
            .references(() => member.id),
        cityId: text('city_id').notNull(),
        // empty until the visit is confirmed as having happened. a booked visit isn't a visit yet.
        confirmedHappenedAt: timestamp('confirmed_happened_at', { withTimezone: true }),
        ...timestamps,
    },
    ({ id, householdId, finderId, cityId }) => [
        foreignKey({
            name: 'viewing_household_city_fk',
            columns: [householdId, cityId],
            foreignColumns: [household.id, household.cityId],
        }),
        // what a table about a viewing points its two-column foreign key at, so it can't name another city.
        unique('viewing_id_city').on(id, cityId),
        index('viewing_household_id').on(householdId),
        index('viewing_finder_id').on(finderId),
        // the finder, and everyone in the household: its schedule is shared (bible §10.1).
        pgPolicy('viewing_read_by_its_two_sides', {
            for: 'select',
            to: kasaApi,
            using: sql`${cityId} = ${currentCityId} and (${finderId} = ${currentMemberId} or exists (
                select 1 from ${householdMember}
                where ${householdMember.householdId} = ${householdId} and ${householdMember.memberId} = ${currentMemberId}
            ))`,
        }),
    ],
);
