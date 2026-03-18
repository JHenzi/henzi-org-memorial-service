import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { unpublishSubmission } from "@/lib/publication/exporter";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;

  await unpublishSubmission(id, session.userId);
  return NextResponse.json({ ok: true });
}
