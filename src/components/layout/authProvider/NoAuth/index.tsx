'use client';

import { PropsWithChildren, memo, useEffect } from 'react';
import { createStoreUpdater } from 'zustand-utils';

import { useUserStore } from '@/store/user';

/**
 * 无认证提供者组件
 * 
 * 用于不需要认证的场景，仅设置用户 store 的基础状态
 * - 设置 isLoaded 为 true，表示认证状态已加载完成
 * - 可以在此添加匿名用户的默认设置
 */
interface NoAuthProviderProps extends PropsWithChildren {
  /**
   * 是否启用匿名用户模式
   * @default false
   */
  enableAnonymous?: boolean;
}

const NoAuthProvider = memo<NoAuthProviderProps>(({ children, enableAnonymous = false }) => {
  const useStoreUpdater = createStoreUpdater(useUserStore);

  // 设置认证状态为已加载
  useStoreUpdater('isLoaded', true);

  // 如果启用匿名用户模式，可以设置默认的匿名用户信息
  useEffect(() => {
    if (enableAnonymous) {
      const userStore = useUserStore.getState();
      if (!userStore.user) {
        // 设置匿名用户信息
        useUserStore.setState({
          user: {
            id: 'anonymous',
            name: 'Anonymous User',
            email: 'anonymous@example.com',
            // 根据项目需要添加其他匿名用户属性
          },
          isSignedIn: false,
        });
      }
    }
  }, [enableAnonymous]);

  return <>{children}</>;
});

NoAuthProvider.displayName = 'NoAuthProvider';

export default NoAuthProvider;