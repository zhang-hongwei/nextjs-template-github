import { PropsWithChildren, memo } from 'react';

import { authEnv } from '@/config/auth';

import Clerk from './Clerk';
import NextAuth from './NextAuth';
import NoAuth from './NoAuth';

/**
 * 认证提供者组件
 * 
 * 根据环境变量自动选择对应的认证方案：
 * - Clerk: 如果配置了 NEXT_PUBLIC_ENABLE_CLERK_AUTH
 * - NextAuth: 如果配置了 NEXT_PUBLIC_ENABLE_NEXT_AUTH
 * - NoAuth: 默认无认证模式
 * 
 * @param children - 子组件
 */
interface AuthProviderProps extends PropsWithChildren {
  /**
   * 可选的认证类型，用于强制指定认证方案
   * 如果不指定，将根据环境变量自动选择
   */
  authType?: 'clerk' | 'nextauth' | 'none';
}

const AuthProvider = memo<AuthProviderProps>(({ children, authType }) => {
  // 如果指定了认证类型，使用指定的类型
  if (authType === 'clerk') return <Clerk>{children}</Clerk>;
  if (authType === 'nextauth') return <NextAuth>{children}</NextAuth>;
  if (authType === 'none') return <NoAuth>{children}</NoAuth>;

  // 否则根据环境变量自动选择
  if (authEnv.NEXT_PUBLIC_ENABLE_CLERK_AUTH) return <Clerk>{children}</Clerk>;
  if (authEnv.NEXT_PUBLIC_ENABLE_NEXT_AUTH) return <NextAuth>{children}</NextAuth>;

  // 默认使用无认证模式
  return <NoAuth>{children}</NoAuth>;
});

AuthProvider.displayName = 'AuthProvider';

export default AuthProvider;