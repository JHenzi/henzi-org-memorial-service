import { relations, sql } from "drizzle-orm";
import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar
} from "drizzle-orm/pg-core";
import {
  ALL_TEMPLATE_IDS,
  EXPORT_STATUSES,
  PUBLICATION_TARGET_STATUSES,
  PUBLICATION_TARGET_TYPES,
  SUBMISSION_STATUSES,
} from "@/lib/constants";

const templateIds = ALL_TEMPLATE_IDS;

export const imageAssets = pgTable("image_assets", {
  id: uuid("id").defaultRandom().primaryKey(),
  kind: varchar("kind", { length: 40 }).notNull(),
  originalPath: text("original_path").notNull(),
  publicPath: text("public_path"),
  width: integer("width"),
  height: integer("height"),
  mimeType: varchar("mime_type", { length: 120 }).notNull(),
  sizeBytes: integer("size_bytes").notNull(),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default(sql`'{}'::jsonb`).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});

export const submissions = pgTable("submissions", {
  id: uuid("id").defaultRandom().primaryKey(),
  childName: varchar("child_name", { length: 120 }).notNull(),
  displayName: varchar("display_name", { length: 120 }),
  shortRemembrance: varchar("short_remembrance", { length: 180 }),
  birthDate: timestamp("birth_date", { mode: "date" }).notNull(),
  deathDate: timestamp("death_date", { mode: "date" }).notNull(),
  obituaryBody: text("obituary_body").notNull(),
  familyMessage: text("family_message"),
  favoriteThings: text("favorite_things"),
  serviceDetails: text("service_details"),
  serviceOneTitle: varchar("service_one_title", { length: 120 }),
  serviceOneDate: varchar("service_one_date", { length: 120 }),
  serviceOneLocation: varchar("service_one_location", { length: 180 }),
  serviceTwoTitle: varchar("service_two_title", { length: 120 }),
  serviceTwoDate: varchar("service_two_date", { length: 120 }),
  serviceTwoLocation: varchar("service_two_location", { length: 180 }),
  charityInstructions: text("charity_instructions"),
  submitterName: varchar("submitter_name", { length: 120 }).notNull(),
  submitterEmail: varchar("submitter_email", { length: 160 }).notNull(),
  submitterPhone: varchar("submitter_phone", { length: 40 }),
  templateId: varchar("template_id", {
    length: 64,
    enum: templateIds as unknown as [string, ...string[]]
  }).notNull(),
  colorPaletteId: varchar("color_palette_id", { length: 64 }),
  motifStyleId: varchar("motif_style_id", { length: 32 }),
  primaryImageAssetId: uuid("primary_image_asset_id")
    .references(() => imageAssets.id),
  cropMetadata: jsonb("crop_metadata").$type<Record<string, unknown>>(),
  moderationStatus: varchar("moderation_status", {
    length: 24,
    enum: SUBMISSION_STATUSES as unknown as [string, ...string[]]
  })
    .default("submitted")
    .notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  moderationNote: text("moderation_note"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const publications = pgTable("publications", {
  id: uuid("id").defaultRandom().primaryKey(),
  submissionId: uuid("submission_id")
    .references(() => submissions.id)
    .notNull(),
  slug: varchar("slug", { length: 180 }).notNull().unique(),
  snapshot: jsonb("snapshot").$type<Record<string, unknown>>().notNull(),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  unpublishedAt: timestamp("unpublished_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const publicationTargets = pgTable("publication_targets", {
  id: uuid("id").defaultRandom().primaryKey(),
  publicationId: uuid("publication_id")
    .references(() => publications.id)
    .notNull(),
  targetType: varchar("target_type", {
    length: 24,
    enum: PUBLICATION_TARGET_TYPES as unknown as [string, ...string[]]
  }).notNull(),
  publishStatus: varchar("publish_status", {
    length: 24,
    enum: PUBLICATION_TARGET_STATUSES as unknown as [string, ...string[]]
  })
    .default("pending")
    .notNull(),
  publicUrl: text("public_url"),
  artifactPath: text("artifact_path"),
  commitSha: varchar("commit_sha", { length: 64 }),
  lastPublishedAt: timestamp("last_published_at", { withTimezone: true }),
  lastError: text("last_error"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const publicationExports = pgTable("publication_exports", {
  id: uuid("id").defaultRandom().primaryKey(),
  publicationId: uuid("publication_id")
    .references(() => publications.id)
    .notNull(),
  exportStatus: varchar("export_status", {
    length: 24,
    enum: EXPORT_STATUSES as unknown as [string, ...string[]]
  })
    .default("pending")
    .notNull(),
  archivePath: text("archive_path"),
  downloadUrl: text("download_url"),
  checksum: varchar("checksum", { length: 128 }),
  generatedAt: timestamp("generated_at", { withTimezone: true }),
  lastError: text("last_error"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const candleEvents = pgTable("candle_events", {
  id: uuid("id").defaultRandom().primaryKey(),
  publicationId: uuid("publication_id")
    .references(() => publications.id)
    .notNull(),
  fingerprintHash: varchar("fingerprint_hash", { length: 128 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});

export const adminUsers = pgTable("admin_users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 160 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: varchar("role", { length: 40 }).default("admin").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull()
});

export const auditLogs = pgTable("audit_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  adminUserId: uuid("admin_user_id").references(() => adminUsers.id),
  action: varchar("action", { length: 80 }).notNull(),
  targetType: varchar("target_type", { length: 80 }).notNull(),
  targetId: uuid("target_id"),
  metadata: jsonb("metadata").$type<Record<string, unknown>>().default(sql`'{}'::jsonb`).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull()
});

export const submissionRelations = relations(submissions, ({ one, many }) => ({
  primaryImageAsset: one(imageAssets, {
    fields: [submissions.primaryImageAssetId],
    references: [imageAssets.id]
  }),
  publications: many(publications)
}));

export const publicationRelations = relations(publications, ({ one, many }) => ({
  submission: one(submissions, {
    fields: [publications.submissionId],
    references: [submissions.id]
  }),
  targets: many(publicationTargets),
  exports: many(publicationExports),
  candleEvents: many(candleEvents)
}));
