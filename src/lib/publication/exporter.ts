import path from "path";
import { readFile, rm } from "fs/promises";
import QRCode from "qrcode";
import sharp from "sharp";
import slugify from "slugify";
import { createHash, randomUUID } from "crypto";
import { and, count, eq } from "drizzle-orm";
import { db } from "@/db";
import {
  auditLogs,
  candleEvents,
  publicationExports,
  publicationTargets,
  publications,
  submissions
} from "@/db/schema";
import type { MemorialSnapshot } from "@/lib/types";
import { getAssetStorage } from "@/lib/storage/local-storage";
import { buildFallbackOgSvg, renderMemorialHtml, memorialCss } from "@/lib/memorial/render";
import { absoluteUrl, serializeDateOnly, slugSuffix } from "@/lib/utils";
import { publishToGitHubPages, unpublishFromGitHubPages } from "@/lib/publication/github-pages";
import { getEnv } from "@/lib/config";
import type { PublicationTargetStatus } from "@/lib/constants";

type PublicationResult = {
  publicationId: string;
  slug: string;
  primaryUrl: string;
  backupUrl: string | null;
  exportUrl: string | null;
};

export async function createPublicationFromSubmission(submissionId: string, adminUserId?: string) {
  const submission = await db.query.submissions.findFirst({
    where: eq(submissions.id, submissionId),
    with: {
      primaryImageAsset: true
    }
  });

  if (!submission) {
    throw new Error("Submission not found");
  }

  const existing = await db.query.publications.findFirst({
    where: eq(publications.submissionId, submission.id)
  });

  const slug =
    existing?.slug ??
    `${slugify(submission.childName, { lower: true, strict: true }) || "memorial"}-${slugSuffix()}`;
  const storage = getAssetStorage();
  const publicationId = existing?.id ?? randomUUID();
  const hasPhoto = Boolean(submission.primaryImageAsset && submission.cropMetadata);
  let heroBytes: Buffer | null = null;
  let primaryImage: Awaited<ReturnType<typeof storage.storeProcessedImage>> | null = null;

  if (hasPhoto && submission.primaryImageAsset) {
    const sourceBuffer = await readFile(submission.primaryImageAsset.originalPath);
    heroBytes = await sharp(sourceBuffer)
      .rotate()
      .extract({
        left: Math.max(0, Number((submission.cropMetadata as { x: number }).x) || 0),
        top: Math.max(0, Number((submission.cropMetadata as { y: number }).y) || 0),
        width: Math.max(1, Math.round(Number((submission.cropMetadata as { width: number }).width) || 1000)),
        height: Math.max(1, Math.round(Number((submission.cropMetadata as { height: number }).height) || 1000))
      })
      .resize(1200, 1400, { fit: "cover" })
      .webp({ quality: 86 })
      .toBuffer();

    primaryImage = await storage.storeProcessedImage({
      relativePath: path.join(slug, "hero.webp"),
      bytes: heroBytes
    });
  }

  const primaryUrl = absoluteUrl(`/memorials/${slug}`);
  const qrBytes = await QRCode.toBuffer(primaryUrl, {
    type: "png",
    width: 800
  });
  const qrImage = await storage.storeGeneratedQrImage({
    relativePath: `${slug}.png`,
    bytes: qrBytes
  });

  const ogBytes = heroBytes
    ? await sharp(heroBytes).resize(1200, 630, { fit: "cover" }).png().toBuffer()
    : await sharp(Buffer.from(buildFallbackOgSvg({
        publicationId,
        slug,
        templateId: submission.templateId as MemorialSnapshot["templateId"],
        colorPaletteId: submission.colorPaletteId as MemorialSnapshot["colorPaletteId"],
        motifStyleId: submission.motifStyleId as MemorialSnapshot["motifStyleId"],
        childName: submission.childName,
        displayName: submission.displayName,
        shortRemembrance: submission.shortRemembrance,
        birthDate: serializeDateOnly(submission.birthDate),
        deathDate: serializeDateOnly(submission.deathDate),
        obituaryBody: submission.obituaryBody,
        qrImageUrl: "./assets/qr.png"
      })), { density: 144 }).png().toBuffer();
  await storage.storeGeneratedOgImage({
    relativePath: `${slug}.png`,
    bytes: ogBytes
  });

  const countResult = await db
    .select({ total: count() })
    .from(candleEvents)
    .where(eq(candleEvents.publicationId, publicationId));

  const snapshotBase: MemorialSnapshot = {
    publicationId,
    slug,
    templateId: submission.templateId as MemorialSnapshot["templateId"],
    colorPaletteId: submission.colorPaletteId as MemorialSnapshot["colorPaletteId"],
    motifStyleId: submission.motifStyleId as MemorialSnapshot["motifStyleId"],
    childName: submission.childName,
    displayName: submission.displayName,
    shortRemembrance: submission.shortRemembrance,
    birthDate: serializeDateOnly(submission.birthDate),
    deathDate: serializeDateOnly(submission.deathDate),
    obituaryBody: submission.obituaryBody,
    familyMessage: submission.familyMessage,
    favoriteThings: submission.favoriteThings,
    serviceDetails: submission.serviceDetails,
    serviceOneTitle: submission.serviceOneTitle,
    serviceOneDate: submission.serviceOneDate,
    serviceOneLocation: submission.serviceOneLocation,
    serviceTwoTitle: submission.serviceTwoTitle,
    serviceTwoDate: submission.serviceTwoDate,
    serviceTwoLocation: submission.serviceTwoLocation,
    charityInstructions: submission.charityInstructions,
    primaryImageUrl: heroBytes ? "./assets/hero.webp" : null,
    qrImageUrl: "./assets/qr.png",
    candleCount: countResult[0]?.total ?? 0
  };

  const primaryHtml = renderMemorialHtml({
    ...snapshotBase,
    primaryImageUrl: "./assets/hero.webp",
    qrImageUrl: "./assets/qr.png"
  });
  const publicationPackage = await storage.exportPublicationPackage({
    slug,
    targetSegment: "memorials",
    html: primaryHtml,
    css: memorialCss(snapshotBase.templateId, snapshotBase.colorPaletteId, snapshotBase.motifStyleId),
    assets: [
      ...(heroBytes ? [{ relativePath: "hero.webp", bytes: heroBytes }] : []),
      { relativePath: "qr.png", bytes: qrBytes },
      { relativePath: "og.png", bytes: ogBytes }
    ]
  });

  const backupPackage = await storage.exportPublicationPackage({
    slug,
    targetSegment: "backup-site",
    html: renderMemorialHtml({
      ...snapshotBase,
      primaryUrl,
      isBackup: true,
      primaryImageUrl: heroBytes ? "./assets/hero.webp" : null,
      qrImageUrl: "./assets/qr.png"
    }),
    css: memorialCss(snapshotBase.templateId, snapshotBase.colorPaletteId, snapshotBase.motifStyleId),
    assets: [
      ...(heroBytes ? [{ relativePath: "hero.webp", bytes: heroBytes }] : []),
      { relativePath: "qr.png", bytes: qrBytes },
      { relativePath: "og.png", bytes: ogBytes }
    ]
  });

  const backup = await publishToGitHubPages({
    slug,
    packageDir: backupPackage.rootDir
  });

  const familyExportPackage = await storage.exportPublicationPackage({
    slug,
    targetSegment: "family-export",
    html: renderMemorialHtml({
      ...snapshotBase,
      primaryImageUrl: heroBytes ? "./assets/hero.webp" : null,
      qrImageUrl: "./assets/qr.png",
      exportUrl: undefined,
      candleCount: undefined
    }),
    css: memorialCss(snapshotBase.templateId, snapshotBase.colorPaletteId, snapshotBase.motifStyleId),
    assets: [
      ...(heroBytes ? [{ relativePath: "hero.webp", bytes: heroBytes }] : []),
      { relativePath: "qr.png", bytes: qrBytes },
      { relativePath: "og.png", bytes: ogBytes }
    ]
  });

  const exportArchive = await storage.storeExportArchive({
    publicationId,
    slug,
    sourceDir: familyExportPackage.rootDir
  });

  const storedSnapshot = {
    ...snapshotBase,
    primaryImageUrl: primaryImage?.url || null,
    qrImageUrl: qrImage.url,
    primaryUrl,
    backupUrl: backup.publicUrl || null,
    exportUrl: exportArchive.downloadUrl
  };

  if (existing) {
    await db
      .update(publications)
      .set({
        slug,
        snapshot: storedSnapshot,
        publishedAt: new Date(),
        unpublishedAt: null,
        updatedAt: new Date()
      })
      .where(eq(publications.id, existing.id));
  } else {
    await db.insert(publications).values({
      id: publicationId,
      submissionId: submission.id,
      slug,
      snapshot: storedSnapshot,
      publishedAt: new Date()
    });
  }

  await upsertTarget(publicationId, "primary", {
    publishStatus: "published",
    publicUrl: primaryUrl,
    artifactPath: publicationPackage.rootDir,
    lastPublishedAt: new Date(),
    lastError: null,
    commitSha: null
  });

  await upsertTarget(publicationId, "backup_pages", {
    publishStatus: backup.skipped ? "failed" : "published",
    publicUrl: backup.publicUrl || null,
    artifactPath: backup.artifactPath || null,
    lastPublishedAt: backup.skipped ? null : new Date(),
    lastError: backup.skipped ? "GitHub Pages publishing skipped because repository configuration is missing." : null,
    commitSha: backup.commitSha || null
  });

  const existingExport = await db.query.publicationExports.findFirst({
    where: eq(publicationExports.publicationId, publicationId)
  });

  if (existingExport) {
    await db
      .update(publicationExports)
      .set({
        exportStatus: "generated",
        archivePath: exportArchive.archivePath,
        downloadUrl: exportArchive.downloadUrl,
        checksum: exportArchive.checksum,
        generatedAt: new Date(),
        lastError: null,
        updatedAt: new Date()
      })
      .where(eq(publicationExports.id, existingExport.id));
  } else {
    await db.insert(publicationExports).values({
      publicationId,
      exportStatus: "generated",
      archivePath: exportArchive.archivePath,
      downloadUrl: exportArchive.downloadUrl,
      checksum: exportArchive.checksum,
      generatedAt: new Date()
    });
  }

  await db
    .update(submissions)
    .set({
      moderationStatus: "published",
      isPublished: true,
      updatedAt: new Date()
    })
    .where(eq(submissions.id, submission.id));

  if (adminUserId) {
    await db.insert(auditLogs).values({
      adminUserId,
      action: "approve_and_publish_submission",
      targetType: "submission",
      targetId: submission.id,
      metadata: { publicationId, slug }
    });
  }

  return {
    publicationId,
    slug,
    primaryUrl,
    backupUrl: backup.publicUrl || null,
    exportUrl: exportArchive.downloadUrl
  } satisfies PublicationResult;
}

export async function unpublishSubmission(submissionId: string, adminUserId?: string) {
  const publication = await db.query.publications.findFirst({
    where: eq(publications.submissionId, submissionId)
  });

  await db
    .update(submissions)
    .set({
      moderationStatus: "unpublished",
      isPublished: false,
      updatedAt: new Date()
    })
    .where(eq(submissions.id, submissionId));

  if (!publication) {
    return;
  }

  const slug = publication.slug;
  await Promise.all([
    rm(path.join(getEnv().DATA_ROOT, "generated", "memorials", slug), {
      recursive: true,
      force: true
    }),
    unpublishFromGitHubPages(slug)
  ]);

  await db
    .update(publications)
    .set({
      unpublishedAt: new Date(),
      updatedAt: new Date()
    })
    .where(eq(publications.id, publication.id));

  await db
    .update(publicationTargets)
    .set({
      publishStatus: "unpublished",
      updatedAt: new Date()
    })
    .where(eq(publicationTargets.publicationId, publication.id));

  if (adminUserId) {
    await db.insert(auditLogs).values({
      adminUserId,
      action: "unpublish_submission",
      targetType: "submission",
      targetId: submissionId,
      metadata: { publicationId: publication.id }
    });
  }
}

async function upsertTarget(
  publicationId: string,
  targetType: "primary" | "backup_pages",
  payload: {
    publishStatus: PublicationTargetStatus;
    publicUrl: string | null;
    artifactPath: string | null;
    lastPublishedAt: Date | null;
    lastError: string | null;
    commitSha: string | null;
  }
) {
  const current = await db.query.publicationTargets.findFirst({
    where: and(
      eq(publicationTargets.publicationId, publicationId),
      eq(publicationTargets.targetType, targetType)
    )
  });

  if (current) {
    await db
      .update(publicationTargets)
      .set({
        ...payload,
        updatedAt: new Date()
      })
      .where(eq(publicationTargets.id, current.id));
    return;
  }

  await db.insert(publicationTargets).values({
    publicationId,
    targetType,
    ...payload
  });
}

export function fingerprintFromRequest(headers: Headers) {
  const forwardedFor = headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const userAgent = headers.get("user-agent") ?? "unknown";
  return createHash("sha256").update(`${forwardedFor}:${userAgent}`).digest("hex");
}
