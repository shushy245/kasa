-- the walking skeleton's throwaway table (0.3b): creating a household replaced it. no `cascade`, which drizzle writes by
-- default: if anything still depended on this table, the migration should stop and say so.
DROP TABLE "ping";
