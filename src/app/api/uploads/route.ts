import { NextResponse } from "next/server";
import sharp from "sharp";
import { db } from "@/db";
import { imageAssets } from "@/db/schema";
import { bytesToMb } from "@/lib/utils";
import { getAssetStorage } from "@/lib/storage/local-storage";
import { enforceRateLimit } from "@/lib/rate-limit";

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export async function POST(request: Request) {
  try {
    const fingerprint = request.headers.get("x-forwarded-for") ?? "local";
    const rate = enforceRateLimit(`upload:${fingerprint}`, 8, 60_000);
    if (!rate.ok) {
      return NextResponse.json({ error: "Too many upload attempts. Please wait a moment." }, { status: 429 });
    }

    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "A photo file is required." }, { status: 400 });
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: `Please upload an image smaller than ${bytesToMb(MAX_UPLOAD_BYTES)} MB.` },
        { status: 400 }
      );
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    const metadata = await sharp(bytes).metadata();

    if (!metadata.width || !metadata.height) {
      return NextResponse.json({ error: "We couldn't read that image. Please try a different file." }, { status: 400 });
    }

    const storage = getAssetStorage();
    const stored = await storage.storeOriginalUpload({
      filename: file.name,
      bytes,
      mimeType: file.type || "application/octet-stream"
    });

    const [asset] = await db
      .insert(imageAssets)
      .values({
        kind: "original-upload",
        originalPath: stored.path,
        publicPath: stored.url,
        width: metadata.width,
        height: metadata.height,
        mimeType: file.type || "application/octet-stream",
        sizeBytes: file.size,
        metadata: {
          originalFilename: file.name
        }
      })
      .returning();

    return NextResponse.json({
      assetId: asset.id,
      previewUrl: stored.url
    });
  } catch (error) {
    console.error("Upload failed", error);
    return NextResponse.json(
      { error: "We couldn't upload that image right now. Please try again in a moment." },
      { status: 500 }
    );
  }
}
