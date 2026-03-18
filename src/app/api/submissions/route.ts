import { NextResponse } from "next/server";
import { db } from "@/db";
import { submissions } from "@/db/schema";
import { enforceRateLimit } from "@/lib/rate-limit";
import { verifyTurnstileToken } from "@/lib/turnstile";
import { parseDateOnlyInput } from "@/lib/utils";
import { submissionSchema } from "@/lib/validation/submission";

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "local";
  const rate = enforceRateLimit(`submit:${forwardedFor}`, 5, 10 * 60_000);
  if (!rate.ok) {
    return NextResponse.json(
      { error: "Too many submission attempts. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  const payload = await request.json();
  const parsed = submissionSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Please review the highlighted fields." },
      { status: 400 }
    );
  }

  const turnstileValid = await verifyTurnstileToken(parsed.data.turnstileToken, forwardedFor);
  if (!turnstileValid) {
    return NextResponse.json({ error: "We couldn't verify the request. Please try again." }, { status: 400 });
  }

  const [created] = await db
    .insert(submissions)
    .values({
      childName: parsed.data.childName,
      displayName: parsed.data.displayName || null,
      shortRemembrance: parsed.data.shortRemembrance || null,
      birthDate: parseDateOnlyInput(parsed.data.birthDate),
      deathDate: parseDateOnlyInput(parsed.data.deathDate),
      obituaryBody: parsed.data.obituaryBody,
      familyMessage: parsed.data.familyMessage || null,
      favoriteThings: parsed.data.favoriteThings || null,
      serviceDetails: parsed.data.serviceDetails || null,
      serviceOneTitle: parsed.data.serviceOneTitle || null,
      serviceOneDate: parsed.data.serviceOneDate || null,
      serviceOneLocation: parsed.data.serviceOneLocation || null,
      serviceTwoTitle: parsed.data.serviceTwoTitle || null,
      serviceTwoDate: parsed.data.serviceTwoDate || null,
      serviceTwoLocation: parsed.data.serviceTwoLocation || null,
      charityInstructions: parsed.data.charityInstructions || null,
      submitterName: parsed.data.submitterName,
      submitterEmail: parsed.data.submitterEmail,
      submitterPhone: parsed.data.submitterPhone || null,
      templateId: parsed.data.templateId,
      colorPaletteId: parsed.data.colorPaletteId || null,
      motifStyleId: parsed.data.motifStyleId || null,
      primaryImageAssetId: parsed.data.uploadedAssetId || null,
      cropMetadata: parsed.data.crop || null,
      moderationStatus: "submitted",
      isPublished: false
    })
    .returning();

  return NextResponse.json({
    ok: true,
    submissionId: created.id,
    message: "The memorial was submitted for review. An administrator can now review and publish it."
  });
}
