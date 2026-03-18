import { and, eq, isNull } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { candleEvents, publications } from "@/db/schema";
import { enforceRateLimit } from "@/lib/rate-limit";
import { fingerprintFromRequest } from "@/lib/publication/exporter";

export async function POST(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const publication = await db.query.publications.findFirst({
    where: and(eq(publications.slug, slug), isNull(publications.unpublishedAt))
  });

  if (!publication) {
    return NextResponse.json({ error: "Memorial not found." }, { status: 404 });
  }

  const fingerprint = fingerprintFromRequest(request.headers);
  const rate = enforceRateLimit(`candle:${publication.id}:${fingerprint}`, 1, 60_000);
  if (!rate.ok) {
    return NextResponse.json({ error: "A candle was already added recently from this device." }, { status: 429 });
  }

  await db.insert(candleEvents).values({
    publicationId: publication.id,
    fingerprintHash: fingerprint
  });

  const total = await db.query.candleEvents.findMany({
    where: eq(candleEvents.publicationId, publication.id)
  });

  return NextResponse.json({ ok: true, count: total.length });
}
