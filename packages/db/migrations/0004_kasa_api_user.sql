-- the api's own database user (adr 0009). postgres skips row rules for a table's owner and for a superuser, so the
-- api must be neither. it can't log in yet: the migrate command gives it its password (src/api-user.ts), because a
-- password never belongs in a migration file.
-- users belong to the whole server, not to one database, so another database's migration may have made it already, or
-- be making it right now. both count as done.
do $$
begin
    create role kasa_api nologin nosuperuser nobypassrls nocreatedb nocreaterole noreplication;
exception
    when duplicate_object or unique_violation then
        raise notice 'kasa_api already exists';
end
$$;
