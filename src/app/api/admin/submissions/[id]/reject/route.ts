import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getAdminSession } from "@/lib/auth";
import { db } from "@/db";
import { auditLogs, submissions } from "@/db/schema";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;

  await db
    .update(submissions)
    .set({
      moderationStatus: "rejected",
      isPublished: false,
      updatedAt: new Date()
    })
    .where(eq(submissions.id, id));

  await db.insert(auditLogs).values({
    adminUserId: session.userId,
    action: "reject_submission",
    targetType: "submission",
    targetId: id,
    metadata: {}
  });

  return NextResponse.json({ ok: true });
}
