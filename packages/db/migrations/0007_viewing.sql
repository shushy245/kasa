CREATE TABLE "viewing" (
	"id" text PRIMARY KEY NOT NULL,
	"household_id" text NOT NULL,
	"finder_id" text NOT NULL,
	"city_id" text NOT NULL,
	"confirmed_happened_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT clock_timestamp() NOT NULL,
	CONSTRAINT "viewing_id_city" UNIQUE("id","city_id")
);
--> statement-breakpoint
ALTER TABLE "viewing" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "viewing" ADD CONSTRAINT "viewing_finder_id_member_id_fk" FOREIGN KEY ("finder_id") REFERENCES "public"."member"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "viewing" ADD CONSTRAINT "viewing_household_city_fk" FOREIGN KEY ("household_id","city_id") REFERENCES "public"."household"("id","city_id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "viewing_household_id" ON "viewing" USING btree ("household_id");--> statement-breakpoint
CREATE INDEX "viewing_finder_id" ON "viewing" USING btree ("finder_id");--> statement-breakpoint
CREATE POLICY "viewing_read_by_its_two_sides" ON "viewing" AS PERMISSIVE FOR SELECT TO "kasa_api" USING ("viewing"."city_id" = (select current_city_id()) and ("viewing"."finder_id" = (select current_member_id()) or exists (
                select 1 from "household_member"
                where "household_member"."household_id" = "viewing"."household_id" and "household_member"."member_id" = (select current_member_id())
            )));--> statement-breakpoint
-- written by hand: read only. nothing books or confirms a viewing until phase 3.2.
grant select on viewing to kasa_api;
