-- every new version lands in the read table. if the read table already holds a newer one (the clock stepped back),
-- the whole save fails: a version kept in the history but missing from the read table would report a flip that reads
-- never see.
create or replace function feature_flags_to_read_table() returns trigger as $$
begin
    insert into r_feature_flags (id, key, name, description, default_value, deleted, updated_by, updated_at)
    values (new.id, new.key, new.name, new.description, new.default_value, new.deleted, new.updated_by, new.updated_at)
    on conflict (id) do update set
        key = excluded.key, name = excluded.name, description = excluded.description,
        default_value = excluded.default_value, deleted = excluded.deleted,
        updated_by = excluded.updated_by, updated_at = excluded.updated_at
    where r_feature_flags.updated_at <= excluded.updated_at;
    if not found then
        raise exception 'feature_flags_to_read_table: the read table holds a newer version - id=%, new updated_at=%',
            new.id, new.updated_at;
    end if;
    return new;
end;
$$ language plpgsql;
--> statement-breakpoint

create trigger feature_flags_to_read_table
    after insert on feature_flags
    for each row execute function feature_flags_to_read_table();
