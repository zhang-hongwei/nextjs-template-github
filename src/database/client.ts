import { serverDBEnv } from "@/config/db";
import { getDb as getDbNode, getPgPool } from "./clients/node";
import { getDb as getDbNeon } from "./clients/neon";

/**
 * Export unified DB getter based on env:
 * - DATABASE_DRIVER=node -> pg Pool + drizzle-orm/node-postgres (for Supabase)
 * - DATABASE_DRIVER=neon -> neon-http + drizzle-orm/neon-http (deprecated)
 */
export function getDb() {
  return serverDBEnv.DATABASE_DRIVER === "neon" ? getDbNeon() : getDbNode();
}

// 导出 db 实例
export const db = getDb();

export { getPgPool };
export type DB = ReturnType<typeof getDb>;
