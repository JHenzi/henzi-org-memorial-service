import { z } from "zod";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1).default("postgres://postgres:postgres@localhost:55432/memorial_service"),
  APP_URL: z.string().url().default("http://localhost:3301"),
  SESSION_SECRET: z.string().min(16).default("development-session-secret-change-me"),
  ADMIN_EMAIL: z.string().email().default("admin@example.com"),
  ADMIN_PASSWORD: z.string().min(8).default("change-me-now"),
  TURNSTILE_SECRET_KEY: z.string().min(1).default("turnstile-secret"),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().min(1).default("turnstile-site-key"),
  DATA_ROOT: z.string().default("./data"),
  GITHUB_PAGES_REPO: z.string().default(""),
  GITHUB_PAGES_BRANCH: z.string().default("gh-pages"),
  GITHUB_PAGES_BASE_URL: z.string().url().or(z.literal("")).default("")
});

type AppEnv = z.infer<typeof envSchema>;

declare global {
  // eslint-disable-next-line no-var
  var __memorialEnv__: AppEnv | undefined;
}

export function getEnv() {
  if (!global.__memorialEnv__) {
    global.__memorialEnv__ = envSchema.parse(process.env);
  }

  return global.__memorialEnv__;
}
