import { z } from 'zod';
import { eq, sql } from 'drizzle-orm';
import type { SQL } from 'drizzle-orm';
import type { AnyPgColumn } from 'drizzle-orm/pg-core';
import { household, householdMember, member } from '@kasa/db';

import { seatOf } from './membership.utils.js';
import type { MemberId } from '../identity/member-id.utils.js';
import type { HouseholdMembership } from './membership.utils.js';
import type { MemberDatabase, MemberTransaction } from '../database/member-database.js';

export type StoredTimes = { createdAt: string; updatedAt: string };

const storedTimesSchema = z.array(z.object({ createdAt: z.iso.datetime(), updatedAt: z.iso.datetime() })).length(1);

// a time as text, with all six of postgres's decimals. a js date keeps three, so a lock token that passed through one
// would never match its row again.
const exactTime = (column: AnyPgColumn): SQL =>
    sql`to_char(${column} at time zone 'utc', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"')`;

const readCallersCity = async ({
    transaction,
    memberId,
}: {
    transaction: MemberTransaction;
    memberId: MemberId;
}): Promise<string | undefined> => {
    const [row] = await transaction.select({ cityId: member.cityId }).from(member).where(eq(member.id, memberId));

    return row === undefined ? undefined : row.cityId;
};

const readTimes = async ({ transaction, id }: { transaction: MemberTransaction; id: string }): Promise<StoredTimes> => {
    const rows = await transaction
        .select({ createdAt: exactTime(household.createdAt), updatedAt: exactTime(household.updatedAt) })
        .from(household)
        .where(eq(household.id, id));
    const [times] = storedTimesSchema.parse(rows);
    if (times === undefined) throw new Error(`readTimes: household not readable by its own poster — id=${id}`);

    return times;
};

// one household with its poster in it, in the poster's city: both rows or neither. undefined when no such member exists.
export const createHousehold = async ({
    database,
    memberId,
    id,
    membership,
}: {
    database: MemberDatabase;
    memberId: MemberId;
    id: string;
    membership: HouseholdMembership;
}): Promise<StoredTimes | undefined> =>
    database.run({
        memberId,
        work: async (transaction) => {
            const cityId = await readCallersCity({ transaction, memberId });
            if (cityId === undefined) return undefined;
            await transaction.insert(household).values({ id, cityId });
            await transaction.insert(householdMember).values({
                householdId: id,
                memberId,
                cityId,
                role: membership.role,
                seat: seatOf(membership),
                isPoster: true,
            });

            // read last, not `returning` on the insert: a member may read a household only once they're in it.
            return readTimes({ transaction, id });
        },
    });
