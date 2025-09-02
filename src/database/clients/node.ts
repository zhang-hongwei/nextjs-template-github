import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { serverDBEnv } from "@/config/db";
import * as schema from "../schema";

const globalForPg = globalThis as unknown as {
  pgPool?: Pool;
  db?: ReturnType<typeof drizzle>;
};

function getConnectionString() {
  const url = serverDBEnv.DATABASE_URL ?? serverDBEnv.DATABASE_TEST_URL;
  if (!url) throw new Error("DATABASE_URL not configured");
  return url;
}

export function getPgPool() {
  if (!globalForPg.pgPool) {
    globalForPg.pgPool = new Pool({ connectionString: getConnectionString() });
  }
  return globalForPg.pgPool;
}

export function getDb() {
  if (!globalForPg.db) {
    globalForPg.db = drizzle(getPgPool(), { schema });
  }
  return globalForPg.db;
}
