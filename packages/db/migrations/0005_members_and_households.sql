CREATE TYPE "public"."household_role" AS ENUM('stayer', 'leaver');--> statement-breakpoint
CREATE TABLE "city" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE "household" (
	"id" text PRIMARY KEY NOT NULL,
	"city_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL,
	CONSTRAINT "household_id_city" UNIQUE("id","city_id")
);
--> statement-breakpoint
ALTER TABLE "household" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "household_member" (
	"household_id" text NOT NULL,
	"member_id" text NOT NULL,
	"city_id" text NOT NULL,
	"role" "household_role" NOT NULL,
	"seat" smallint,
	"is_poster" boolean NOT NULL,
	"created_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL,
	CONSTRAINT "household_member_pk" PRIMARY KEY("household_id","member_id"),
	CONSTRAINT "household_member_seat_taken" UNIQUE("household_id","seat"),
	CONSTRAINT "household_member_seat_range" CHECK ("household_member"."seat" between 1 and 3),
	CONSTRAINT "household_member_seat_matches_role" CHECK (("household_member"."role" = 'stayer') = ("household_member"."seat" is not null))
);
--> statement-breakpoint
ALTER TABLE "household_member" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
CREATE TABLE "member" (
	"id" text PRIMARY KEY NOT NULL,
	"city_id" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "member" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "household" ADD CONSTRAINT "household_city_id_city_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."city"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "household_member" ADD CONSTRAINT "household_member_member_id_member_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."member"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "household_member" ADD CONSTRAINT "household_member_household_city_fk" FOREIGN KEY ("household_id","city_id") REFERENCES "public"."household"("id","city_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "member" ADD CONSTRAINT "member_city_id_city_id_fk" FOREIGN KEY ("city_id") REFERENCES "public"."city"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "household_member_one_poster" ON "household_member" USING btree ("household_id") WHERE "household_member"."is_poster";--> statement-breakpoint
CREATE UNIQUE INDEX "household_member_one_leaver" ON "household_member" USING btree ("household_id") WHERE "household_member"."role" = 'leaver';--> statement-breakpoint
CREATE INDEX "household_member_member_id" ON "household_member" USING btree ("member_id","household_id");--> statement-breakpoint
-- written by hand from here to the first policy: drizzle has no functions.
-- who is asking, as the api said at the start of this transaction (adr 0009). a connection that was never told gives
-- null, and one that was told in an earlier transaction gives an empty string: both become null, which matches no row.
create function current_member_id() returns text language sql stable set search_path = public
    return nullif(current_setting('app.member_id', true), '');
--> statement-breakpoint
-- that member's city, read from their own row, so it can't disagree with it (adr 0010).
create function current_city_id() returns text language sql stable set search_path = public
    return (select city_id from member where id = current_member_id());
--> statement-breakpoint
CREATE POLICY "household_read_by_its_members" ON "household" AS PERMISSIVE FOR SELECT TO "kasa_api" USING ("household"."city_id" = (select current_city_id()) and exists (
                select 1 from household_member
                where household_member.household_id = "household"."id" and household_member.member_id = (select current_member_id())
            ));--> statement-breakpoint
CREATE POLICY "household_created_in_own_city" ON "household" AS PERMISSIVE FOR INSERT TO "kasa_api" WITH CHECK ("household"."city_id" = (select current_city_id()));--> statement-breakpoint
CREATE POLICY "household_member_reads_self" ON "household_member" AS PERMISSIVE FOR SELECT TO "kasa_api" USING ("household_member"."member_id" = (select current_member_id()) and "household_member"."city_id" = (select current_city_id()));--> statement-breakpoint
CREATE POLICY "household_member_joins_as_poster" ON "household_member" AS PERMISSIVE FOR INSERT TO "kasa_api" WITH CHECK ("household_member"."member_id" = (select current_member_id()) and "household_member"."city_id" = (select current_city_id()) and "household_member"."is_poster");--> statement-breakpoint
CREATE POLICY "member_reads_self" ON "member" AS PERMISSIVE FOR SELECT TO "kasa_api" USING ("member"."id" = (select current_member_id()));--> statement-breakpoint
-- written by hand: a rule only narrows what a grant opened. the api reads these four and adds two kinds of row.
-- it changes and deletes nothing until a feature needs it.
grant select on city, member, household, household_member to kasa_api;
--> statement-breakpoint
grant insert on household, household_member to kasa_api;
