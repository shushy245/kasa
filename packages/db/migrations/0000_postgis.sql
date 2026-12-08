-- kasa stores where people live and look as postgis geometry (bible §20), so the extension comes first.
-- the image also creates it in the default database; this makes the dependency part of the history.
create extension if not exists postgis;
