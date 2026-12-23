import { sql } from 'drizzle-orm';
import { pgRole } from 'drizzle-orm/pg-core';

// the api's own user (adr 0009), made by migration 0004. every rule names it, so a new user starts with nothing.
export const kasaApi = pgRole('kasa_api').existing();

// who is asking, and their city: two sql functions written by hand in migration 0005. the `(select …)` around each
// makes postgres work it out once per query instead of once per row.
export const currentMemberId = sql`(select current_member_id())`;
export const currentCityId = sql`(select current_city_id())`;
