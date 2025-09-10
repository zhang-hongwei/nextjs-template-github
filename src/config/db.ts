import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

export const getServerDBConfig = () => {
  return createEnv({
    client: {
      NEXT_PUBLIC_ENABLED_SERVER_SERVICE: z.boolean(),
    },
    runtimeEnv: {
      // 主数据库配置
      DATABASE_URL: process.env.DATABASE_URL,
      DATABASE_TEST_URL: process.env.DATABASE_TEST_URL,
      
      // 数据库提供商选择
      DATABASE_PROVIDER: process.env.DATABASE_PROVIDER || 'local',
      
      // 环境配置
      NODE_ENV: process.env.NODE_ENV || 'development',
      
      // 可选：特定环境的数据库URL
      DATABASE_LOCAL_URL: process.env.DATABASE_LOCAL_URL,
      DATABASE_PRODUCTION_URL: process.env.DATABASE_PRODUCTION_URL,

      KEY_VAULTS_SECRET: process.env.KEY_VAULTS_SECRET,

      NEXT_PUBLIC_ENABLED_SERVER_SERVICE: process.env.NEXT_PUBLIC_SERVICE_MODE === 'server',

      REMOVE_GLOBAL_FILE: process.env.DISABLE_REMOVE_GLOBAL_FILE !== '0',
    },
    server: {
      // 主数据库连接
      DATABASE_URL: z.string().optional(),
      DATABASE_TEST_URL: z.string().optional(),
      
      // 数据库提供商：本地、Supabase、Neon
      DATABASE_PROVIDER: z.enum(['local', 'supabase', 'neon']).default('local'),
      
      // 环境变量
      NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
      
      // 可选的特定环境URL
      DATABASE_LOCAL_URL: z.string().optional(),
      DATABASE_PRODUCTION_URL: z.string().optional(),

      KEY_VAULTS_SECRET: z.string().optional(),

      REMOVE_GLOBAL_FILE: z.boolean().optional(),
    },
  });
};

export const serverDBEnv = getServerDBConfig();
