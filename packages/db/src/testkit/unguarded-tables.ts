import { z } from 'zod';
import type { Pool } from 'pg';

// tables that may live without row rules, each with its reason. a new table belongs here only if it holds nothing
// about a member.
const noRowRulesReasonMap: Record<string, string> = {
    city: 'the same list for everyone',
    feature_flags: 'nothing about members, and kasa_api has no access to it',
    r_feature_flags: 'nothing about members, and kasa_api has no access to it',
    ping: 'a throwaway that goes in step 6, and kasa_api has no access to it',
};

const noCityCheckReasonMap: Record<string, string> = {
    member: 'the city check itself reads the city from this row, and the rule already shows only your own',
};

// tables an extension owns (postgis's spatial_ref_sys) are the extension's business.
const tablesQuery = `
    select c.relname as name, c.relrowsecurity as guarded,
           coalesce(json_agg(json_build_object(
               'name', p.polname,
               'rule', concat_ws(' ', pg_get_expr(p.polqual, p.polrelid), pg_get_expr(p.polwithcheck, p.polrelid))
           ) order by p.polname) filter (where p.oid is not null), '[]') as rules
    from pg_class c left join pg_policy p on p.polrelid = c.oid
    where c.relnamespace = 'public'::regnamespace and c.relkind in ('r', 'p')
      and not exists (select 1 from pg_depend d where d.objid = c.oid and d.deptype = 'e')
    group by c.oid order by c.relname`;

const tableSchema = z.object({
    name: z.string(),
    guarded: z.boolean(),
    rules: z.array(z.object({ name: z.string(), rule: z.string() })),
});

type Table = z.infer<typeof tableSchema>;

const needsRowRules = ({ name }: Table): boolean => !(name in noRowRulesReasonMap);

const needsCityCheck = ({ name }: Table): boolean => !(name in noCityCheckReasonMap);

const checksCity = ({ rule }: { rule: string }): boolean => rule.includes('current_city_id()');

const describeProblems = (table: Table): string[] => {
    if (!table.guarded) return [`${table.name}: row rules are off`];
    if (!needsCityCheck(table)) return [];

    return table.rules
        .filter((rule) => !checksCity(rule))
        .map((rule) => `${table.name}: rule "${rule.name}" has no city check`);
};

// one line per hole. adr 0010's hardest part is keeping isolation true for tables later phases add: this finds the
// one that forgot.
export const findUnguardedTables = async (pool: Pool): Promise<string[]> => {
    const { rows } = await pool.query(tablesQuery);

    return z.array(tableSchema).parse(rows).filter(needsRowRules).flatMap(describeProblems);
};
