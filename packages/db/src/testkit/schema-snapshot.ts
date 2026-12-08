import type { Pool } from 'pg';

// everything a migration can create in the public schema, as sorted text, so two databases compare with one equality.
// extension-owned objects (postgis's functions and tables) are left out: the extension version owns them, not us.
const snapshotQueries = {
    extensions: `select extname from pg_extension order by 1`,
    columns: `select table_name || '.' || column_name || ' ' || data_type || ' null=' || is_nullable || ' default=' || coalesce(column_default, '')
              from information_schema.columns c
              where table_schema = 'public'
                and not exists (select 1 from pg_depend d join pg_class k on k.oid = d.objid
                                where k.relname = c.table_name and d.deptype = 'e')
              order by 1`,
    constraints: `select conrelid::regclass || ' ' || conname || ' ' || pg_get_constraintdef(oid)
                  from pg_constraint where connamespace = 'public'::regnamespace
                    and not exists (select 1 from pg_depend d where d.objid = conrelid and d.deptype = 'e')
                  order by 1`,
    indexes: `select indexdef from pg_indexes i where schemaname = 'public'
                and not exists (select 1 from pg_depend d join pg_class k on k.oid = d.objid
                                where k.relname = i.tablename and d.deptype = 'e')
              order by 1`,
    triggers: `select pg_get_triggerdef(oid) from pg_trigger where not tgisinternal order by 1`,
    functions: `select pg_get_functiondef(p.oid) from pg_proc p
                where p.pronamespace = 'public'::regnamespace
                  and not exists (select 1 from pg_depend d where d.objid = p.oid and d.deptype = 'e')
                order by 1`,
};

export type SchemaSnapshot = Record<keyof typeof snapshotQueries, string[]>;

// each query returns one text column; wrapping names it `v` so every row reads the same way.
const readColumn = async ({ pool, query }: { pool: Pool; query: string }): Promise<string[]> => {
    const result = await pool.query<{ v: string }>(`select v::text from (${query}) as q(v) order by 1`);

    return result.rows.map((row) => row.v);
};

export const takeSchemaSnapshot = async (pool: Pool): Promise<SchemaSnapshot> => ({
    extensions: await readColumn({ pool, query: snapshotQueries.extensions }),
    columns: await readColumn({ pool, query: snapshotQueries.columns }),
    constraints: await readColumn({ pool, query: snapshotQueries.constraints }),
    indexes: await readColumn({ pool, query: snapshotQueries.indexes }),
    triggers: await readColumn({ pool, query: snapshotQueries.triggers }),
    functions: await readColumn({ pool, query: snapshotQueries.functions }),
});
