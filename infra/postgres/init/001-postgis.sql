-- the postgis image creates the extension in the default database too; this makes kasa's dependency on it explicit.
create extension if not exists postgis;
