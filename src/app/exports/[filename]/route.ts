import { readFile, stat } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getEnv } from "@/lib/config";

export async function GET(_: Request, { params }: { params: Promise<{ filename: string }> }) {
  const { filename } = await params;
  const target = path.join(getEnv().DATA_ROOT, "exports", filename);

  try {
    await stat(target);
    const body = await readFile(target);
    return new NextResponse(body, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="${filename}"`
      }
    });
  } catch {
    return NextResponse.json({ error: "Export not found" }, { status: 404 });
  }
}
