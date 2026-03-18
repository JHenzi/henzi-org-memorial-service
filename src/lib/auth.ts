import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { adminUsers } from "@/db/schema";
import { getEnv } from "@/lib/config";

const SESSION_COOKIE = "memorial_admin_session";
const encoder = new TextEncoder();

type SessionPayload = {
  sub: string;
  email: string;
  role: string;
};

function getSecret() {
  return encoder.encode(getEnv().SESSION_SECRET);
}

export async function ensureDefaultAdminUser() {
  const env = getEnv();
  const existing = await db.query.adminUsers.findFirst({
    where: eq(adminUsers.email, env.ADMIN_EMAIL)
  });

  if (existing) {
    const matches = await bcrypt.compare(env.ADMIN_PASSWORD, existing.passwordHash);

    if (matches) {
      return existing;
    }

    const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
    const [updated] = await db
      .update(adminUsers)
      .set({ passwordHash, updatedAt: new Date() })
      .where(eq(adminUsers.id, existing.id))
      .returning();

    return updated;
  }

  const passwordHash = await bcrypt.hash(env.ADMIN_PASSWORD, 12);
  const [created] = await db
    .insert(adminUsers)
    .values({
      email: env.ADMIN_EMAIL,
      passwordHash,
      role: "admin"
    })
    .returning();

  return created;
}

export async function authenticateAdmin(email: string, password: string) {
  await ensureDefaultAdminUser();
  const user = await db.query.adminUsers.findFirst({
    where: eq(adminUsers.email, email)
  });

  if (!user) {
    return null;
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return null;
  }

  return user;
}

export async function createAdminSession(payload: SessionPayload) {
  const token = await new SignJWT({ email: payload.email, role: payload.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(payload.sub)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSecret());

  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/"
  });
}

export async function clearAdminSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function getAdminSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  try {
    const result = await jwtVerify(token, getSecret());
    return {
      userId: result.payload.sub ?? "",
      email: String(result.payload.email ?? ""),
      role: String(result.payload.role ?? "admin")
    };
  } catch {
    return null;
  }
}

export async function requireAdminSession() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  return session;
}
