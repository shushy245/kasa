import { sql } from 'drizzle-orm';
import { Logger } from '@nestjs/common';
import type { Pool, PoolClient } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import type { NodePgDatabase } from 'drizzle-orm/node-postgres';

import type { MemberId } from '../identity/member-id.utils.js';

export type MemberTransaction = Parameters<Parameters<NodePgDatabase['transaction']>[0]>[0];

// the way to the database for a request. there is no way in without saying who is asking (adr 0009).
export type MemberDatabase = {
    // one transaction, as this member. `work` holds database calls only: a slow call to anything else would hold a
    // connection open, and an event published here could announce a write that is then undone.
    run: <Result>(request: {
        memberId: MemberId;
        work: (transaction: MemberTransaction) => Promise<Result>;
    }) => Promise<Result>;
};

export const MEMBER_DATABASE = Symbol('MemberDatabase');

const logger = new Logger('MemberDatabase');

const toError = (error: unknown): Error => (error instanceof Error ? error : new Error(String(error)));

// a connection lost between two queries tells nobody but this listener, and node ends the process over an error
// nobody listens to. the next query on it fails, so the request still hears about it.
const logLostConnection = (error: Error): void => {
    logger.error(`run: postgres connection lost during a transaction — ${error.message}`);
};

const runAs = async <Result>({
    client,
    memberId,
    work,
}: {
    client: PoolClient;
    memberId: MemberId;
    work: (transaction: MemberTransaction) => Promise<Result>;
}): Promise<Result> =>
    drizzle({ client }).transaction(async (transaction) => {
        // `set local` takes no bound parameters; set_config does. `true` ends the setting with the transaction.
        await transaction.execute(sql`select set_config('app.member_id', ${memberId}, true)`);

        return work(transaction);
    });

// takes the connection itself instead of handing drizzle the pool: drizzle gives a connection back as healthy even
// when its rollback failed, and the next member would get it with this member's transaction still open. here any
// failure closes the connection. the price is one new connection after a failure.
export const makeMemberDatabase = ({ pool }: { pool: Pool }): MemberDatabase => ({
    run: async ({ memberId, work }) => {
        const client = await pool.connect();
        client.on('error', logLostConnection);
        try {
            const result = await runAs({ client, memberId, work });
            client.release();

            return result;
        } catch (error) {
            logger.warn(`run: failed, closing its connection — memberId=${memberId}`);
            client.release(toError(error));
            throw error;
        } finally {
            client.off('error', logLostConnection);
        }
    },
});
