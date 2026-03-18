import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { createPublicationFromSubmission } from "@/lib/publication/exporter";

export async function POST(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;

  try {
    const result = await createPublicationFromSubmission(id, session.userId);
    return NextResponse.json({ ok: true, result });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to republish memorial." },
      { status: 500 }
    );
  }
}
