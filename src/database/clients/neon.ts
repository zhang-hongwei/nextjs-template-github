import { drizzle } from "drizzle-orm/neon-http";
import { neon } from "@neondatabase/serverless";
import { serverDBEnv } from "@/config/db";

const globalForDb = globalThis as unknown as {
  db?: ReturnType<typeof drizzle>;
};

function getConnectionString() {
  const url = serverDBEnv.DATABASE_URL ?? serverDBEnv.DATABASE_TEST_URL;
  if (!url) throw new Error("DATABASE_URL not configured");
  return url;
}

export function getDb() {
  if (!globalForDb.db) {
    const sql = neon(getConnectionString());
    globalForDb.db = drizzle(sql);
  }
  return globalForDb.db;
}
