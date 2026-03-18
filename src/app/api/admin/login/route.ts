import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation/submission";
import { authenticateAdmin, createAdminSession } from "@/lib/auth";
import { enforceRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const rate = enforceRateLimit(`admin-login:${request.headers.get("x-forwarded-for") ?? "local"}`, 10, 60_000);
  if (!rate.ok) {
    return NextResponse.json({ error: "Too many login attempts. Please wait a moment." }, { status: 429 });
  }

  const payload = await request.json();
  const parsed = loginSchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json({ error: "Please enter a valid admin email and password." }, { status: 400 });
  }

  const user = await authenticateAdmin(parsed.data.email, parsed.data.password);
  if (!user) {
    return NextResponse.json({ error: "Incorrect email or password." }, { status: 401 });
  }

  await createAdminSession({
    sub: user.id,
    email: user.email,
    role: user.role
  });

  return NextResponse.json({ ok: true });
}
