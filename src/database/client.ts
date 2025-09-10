import { serverDBEnv } from "@/config/db";
import { getDb as getDbNode, getPgPool } from "./clients/node";
import { getDb as getDbNeon } from "./clients/neon";
import { getDb as getDbSupabase } from "./clients/supabase";

/**
 * 获取数据库连接字符串（模板简化版）
 * 
 * 优先级策略：
 * 1. DATABASE_URL (主要配置)
 * 2. 根据环境选择特定URL
 * 3. 测试环境URL（兜底）
 */
function getConnectionString(): string {
  const env = serverDBEnv;
  
  // 优先使用主要的 DATABASE_URL
  if (env.DATABASE_URL) {
    return env.DATABASE_URL;
  }
  
  // 根据环境选择对应的数据库
  if (env.NODE_ENV === 'development' && env.DATABASE_LOCAL_URL) {
    return env.DATABASE_LOCAL_URL;
  }
  
  if (env.NODE_ENV === 'production' && env.DATABASE_PRODUCTION_URL) {
    return env.DATABASE_PRODUCTION_URL;
  }
  
  // 测试环境或兜底
  if (env.DATABASE_TEST_URL) {
    return env.DATABASE_TEST_URL;
  }
  
  throw new Error(`No database connection string configured for environment: ${env.NODE_ENV}`);
}

/**
 * 统一的数据库连接获取器
 * 
 * 提供商选择逻辑：
 * - 'local': 本地PostgreSQL，使用Node.js原生驱动 (pg.Pool)
 * - 'supabase': Supabase，使用postgres-js驱动（针对Supabase优化）
 * - 'neon': Neon数据库，使用Neon serverless驱动
 * 
 * 每个提供商使用最适合的连接方式和优化配置
 */
export function getDb() {
  const provider = serverDBEnv.DATABASE_PROVIDER;
  
  switch (provider) {
    case 'supabase':
      return getDbSupabase();
    case 'neon':
      return getDbNeon();
    case 'local':
    default:
      return getDbNode();
  }
}

// 导出 db 实例
export const db = getDb();

export { getPgPool, getConnectionString };
export type DB = ReturnType<typeof getDb>;
