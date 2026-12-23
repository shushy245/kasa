import pg from 'pg';

import { toPoolConfig } from '../postgres-config.utils.js';
import { localMemberId, seedLocal } from './local-seed.js';

// the seed command's composition root: `nx run db:seed-local`. runs as the owner, because the api may not add members.
const pool = new pg.Pool(toPoolConfig(process.env));
try {
    await seedLocal({ pool });
    console.info(`db:seed-local: tel aviv and one member are in — memberId=${localMemberId}`);
} finally {
    await pool.end();
}
