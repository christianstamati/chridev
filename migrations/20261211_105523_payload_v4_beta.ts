import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_payload_upload_sessions_status" AS ENUM('pending', 'active', 'completed', 'failed', 'cancelled');
  CREATE TYPE "public"."enum_payload_upload_sessions_operation" AS ENUM('create', 'update');
  CREATE TYPE "public"."enum_payload_upload_sessions_cancel_reason" AS ENUM('user', 'expired');
  CREATE TYPE "public"."enum_payload_llm_instructions_entity_type" AS ENUM('collection', 'global');
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "media_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "users_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_upload_sessions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum_payload_upload_sessions_status" NOT NULL,
  	"owner_collection" varchar NOT NULL,
  	"owner_i_d" varchar NOT NULL,
  	"collection_slug" varchar NOT NULL,
  	"operation" "enum_payload_upload_sessions_operation" NOT NULL,
  	"target_i_d" varchar,
  	"reserved_filename" varchar,
  	"reservation_key" varchar NOT NULL,
  	"file" jsonb NOT NULL,
  	"storage" jsonb NOT NULL,
  	"transfer" jsonb NOT NULL,
  	"error" jsonb,
  	"intent" jsonb,
  	"cancel_reason" "enum_payload_upload_sessions_cancel_reason",
  	"document_i_d" varchar,
  	"expires_at" timestamp(3) with time zone NOT NULL,
  	"last_activity_at" timestamp(3) with time zone NOT NULL,
  	"finalizing_until" timestamp(3) with time zone,
  	"file_references_valid_until" timestamp(3) with time zone,
  	"storage_completed_at" timestamp(3) with time zone,
  	"completed_at" timestamp(3) with time zone,
  	"cancelled_at" timestamp(3) with time zone,
  	"cleanup_completed_at" timestamp(3) with time zone,
  	"staging_cleanup_due_at" timestamp(3) with time zone,
  	"staging_cleanup_attempts" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_llm_instructions" (
  	"id" varchar PRIMARY KEY NOT NULL,
  	"entity_slug" varchar NOT NULL,
  	"entity_type" "enum_payload_llm_instructions_entity_type" NOT NULL,
  	"additional_instructions" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_llm_instructions_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" varchar NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "profile_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "_profile_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "resume_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "_resume_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "contact_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "_contact_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  DROP INDEX "projects_team_locales_locale_parent_id_unique";
  DROP INDEX "projects_media_locales_locale_parent_id_unique";
  DROP INDEX "projects_locales_locale_parent_id_unique";
  DROP INDEX "_projects_v_version_team_locales_locale_parent_id_unique";
  DROP INDEX "_projects_v_version_media_locales_locale_parent_id_unique";
  DROP INDEX "_projects_v_locales_locale_parent_id_unique";
  DROP INDEX "media_locales_locale_parent_id_unique";
  DROP INDEX "profile_locales_locale_parent_id_unique";
  DROP INDEX "_profile_v_locales_locale_parent_id_unique";
  DROP INDEX "resume_skills_locales_locale_parent_id_unique";
  DROP INDEX "resume_stack_locales_locale_parent_id_unique";
  DROP INDEX "resume_experience_locales_locale_parent_id_unique";
  DROP INDEX "resume_education_locales_locale_parent_id_unique";
  DROP INDEX "resume_languages_locales_locale_parent_id_unique";
  DROP INDEX "_resume_v_version_skills_locales_locale_parent_id_unique";
  DROP INDEX "_resume_v_version_stack_locales_locale_parent_id_unique";
  DROP INDEX "_resume_v_version_experience_locales_locale_parent_id_unique";
  DROP INDEX "_resume_v_version_education_locales_locale_parent_id_unique";
  DROP INDEX "_resume_v_version_languages_locales_locale_parent_id_unique";
  DROP INDEX "contact_locales_locale_parent_id_unique";
  DROP INDEX "_contact_v_locales_locale_parent_id_unique";
  ALTER TABLE "media" ADD COLUMN "_stored" boolean;
  ALTER TABLE "media" ADD COLUMN "_transforms" jsonb;
  ALTER TABLE "media" ADD COLUMN "original_filename" varchar;
  ALTER TABLE "media" ADD COLUMN "original_url" varchar;
  ALTER TABLE "media" ADD COLUMN "original_mime_type" varchar;
  ALTER TABLE "media" ADD COLUMN "original_filesize" numeric;
  ALTER TABLE "media" ADD COLUMN "original_width" numeric;
  ALTER TABLE "media" ADD COLUMN "original_height" numeric;
  ALTER TABLE "media" ADD COLUMN "original_prefix" varchar;
  ALTER TABLE "media" ADD COLUMN "original__objectkey" varchar;
  ALTER TABLE "media" ADD COLUMN "original__stored" boolean;
  ALTER TABLE "users_sessions" ADD COLUMN "refresh_count" numeric;
  ALTER TABLE "users_sessions" ADD COLUMN "refreshed_at" timestamp(3) with time zone;
  ALTER TABLE "users_sessions" ADD COLUMN "label" varchar;
  ALTER TABLE "users_sessions" ADD COLUMN "type" varchar;
  ALTER TABLE "users_sessions" ADD COLUMN "metadata" jsonb;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_rels" ADD CONSTRAINT "media_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_llm_instructions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_llm_instructions_rels" ADD CONSTRAINT "payload_llm_instructions_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile_rels" ADD CONSTRAINT "profile_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."profile"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "profile_rels" ADD CONSTRAINT "profile_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_profile_v_rels" ADD CONSTRAINT "_profile_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_profile_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_profile_v_rels" ADD CONSTRAINT "_profile_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_rels" ADD CONSTRAINT "resume_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."resume"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "resume_rels" ADD CONSTRAINT "resume_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resume_v_rels" ADD CONSTRAINT "_resume_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_resume_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_resume_v_rels" ADD CONSTRAINT "_resume_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_rels" ADD CONSTRAINT "contact_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "contact_rels" ADD CONSTRAINT "contact_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_v_rels" ADD CONSTRAINT "_contact_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_contact_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_contact_v_rels" ADD CONSTRAINT "_contact_v_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_users_id_idx" ON "projects_rels" USING btree ("users_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_users_id_idx" ON "_projects_v_rels" USING btree ("users_id");
  CREATE INDEX "media_rels_order_idx" ON "media_rels" USING btree ("order");
  CREATE INDEX "media_rels_parent_idx" ON "media_rels" USING btree ("parent_id");
  CREATE INDEX "media_rels_path_idx" ON "media_rels" USING btree ("path");
  CREATE INDEX "media_rels_users_id_idx" ON "media_rels" USING btree ("users_id");
  CREATE INDEX "users_rels_order_idx" ON "users_rels" USING btree ("order");
  CREATE INDEX "users_rels_parent_idx" ON "users_rels" USING btree ("parent_id");
  CREATE INDEX "users_rels_path_idx" ON "users_rels" USING btree ("path");
  CREATE INDEX "users_rels_users_id_idx" ON "users_rels" USING btree ("users_id");
  CREATE INDEX "payload_upload_sessions_status_idx" ON "payload_upload_sessions" USING btree ("status");
  CREATE INDEX "payload_upload_sessions_owner_collection_idx" ON "payload_upload_sessions" USING btree ("owner_collection");
  CREATE INDEX "payload_upload_sessions_owner_i_d_idx" ON "payload_upload_sessions" USING btree ("owner_i_d");
  CREATE INDEX "payload_upload_sessions_reserved_filename_idx" ON "payload_upload_sessions" USING btree ("reserved_filename");
  CREATE UNIQUE INDEX "payload_upload_sessions_reservation_key_idx" ON "payload_upload_sessions" USING btree ("reservation_key");
  CREATE INDEX "payload_upload_sessions_expires_at_idx" ON "payload_upload_sessions" USING btree ("expires_at");
  CREATE INDEX "payload_upload_sessions_cleanup_completed_at_idx" ON "payload_upload_sessions" USING btree ("cleanup_completed_at");
  CREATE INDEX "payload_upload_sessions_staging_cleanup_due_at_idx" ON "payload_upload_sessions" USING btree ("staging_cleanup_due_at");
  CREATE INDEX "payload_upload_sessions_updated_at_idx" ON "payload_upload_sessions" USING btree ("updated_at");
  CREATE INDEX "payload_upload_sessions_created_at_idx" ON "payload_upload_sessions" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_entity_slug_idx" ON "payload_llm_instructions" USING btree ("entity_slug");
  CREATE INDEX "payload_llm_instructions_updated_at_idx" ON "payload_llm_instructions" USING btree ("updated_at");
  CREATE INDEX "payload_llm_instructions_created_at_idx" ON "payload_llm_instructions" USING btree ("created_at");
  CREATE INDEX "payload_llm_instructions_rels_order_idx" ON "payload_llm_instructions_rels" USING btree ("order");
  CREATE INDEX "payload_llm_instructions_rels_parent_idx" ON "payload_llm_instructions_rels" USING btree ("parent_id");
  CREATE INDEX "payload_llm_instructions_rels_path_idx" ON "payload_llm_instructions_rels" USING btree ("path");
  CREATE INDEX "payload_llm_instructions_rels_users_id_idx" ON "payload_llm_instructions_rels" USING btree ("users_id");
  CREATE INDEX "profile_rels_order_idx" ON "profile_rels" USING btree ("order");
  CREATE INDEX "profile_rels_parent_idx" ON "profile_rels" USING btree ("parent_id");
  CREATE INDEX "profile_rels_path_idx" ON "profile_rels" USING btree ("path");
  CREATE INDEX "profile_rels_users_id_idx" ON "profile_rels" USING btree ("users_id");
  CREATE INDEX "_profile_v_rels_order_idx" ON "_profile_v_rels" USING btree ("order");
  CREATE INDEX "_profile_v_rels_parent_idx" ON "_profile_v_rels" USING btree ("parent_id");
  CREATE INDEX "_profile_v_rels_path_idx" ON "_profile_v_rels" USING btree ("path");
  CREATE INDEX "_profile_v_rels_users_id_idx" ON "_profile_v_rels" USING btree ("users_id");
  CREATE INDEX "resume_rels_order_idx" ON "resume_rels" USING btree ("order");
  CREATE INDEX "resume_rels_parent_idx" ON "resume_rels" USING btree ("parent_id");
  CREATE INDEX "resume_rels_path_idx" ON "resume_rels" USING btree ("path");
  CREATE INDEX "resume_rels_users_id_idx" ON "resume_rels" USING btree ("users_id");
  CREATE INDEX "_resume_v_rels_order_idx" ON "_resume_v_rels" USING btree ("order");
  CREATE INDEX "_resume_v_rels_parent_idx" ON "_resume_v_rels" USING btree ("parent_id");
  CREATE INDEX "_resume_v_rels_path_idx" ON "_resume_v_rels" USING btree ("path");
  CREATE INDEX "_resume_v_rels_users_id_idx" ON "_resume_v_rels" USING btree ("users_id");
  CREATE INDEX "contact_rels_order_idx" ON "contact_rels" USING btree ("order");
  CREATE INDEX "contact_rels_parent_idx" ON "contact_rels" USING btree ("parent_id");
  CREATE INDEX "contact_rels_path_idx" ON "contact_rels" USING btree ("path");
  CREATE INDEX "contact_rels_users_id_idx" ON "contact_rels" USING btree ("users_id");
  CREATE INDEX "_contact_v_rels_order_idx" ON "_contact_v_rels" USING btree ("order");
  CREATE INDEX "_contact_v_rels_parent_idx" ON "_contact_v_rels" USING btree ("parent_id");
  CREATE INDEX "_contact_v_rels_path_idx" ON "_contact_v_rels" USING btree ("path");
  CREATE INDEX "_contact_v_rels_users_id_idx" ON "_contact_v_rels" USING btree ("users_id");
  CREATE UNIQUE INDEX "projects_team_locales_parent_id_locale_unique" ON "projects_team_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "projects_media_locales_parent_id_locale_unique" ON "projects_media_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "projects_locales_parent_id_locale_unique" ON "projects_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_projects_v_version_team_locales_parent_id_locale_unique" ON "_projects_v_version_team_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_projects_v_version_media_locales_parent_id_locale_unique" ON "_projects_v_version_media_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_projects_v_locales_parent_id_locale_unique" ON "_projects_v_locales" USING btree ("_parent_id","_locale");
  CREATE INDEX "media_original_original_filename_idx" ON "media" USING btree ("original_filename");
  CREATE UNIQUE INDEX "media_locales_parent_id_locale_unique" ON "media_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "profile_locales_parent_id_locale_unique" ON "profile_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_profile_v_locales_parent_id_locale_unique" ON "_profile_v_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "resume_skills_locales_parent_id_locale_unique" ON "resume_skills_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "resume_stack_locales_parent_id_locale_unique" ON "resume_stack_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "resume_experience_locales_parent_id_locale_unique" ON "resume_experience_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "resume_education_locales_parent_id_locale_unique" ON "resume_education_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "resume_languages_locales_parent_id_locale_unique" ON "resume_languages_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_resume_v_version_skills_locales_parent_id_locale_unique" ON "_resume_v_version_skills_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_resume_v_version_stack_locales_parent_id_locale_unique" ON "_resume_v_version_stack_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_resume_v_version_experience_locales_parent_id_locale_unique" ON "_resume_v_version_experience_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_resume_v_version_education_locales_parent_id_locale_unique" ON "_resume_v_version_education_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_resume_v_version_languages_locales_parent_id_locale_unique" ON "_resume_v_version_languages_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "contact_locales_parent_id_locale_unique" ON "contact_locales" USING btree ("_parent_id","_locale");
  CREATE UNIQUE INDEX "_contact_v_locales_parent_id_locale_unique" ON "_contact_v_locales" USING btree ("_parent_id","_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_projects_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "media_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "users_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_upload_sessions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_llm_instructions" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "payload_llm_instructions_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "profile_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_profile_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "resume_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_resume_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "contact_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_contact_v_rels" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "media_rels" CASCADE;
  DROP TABLE "users_rels" CASCADE;
  DROP TABLE "payload_upload_sessions" CASCADE;
  DROP TABLE "payload_llm_instructions" CASCADE;
  DROP TABLE "payload_llm_instructions_rels" CASCADE;
  DROP TABLE "profile_rels" CASCADE;
  DROP TABLE "_profile_v_rels" CASCADE;
  DROP TABLE "resume_rels" CASCADE;
  DROP TABLE "_resume_v_rels" CASCADE;
  DROP TABLE "contact_rels" CASCADE;
  DROP TABLE "_contact_v_rels" CASCADE;
  DROP INDEX "projects_team_locales_parent_id_locale_unique";
  DROP INDEX "projects_media_locales_parent_id_locale_unique";
  DROP INDEX "projects_locales_parent_id_locale_unique";
  DROP INDEX "_projects_v_version_team_locales_parent_id_locale_unique";
  DROP INDEX "_projects_v_version_media_locales_parent_id_locale_unique";
  DROP INDEX "_projects_v_locales_parent_id_locale_unique";
  DROP INDEX "media_original_original_filename_idx";
  DROP INDEX "media_locales_parent_id_locale_unique";
  DROP INDEX "profile_locales_parent_id_locale_unique";
  DROP INDEX "_profile_v_locales_parent_id_locale_unique";
  DROP INDEX "resume_skills_locales_parent_id_locale_unique";
  DROP INDEX "resume_stack_locales_parent_id_locale_unique";
  DROP INDEX "resume_experience_locales_parent_id_locale_unique";
  DROP INDEX "resume_education_locales_parent_id_locale_unique";
  DROP INDEX "resume_languages_locales_parent_id_locale_unique";
  DROP INDEX "_resume_v_version_skills_locales_parent_id_locale_unique";
  DROP INDEX "_resume_v_version_stack_locales_parent_id_locale_unique";
  DROP INDEX "_resume_v_version_experience_locales_parent_id_locale_unique";
  DROP INDEX "_resume_v_version_education_locales_parent_id_locale_unique";
  DROP INDEX "_resume_v_version_languages_locales_parent_id_locale_unique";
  DROP INDEX "contact_locales_parent_id_locale_unique";
  DROP INDEX "_contact_v_locales_parent_id_locale_unique";
  CREATE UNIQUE INDEX "projects_team_locales_locale_parent_id_unique" ON "projects_team_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_media_locales_locale_parent_id_unique" ON "projects_media_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_locales_locale_parent_id_unique" ON "projects_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_version_team_locales_locale_parent_id_unique" ON "_projects_v_version_team_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_version_media_locales_locale_parent_id_unique" ON "_projects_v_version_media_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_projects_v_locales_locale_parent_id_unique" ON "_projects_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "profile_locales_locale_parent_id_unique" ON "profile_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_profile_v_locales_locale_parent_id_unique" ON "_profile_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "resume_skills_locales_locale_parent_id_unique" ON "resume_skills_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "resume_stack_locales_locale_parent_id_unique" ON "resume_stack_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "resume_experience_locales_locale_parent_id_unique" ON "resume_experience_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "resume_education_locales_locale_parent_id_unique" ON "resume_education_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "resume_languages_locales_locale_parent_id_unique" ON "resume_languages_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_resume_v_version_skills_locales_locale_parent_id_unique" ON "_resume_v_version_skills_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_resume_v_version_stack_locales_locale_parent_id_unique" ON "_resume_v_version_stack_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_resume_v_version_experience_locales_locale_parent_id_unique" ON "_resume_v_version_experience_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_resume_v_version_education_locales_locale_parent_id_unique" ON "_resume_v_version_education_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_resume_v_version_languages_locales_locale_parent_id_unique" ON "_resume_v_version_languages_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "contact_locales_locale_parent_id_unique" ON "contact_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "_contact_v_locales_locale_parent_id_unique" ON "_contact_v_locales" USING btree ("_locale","_parent_id");
  ALTER TABLE "media" DROP COLUMN "_stored";
  ALTER TABLE "media" DROP COLUMN "_transforms";
  ALTER TABLE "media" DROP COLUMN "original_filename";
  ALTER TABLE "media" DROP COLUMN "original_url";
  ALTER TABLE "media" DROP COLUMN "original_mime_type";
  ALTER TABLE "media" DROP COLUMN "original_filesize";
  ALTER TABLE "media" DROP COLUMN "original_width";
  ALTER TABLE "media" DROP COLUMN "original_height";
  ALTER TABLE "media" DROP COLUMN "original_prefix";
  ALTER TABLE "media" DROP COLUMN "original__objectkey";
  ALTER TABLE "media" DROP COLUMN "original__stored";
  ALTER TABLE "users_sessions" DROP COLUMN "refresh_count";
  ALTER TABLE "users_sessions" DROP COLUMN "refreshed_at";
  ALTER TABLE "users_sessions" DROP COLUMN "label";
  ALTER TABLE "users_sessions" DROP COLUMN "type";
  ALTER TABLE "users_sessions" DROP COLUMN "metadata";
  DROP TYPE "public"."enum_payload_upload_sessions_status";
  DROP TYPE "public"."enum_payload_upload_sessions_operation";
  DROP TYPE "public"."enum_payload_upload_sessions_cancel_reason";
  DROP TYPE "public"."enum_payload_llm_instructions_entity_type";`)
}
