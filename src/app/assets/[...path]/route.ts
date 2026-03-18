import { readFile, stat } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getEnv } from "@/lib/config";

export async function GET(_: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const segments = (await params).path;
  const target = path.join(getEnv().DATA_ROOT, ...segments);

  try {
    await stat(target);
    const body = await readFile(target);
    const ext = path.extname(target).toLowerCase();
    const contentType =
      ext === ".png"
        ? "image/png"
        : ext === ".jpg" || ext === ".jpeg"
          ? "image/jpeg"
          : ext === ".webp"
            ? "image/webp"
            : ext === ".svg"
              ? "image/svg+xml"
              : "application/octet-stream";

    return new NextResponse(body, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400"
      }
    });
  } catch {
    return NextResponse.json({ error: "Asset not found" }, { status: 404 });
  }
}
