import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { getEnv } from "@/lib/config";
import * as schema from "@/db/schema";

declare global {
  // eslint-disable-next-line no-var
  var __memorialPool__: Pool | undefined;
}

const env = getEnv();

const pool =
  global.__memorialPool__ ??
  new Pool({
    connectionString: env.DATABASE_URL
  });

if (process.env.NODE_ENV !== "production") {
  global.__memorialPool__ = pool;
}

export const db = drizzle(pool, { schema });
export { pool };
