import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'
import { migrateSQLRowIDs } from '@payloadcms/db-vercel-postgres/migration-utils'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await migrateSQLRowIDs({ db, plan: {
    "createStatements": [
      "CREATE TABLE \"__payload_rows_1\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_3\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"still_id\" integer NOT NULL,\n\t\"video_id\" integer,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_5\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"created_at\" timestamp(3) with time zone,\n\t\"expires_at\" timestamp(3) with time zone NOT NULL,\n\t\"_uuid\" varchar NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_7\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_9\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_11\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"name\" varchar NOT NULL,\n\t\"href\" varchar,\n\t\"icon\" \"enum_resume_stack_items_icon\",\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_13\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"company\" varchar NOT NULL,\n\t\"start\" varchar NOT NULL,\n\t\"end\" varchar,\n\t\"href\" varchar,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_15\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"school\" varchar NOT NULL,\n\t\"period\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_17\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_19\" (\n\t\"_order\" integer NOT NULL,\n\t\"_parent_id\" integer NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"label\" varchar NOT NULL,\n\t\"href\" varchar NOT NULL,\n\t\"_uuid\" varchar\n);\n",
      "CREATE TABLE \"__payload_rows_21\" (\n\t\"role\" varchar NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_23\" (\n\t\"caption_title\" varchar,\n\t\"caption_text\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_25\" (\n\t\"title\" varchar NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_27\" (\n\t\"group\" varchar NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_29\" (\n\t\"role\" varchar NOT NULL,\n\t\"summary\" varchar NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_31\" (\n\t\"title\" varchar NOT NULL,\n\t\"detail\" varchar,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "CREATE TABLE \"__payload_rows_33\" (\n\t\"name\" varchar NOT NULL,\n\t\"level\" varchar NOT NULL,\n\t\"id\" serial PRIMARY KEY NOT NULL,\n\t\"_locale\" \"_locales\" NOT NULL,\n\t\"_parent_id\" integer NOT NULL\n);\n",
      "ALTER TABLE \"__payload_rows_1\" ADD CONSTRAINT \"projects_team_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"projects\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_3\" ADD CONSTRAINT \"projects_media_still_id_media_id_fk\" FOREIGN KEY (\"still_id\") REFERENCES \"public\".\"media\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_3\" ADD CONSTRAINT \"projects_media_video_id_media_id_fk\" FOREIGN KEY (\"video_id\") REFERENCES \"public\".\"media\"(\"id\") ON DELETE set null ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_3\" ADD CONSTRAINT \"projects_media_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"projects\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_5\" ADD CONSTRAINT \"users_sessions_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"users\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_7\" ADD CONSTRAINT \"resume_skills_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"resume\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_9\" ADD CONSTRAINT \"resume_stack_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"resume\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_11\" ADD CONSTRAINT \"resume_stack_items_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_9\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_13\" ADD CONSTRAINT \"resume_experience_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"resume\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_15\" ADD CONSTRAINT \"resume_education_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"resume\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_17\" ADD CONSTRAINT \"resume_languages_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"resume\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_19\" ADD CONSTRAINT \"contact_socials_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"contact\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_21\" ADD CONSTRAINT \"projects_team_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_1\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_23\" ADD CONSTRAINT \"projects_media_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_3\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_25\" ADD CONSTRAINT \"resume_skills_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_7\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_27\" ADD CONSTRAINT \"resume_stack_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_9\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_29\" ADD CONSTRAINT \"resume_experience_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_13\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_31\" ADD CONSTRAINT \"resume_education_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_15\"(\"id\") ON DELETE cascade ON UPDATE no action;",
      "ALTER TABLE \"__payload_rows_33\" ADD CONSTRAINT \"resume_languages_locales_parent_id_fk\" FOREIGN KEY (\"_parent_id\") REFERENCES \"public\".\"__payload_rows_17\"(\"id\") ON DELETE cascade ON UPDATE no action;"
    ],
    "dialect": "postgresql",
    "idType": "number",
    "indexStatements": [
      "CREATE INDEX \"projects_team_order_idx\" ON \"projects_team\" USING btree (\"_order\");",
      "CREATE INDEX \"projects_team_parent_id_idx\" ON \"projects_team\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"projects_team_parent_uuid_idx\" ON \"projects_team\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"projects_team_locales_locale_parent_id_unique\" ON \"projects_team_locales\" USING btree (\"_locale\",\"_parent_id\");",
      "CREATE INDEX \"projects_media_order_idx\" ON \"projects_media\" USING btree (\"_order\");",
      "CREATE INDEX \"projects_media_parent_id_idx\" ON \"projects_media\" USING btree (\"_parent_id\");",
      "CREATE INDEX \"projects_media_still_idx\" ON \"projects_media\" USING btree (\"still_id\");",
      "CREATE INDEX \"projects_media_video_idx\" ON \"projects_media\" USING btree (\"video_id\");",
      "CREATE UNIQUE INDEX \"projects_media_parent_uuid_idx\" ON \"projects_media\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"projects_media_locales_locale_parent_id_unique\" ON \"projects_media_locales\" USING btree (\"_locale\",\"_parent_id\");",
      "CREATE INDEX \"users_sessions_order_idx\" ON \"users_sessions\" USING btree (\"_order\");",
      "CREATE INDEX \"users_sessions_parent_id_idx\" ON \"users_sessions\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"users_sessions_parent_uuid_idx\" ON \"users_sessions\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"resume_skills_order_idx\" ON \"resume_skills\" USING btree (\"_order\");",
      "CREATE INDEX \"resume_skills_parent_id_idx\" ON \"resume_skills\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"resume_skills_parent_uuid_idx\" ON \"resume_skills\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"resume_skills_locales_locale_parent_id_unique\" ON \"resume_skills_locales\" USING btree (\"_locale\",\"_parent_id\");",
      "CREATE INDEX \"resume_stack_items_order_idx\" ON \"resume_stack_items\" USING btree (\"_order\");",
      "CREATE INDEX \"resume_stack_items_parent_id_idx\" ON \"resume_stack_items\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"resume_stack_items_parent_uuid_idx\" ON \"resume_stack_items\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE INDEX \"resume_stack_order_idx\" ON \"resume_stack\" USING btree (\"_order\");",
      "CREATE INDEX \"resume_stack_parent_id_idx\" ON \"resume_stack\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"resume_stack_parent_uuid_idx\" ON \"resume_stack\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"resume_stack_locales_locale_parent_id_unique\" ON \"resume_stack_locales\" USING btree (\"_locale\",\"_parent_id\");",
      "CREATE INDEX \"resume_experience_order_idx\" ON \"resume_experience\" USING btree (\"_order\");",
      "CREATE INDEX \"resume_experience_parent_id_idx\" ON \"resume_experience\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"resume_experience_parent_uuid_idx\" ON \"resume_experience\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"resume_experience_locales_locale_parent_id_unique\" ON \"resume_experience_locales\" USING btree (\"_locale\",\"_parent_id\");",
      "CREATE INDEX \"resume_education_order_idx\" ON \"resume_education\" USING btree (\"_order\");",
      "CREATE INDEX \"resume_education_parent_id_idx\" ON \"resume_education\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"resume_education_parent_uuid_idx\" ON \"resume_education\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"resume_education_locales_locale_parent_id_unique\" ON \"resume_education_locales\" USING btree (\"_locale\",\"_parent_id\");",
      "CREATE INDEX \"resume_languages_order_idx\" ON \"resume_languages\" USING btree (\"_order\");",
      "CREATE INDEX \"resume_languages_parent_id_idx\" ON \"resume_languages\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"resume_languages_parent_uuid_idx\" ON \"resume_languages\" USING btree (\"_parent_id\",\"_uuid\");",
      "CREATE UNIQUE INDEX \"resume_languages_locales_locale_parent_id_unique\" ON \"resume_languages_locales\" USING btree (\"_locale\",\"_parent_id\");",
      "CREATE INDEX \"contact_socials_order_idx\" ON \"contact_socials\" USING btree (\"_order\");",
      "CREATE INDEX \"contact_socials_parent_id_idx\" ON \"contact_socials\" USING btree (\"_parent_id\");",
      "CREATE UNIQUE INDEX \"contact_socials_parent_uuid_idx\" ON \"contact_socials\" USING btree (\"_parent_id\",\"_uuid\");"
    ],
    "tables": [
      {
        "name": "projects_team",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.projects_team",
        "knownIndexes": [
          "projects_team_order_idx",
          "projects_team_parent_id_idx"
        ],
        "mapping": "__payload_row_map_0",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_1"
      },
      {
        "name": "projects_media",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "still_id",
          "video_id",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.projects_media",
        "knownIndexes": [
          "projects_media_order_idx",
          "projects_media_parent_id_idx",
          "projects_media_still_idx",
          "projects_media_video_idx"
        ],
        "mapping": "__payload_row_map_2",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_3"
      },
      {
        "name": "users_sessions",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "created_at",
          "expires_at",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.users_sessions",
        "knownIndexes": [
          "users_sessions_order_idx",
          "users_sessions_parent_id_idx"
        ],
        "mapping": "__payload_row_map_4",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_5"
      },
      {
        "name": "resume_skills",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.resume_skills",
        "knownIndexes": [
          "resume_skills_order_idx",
          "resume_skills_parent_id_idx"
        ],
        "mapping": "__payload_row_map_6",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_7"
      },
      {
        "name": "resume_stack",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.resume_stack",
        "knownIndexes": [
          "resume_stack_order_idx",
          "resume_stack_parent_id_idx"
        ],
        "mapping": "__payload_row_map_8",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_9"
      },
      {
        "name": "resume_stack_items",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "name",
          "href",
          "icon",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.resume_stack"
          }
        ],
        "key": "public.resume_stack_items",
        "knownIndexes": [
          "resume_stack_items_order_idx",
          "resume_stack_items_parent_id_idx"
        ],
        "mapping": "__payload_row_map_10",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_11"
      },
      {
        "name": "resume_experience",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "company",
          "start",
          "end",
          "href",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.resume_experience",
        "knownIndexes": [
          "resume_experience_order_idx",
          "resume_experience_parent_id_idx"
        ],
        "mapping": "__payload_row_map_12",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_13"
      },
      {
        "name": "resume_education",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "school",
          "period",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.resume_education",
        "knownIndexes": [
          "resume_education_order_idx",
          "resume_education_parent_id_idx"
        ],
        "mapping": "__payload_row_map_14",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_15"
      },
      {
        "name": "resume_languages",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.resume_languages",
        "knownIndexes": [
          "resume_languages_order_idx",
          "resume_languages_parent_id_idx"
        ],
        "mapping": "__payload_row_map_16",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_17"
      },
      {
        "name": "contact_socials",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "label",
          "href",
          "_uuid"
        ],
        "conversion": {
          "newType": "serial",
          "oldType": "varchar"
        },
        "foreignKeys": [],
        "key": "public.contact_socials",
        "knownIndexes": [
          "contact_socials_order_idx",
          "contact_socials_parent_id_idx"
        ],
        "mapping": "__payload_row_map_18",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_19"
      },
      {
        "name": "projects_team_locales",
        "columns": [
          "role",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.projects_team"
          }
        ],
        "key": "public.projects_team_locales",
        "knownIndexes": [
          "projects_team_locales_locale_parent_id_unique"
        ],
        "mapping": "__payload_row_map_20",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_21"
      },
      {
        "name": "projects_media_locales",
        "columns": [
          "caption_title",
          "caption_text",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.projects_media"
          }
        ],
        "key": "public.projects_media_locales",
        "knownIndexes": [
          "projects_media_locales_locale_parent_id_unique"
        ],
        "mapping": "__payload_row_map_22",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_23"
      },
      {
        "name": "resume_skills_locales",
        "columns": [
          "title",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.resume_skills"
          }
        ],
        "key": "public.resume_skills_locales",
        "knownIndexes": [
          "resume_skills_locales_locale_parent_id_unique"
        ],
        "mapping": "__payload_row_map_24",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_25"
      },
      {
        "name": "resume_stack_locales",
        "columns": [
          "group",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.resume_stack"
          }
        ],
        "key": "public.resume_stack_locales",
        "knownIndexes": [
          "resume_stack_locales_locale_parent_id_unique"
        ],
        "mapping": "__payload_row_map_26",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_27"
      },
      {
        "name": "resume_experience_locales",
        "columns": [
          "role",
          "summary",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.resume_experience"
          }
        ],
        "key": "public.resume_experience_locales",
        "knownIndexes": [
          "resume_experience_locales_locale_parent_id_unique"
        ],
        "mapping": "__payload_row_map_28",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_29"
      },
      {
        "name": "resume_education_locales",
        "columns": [
          "title",
          "detail",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.resume_education"
          }
        ],
        "key": "public.resume_education_locales",
        "knownIndexes": [
          "resume_education_locales_locale_parent_id_unique"
        ],
        "mapping": "__payload_row_map_30",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_31"
      },
      {
        "name": "resume_languages_locales",
        "columns": [
          "name",
          "level",
          "id",
          "_locale",
          "_parent_id"
        ],
        "foreignKeys": [
          {
            "column": "_parent_id",
            "target": "public.resume_languages"
          }
        ],
        "key": "public.resume_languages_locales",
        "knownIndexes": [
          "resume_languages_locales_locale_parent_id_unique"
        ],
        "mapping": "__payload_row_map_32",
        "schema": "",
        "serialColumns": [
          "id"
        ],
        "temporary": "__payload_rows_33"
      }
    ]
  } })
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
    // Migration code
}
