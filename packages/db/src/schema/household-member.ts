import { sql } from 'drizzle-orm';
import {
    boolean,
    check,
    foreignKey,
    index,
    pgEnum,
    pgPolicy,
    pgTable,
    primaryKey,
    smallint,
    text,
    unique,
    uniqueIndex,
} from 'drizzle-orm/pg-core';

import { member } from './member.js';
import { household } from './household.js';
import { timestamps } from './timestamps.js';
import { currentCityId, currentMemberId, kasaApi } from './row-rules.js';

export enum HouseholdRole {
    Stayer = 'stayer',
    Leaver = 'leaver',
}

export const householdRole = pgEnum('household_role', HouseholdRole);

// who is in a household, and as what (adr 0008). a stayer holds one of three seats and a leaver holds none, so
// `unique (household_id, seat)` is the three-stayer cap: a fourth has no seat to take, however many join at once.
export const householdMember = pgTable(
    'household_member',
    {
        householdId: text('household_id').notNull(),
        memberId: text('member_id')
            .notNull()
            .references(() => member.id),
        cityId: text('city_id').notNull(),
        role: householdRole('role').notNull(),
        seat: smallint('seat'),
        isPoster: boolean('is_poster').notNull(),
        ...timestamps,
    },
    ({ householdId, memberId, cityId, role, seat, isPoster }) => [
        primaryKey({ name: 'household_member_pk', columns: [householdId, memberId] }),
        foreignKey({
            name: 'household_member_household_city_fk',
            columns: [householdId, cityId],
            foreignColumns: [household.id, household.cityId],
        }),
        unique('household_member_seat_taken').on(householdId, seat),
        check('household_member_seat_range', sql`${seat} between 1 and 3`),
        check('household_member_seat_matches_role', sql`(${role} = 'stayer') = (${seat} is not null)`),
        uniqueIndex('household_member_one_poster')
            .on(householdId)
            .where(sql`${isPoster}`),
        uniqueIndex('household_member_one_leaver')
            .on(householdId)
            .where(sql`${role} = 'leaver'`),
        // "which households is this member in", the question every household rule asks.
        index('household_member_member_id').on(memberId, householdId),
        pgPolicy('household_member_reads_self', {
            for: 'select',
            to: kasaApi,
            using: sql`${memberId} = ${currentMemberId} and ${cityId} = ${currentCityId}`,
        }),
        // only yourself, and only as the poster. a household has one poster, so nobody can slip into a household that
        // already has one. once a poster can leave (match-confirmed), that stops being enough: see the phase notes.
        pgPolicy('household_member_joins_as_poster', {
            for: 'insert',
            to: kasaApi,
            withCheck: sql`${memberId} = ${currentMemberId} and ${cityId} = ${currentCityId} and ${isPoster}`,
        }),
    ],
);
