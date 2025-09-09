'use client';

import { useSession } from 'next-auth/react';
import { memo, useEffect } from 'react';

import { useUserStore } from '@/store/user';
import { UserInfo } from '@/store/user/types';

// update the user data into the context
const UserUpdater = memo(() => {
  const { data: session, status } = useSession();
  const isLoaded = status !== 'loading';

  const isSignedIn = (status === 'authenticated' && session && !!session.user) || false;

  const nextUser = session?.user;

  // 使用 useEffect 处理需要保持同步的用户数据
  useEffect(() => {
    if (nextUser && isLoaded) {
      const currentUserInfo = useUserStore.getState().info;

      const userInfo: UserInfo = {
        // 保持现有头像，如果没有则使用空字符串
        avatar: currentUserInfo?.avatar || '',
        email: nextUser.email || '',
        name: nextUser.name || '',
        id: nextUser.id || '',
      };

      // 更新用户信息和登录状态
      useUserStore.getState().setUserInfo(userInfo);
      if (isSignedIn) {
        useUserStore.getState().setState({ isLoggedIn: true });
      }
    } else if (!isSignedIn && isLoaded) {
      // 用户未登录时清理状态
      useUserStore.getState().logout();
    }
  }, [nextUser, isSignedIn, isLoaded]);
  return null;
});

export default UserUpdater;
