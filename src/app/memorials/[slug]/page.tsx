import { and, count, eq, isNull } from "drizzle-orm";
import { notFound } from "next/navigation";
import { MemorialTemplate } from "@/components/memorial/memorial-template";
import { MemorialActionsClient } from "@/components/memorial/memorial-actions-client";
import { db } from "@/db";
import { candleEvents, publicationExports, publications, publicationTargets } from "@/db/schema";
import type { MemorialSnapshot } from "@/lib/types";

export default async function MemorialPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const publication = await db.query.publications.findFirst({
    where: and(eq(publications.slug, slug), isNull(publications.unpublishedAt))
  });

  if (!publication) {
    notFound();
  }

  const exportRow = await db.query.publicationExports.findFirst({
    where: eq(publicationExports.publicationId, publication.id)
  });
  const targets = await db.query.publicationTargets.findMany({
    where: eq(publicationTargets.publicationId, publication.id)
  });
  const candleCount = await db
    .select({ total: count() })
    .from(candleEvents)
    .where(eq(candleEvents.publicationId, publication.id));

  const snapshot = publication.snapshot as MemorialSnapshot;
  const mergedSnapshot: MemorialSnapshot = {
    ...snapshot,
    exportUrl: exportRow?.downloadUrl || snapshot.exportUrl,
    backupUrl: targets.find((target) => target.targetType === "backup_pages")?.publicUrl || snapshot.backupUrl,
    primaryUrl: targets.find((target) => target.targetType === "primary")?.publicUrl || snapshot.primaryUrl,
    candleCount: candleCount[0]?.total ?? 0
  };

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <MemorialActionsClient
          exportUrl={mergedSnapshot.exportUrl}
          initialCount={mergedSnapshot.candleCount ?? 0}
          qrImageUrl={mergedSnapshot.qrImageUrl}
          slug={slug}
        />
        <div className="rounded-[28px] border border-line bg-white/30 p-2 shadow-card">
          <MemorialTemplate snapshot={mergedSnapshot} />
        </div>
      </div>
    </main>
  );
}
