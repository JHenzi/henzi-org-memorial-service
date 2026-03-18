import Link from "next/link";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { MemorialTemplate } from "@/components/memorial/memorial-template";
import { AdminShell } from "@/components/admin/admin-shell";
import { ModerationActions } from "@/components/admin/moderation-actions";
import { requireAdminSession } from "@/lib/auth";
import { db } from "@/db";
import { publicationExports, publicationTargets, publications, submissions } from "@/db/schema";
import type { MemorialSnapshot } from "@/lib/types";
import { serializeDateOnly } from "@/lib/utils";

export default async function AdminSubmissionDetailPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminSession();
  const { id } = await params;

  const submission = await db.query.submissions.findFirst({
    where: eq(submissions.id, id),
    with: {
      primaryImageAsset: true
    }
  });

  if (!submission) {
    notFound();
  }

  const publication = await db.query.publications.findFirst({
    where: eq(publications.submissionId, id)
  });

  const targets = publication
    ? await db.query.publicationTargets.findMany({
        where: eq(publicationTargets.publicationId, publication.id)
      })
    : [];

  const exportRow = publication
    ? await db.query.publicationExports.findFirst({
        where: eq(publicationExports.publicationId, publication.id)
      })
    : null;

  const snapshot = (publication?.snapshot as MemorialSnapshot | undefined) ?? {
    publicationId: publication?.id || submission.id,
    slug: publication?.slug || "preview",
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
    primaryImageUrl: submission.primaryImageAsset?.publicPath || null,
    qrImageUrl: publication ? (publication.snapshot as MemorialSnapshot).qrImageUrl : "#",
    primaryUrl: targets.find((target) => target.targetType === "primary")?.publicUrl || undefined,
    backupUrl: targets.find((target) => target.targetType === "backup_pages")?.publicUrl || undefined,
    exportUrl: exportRow?.downloadUrl || undefined,
    candleCount: 0
  };

  const deliveryText = [
    `Primary memorial: ${snapshot.primaryUrl ?? "Not published yet"}`,
    `Backup memorial: ${snapshot.backupUrl ?? "Not published yet"}`,
    `Export package: ${snapshot.exportUrl ?? "Not generated yet"}`
  ].join("\n");

  return (
    <AdminShell
      title={submission.childName}
      description="Review the memorial, then publish it to the primary site, GitHub Pages backup, and family export package."
    >
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="space-y-6">
          <div className="rounded-[28px] border border-brandBlue/10 bg-[var(--glass-bg)] p-5 shadow-card">
            <div className="grid gap-5 sm:grid-cols-2">
              <Info label="Status" value={submission.moderationStatus} />
              <Info label="Template" value={submission.templateId} />
              <Info label="Palette" value={submission.colorPaletteId || "template-default"} />
              <Info label="Submitter" value={submission.submitterName} />
              <Info label="Email" value={submission.submitterEmail} />
              <Info label="Phone" value={submission.submitterPhone || "Not provided"} />
            </div>
          </div>

          <div className="rounded-[28px] border border-brandBlue/10 bg-[var(--glass-bg)] p-4 shadow-card">
            <MemorialTemplate snapshot={snapshot} />
          </div>
        </section>

        <aside className="space-y-6">
          <ModerationActions submissionId={submission.id} isPublished={submission.isPublished} />

          <section className="space-y-3 rounded-[28px] border border-brandBlue/10 bg-[var(--glass-bg)] p-5 shadow-card">
            <h2 className="font-display text-2xl text-brandBlue">Publication targets</h2>
            {targets.length === 0 ? (
              <p className="text-sm text-warmGray">No publication targets yet.</p>
            ) : (
              targets.map((target) => (
                <div key={target.id} className="rounded-2xl border border-brandBlue/12 bg-surface-soft p-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-warmGray">{target.targetType}</p>
                  <p className="mt-2 text-sm capitalize text-brandBlue">{target.publishStatus}</p>
                  {target.publicUrl ? (
                    <a
                      className="mt-2 block text-sm text-brandTeal underline"
                      href={target.publicUrl}
                      rel="noreferrer"
                      target="_blank"
                    >
                      {target.publicUrl}
                    </a>
                  ) : null}
                  {target.lastError ? <p className="mt-2 text-sm text-rose-600">{target.lastError}</p> : null}
                </div>
              ))
            )}
          </section>

          <section className="space-y-3 rounded-[28px] border border-brandBlue/10 bg-[var(--glass-bg)] p-5 shadow-card">
            <h2 className="font-display text-2xl text-brandBlue">Family delivery</h2>
            <textarea
              className="min-h-36 w-full rounded-2xl border border-brandBlue/12 bg-surface-soft p-4 text-sm text-foreground"
              defaultValue={deliveryText}
              readOnly
            />
          </section>
        </aside>
      </div>
    </AdminShell>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-warmGray">{label}</p>
      <p className="mt-2 text-sm text-brandBlue">{value}</p>
    </div>
  );
}
