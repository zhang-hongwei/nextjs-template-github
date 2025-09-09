/**
 * Zustand Store 模板
 * 用于全局状态管理
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

// ============ 状态类型定义 ============

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin' | 'moderator';
  preferences: {
    theme: 'light' | 'dark' | 'auto';
    language: 'zh' | 'en';
    notifications: boolean;
  };
}

interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
}

interface AppSettings {
  sidebarCollapsed: boolean;
  pageSize: number;
  autoSave: boolean;
}

// ============ Store State ============

interface StoreState {
  // 用户状态
  user: User | null;
  isLoggedIn: boolean;
  loginLoading: boolean;

  // 通知状态
  notifications: Notification[];
  unreadCount: number;

  // 应用设置
  settings: AppSettings;

  // UI状态
  loading: Record<string, boolean>;
  errors: Record<string, string | null>;
}

// ============ Store Actions ============

interface StoreActions {
  // 用户操作
  setUser: (user: User | null) => void;
  updateUserProfile: (updates: Partial<User>) => void;
  setLoginLoading: (loading: boolean) => void;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;

  // 通知操作
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp'>) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;

  // 设置操作
  updateSettings: (settings: Partial<AppSettings>) => void;
  toggleSidebar: () => void;

  // 通用操作
  setLoading: (key: string, loading: boolean) => void;
  setError: (key: string, error: string | null) => void;
  clearErrors: () => void;

  // 异步操作
  fetchUserProfile: () => Promise<void>;
  updateUserSettings: (settings: Partial<AppSettings>) => Promise<void>;
}

// ============ 完整Store类型 ============

type AppStore = StoreState & StoreActions;

// ============ 初始状态 ============

const initialState: StoreState = {
  // 用户状态
  user: null,
  isLoggedIn: false,
  loginLoading: false,

  // 通知状态
  notifications: [],
  unreadCount: 0,

  // 应用设置
  settings: {
    sidebarCollapsed: false,
    pageSize: 20,
    autoSave: true,
  },

  // UI状态
  loading: {},
  errors: {},
};

// ============ Store 创建 ============

export const useAppStore = create<AppStore>()(
  devtools(
    persist(
      immer((set, get) => ({
        ...initialState,

        // ============ 用户操作 ============

        setUser: (user) => {
          set((state) => {
            state.user = user;
            state.isLoggedIn = !!user;
          });
        },

        updateUserProfile: (updates) => {
          set((state) => {
            if (state.user) {
              Object.assign(state.user, updates);
            }
          });
        },

        setLoginLoading: (loading) => {
          set((state) => {
            state.loginLoading = loading;
          });
        },

        login: async (email: string, password: string) => {
          const { setLoginLoading, setUser, setError } = get();
          
          setLoginLoading(true);
          setError('login', null);

          try {
            // 模拟API调用
            const response = await fetch('/api/auth/login', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ email, password }),
            });

            if (response.ok) {
              const userData = await response.json();
              setUser(userData.user);
              return true;
            } else {
              const error = await response.json();
              setError('login', error.message || '登录失败');
              return false;
            }
          } catch (error) {
            setError('login', '网络错误，请稍后重试');
            return false;
          } finally {
            setLoginLoading(false);
          }
        },

        logout: () => {
          set((state) => {
            state.user = null;
            state.isLoggedIn = false;
            state.notifications = [];
            state.unreadCount = 0;
          });
          
          // 清除本地存储
          localStorage.removeItem('token');
        },

        // ============ 通知操作 ============

        addNotification: (notification) => {
          set((state) => {
            const newNotification: Notification = {
              ...notification,
              id: `notification_${Date.now()}_${Math.random()}`,
              timestamp: Date.now(),
              read: false,
            };
            
            state.notifications.unshift(newNotification);
            
            // 更新未读数量
            state.unreadCount = state.notifications.filter(n => !n.read).length;
            
            // 限制通知数量
            if (state.notifications.length > 50) {
              state.notifications = state.notifications.slice(0, 50);
            }
          });
        },

        markNotificationRead: (id) => {
          set((state) => {
            const notification = state.notifications.find(n => n.id === id);
            if (notification && !notification.read) {
              notification.read = true;
              state.unreadCount = Math.max(0, state.unreadCount - 1);
            }
          });
        },

        markAllNotificationsRead: () => {
          set((state) => {
            state.notifications.forEach(n => n.read = true);
            state.unreadCount = 0;
          });
        },

        removeNotification: (id) => {
          set((state) => {
            const index = state.notifications.findIndex(n => n.id === id);
            if (index > -1) {
              const notification = state.notifications[index];
              if (!notification.read) {
                state.unreadCount = Math.max(0, state.unreadCount - 1);
              }
              state.notifications.splice(index, 1);
            }
          });
        },

        clearNotifications: () => {
          set((state) => {
            state.notifications = [];
            state.unreadCount = 0;
          });
        },

        // ============ 设置操作 ============

        updateSettings: (settings) => {
          set((state) => {
            Object.assign(state.settings, settings);
          });
        },

        toggleSidebar: () => {
          set((state) => {
            state.settings.sidebarCollapsed = !state.settings.sidebarCollapsed;
          });
        },

        // ============ 通用操作 ============

        setLoading: (key, loading) => {
          set((state) => {
            if (loading) {
              state.loading[key] = true;
            } else {
              delete state.loading[key];
            }
          });
        },

        setError: (key, error) => {
          set((state) => {
            if (error) {
              state.errors[key] = error;
            } else {
              delete state.errors[key];
            }
          });
        },

        clearErrors: () => {
          set((state) => {
            state.errors = {};
          });
        },

        // ============ 异步操作 ============

        fetchUserProfile: async () => {
          const { setLoading, setError, setUser } = get();
          
          setLoading('userProfile', true);
          setError('userProfile', null);

          try {
            const response = await fetch('/api/user/profile');
            if (response.ok) {
              const userData = await response.json();
              setUser(userData);
            } else {
              throw new Error('获取用户信息失败');
            }
          } catch (error) {
            setError('userProfile', error instanceof Error ? error.message : '未知错误');
          } finally {
            setLoading('userProfile', false);
          }
        },

        updateUserSettings: async (settings) => {
          const { setLoading, setError, updateSettings } = get();
          
          setLoading('updateSettings', true);
          setError('updateSettings', null);

          try {
            const response = await fetch('/api/user/settings', {
              method: 'PUT',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(settings),
            });

            if (response.ok) {
              updateSettings(settings);
            } else {
              throw new Error('更新设置失败');
            }
          } catch (error) {
            setError('updateSettings', error instanceof Error ? error.message : '未知错误');
          } finally {
            setLoading('updateSettings', false);
          }
        },
      })),
      {
        name: 'app-store',
        // 持久化配置
        partialize: (state) => ({
          user: state.user,
          isLoggedIn: state.isLoggedIn,
          settings: state.settings,
        }),
        // 版本管理
        version: 1,
        migrate: (persistedState: any, version: number) => {
          if (version === 0) {
            // 从v0迁移到v1的逻辑
            return {
              ...persistedState,
              settings: {
                ...initialState.settings,
                ...persistedState.settings,
              },
            };
          }
          return persistedState as AppStore;
        },
      }
    ),
    {
      name: 'app-store',
    }
  )
);

// ============ 便捷的选择器 ============

export const useUser = () => useAppStore(state => state.user);
export const useIsLoggedIn = () => useAppStore(state => state.isLoggedIn);
export const useNotifications = () => useAppStore(state => state.notifications);
export const useUnreadCount = () => useAppStore(state => state.unreadCount);
export const useSettings = () => useAppStore(state => state.settings);
export const useLoading = (key: string) => useAppStore(state => state.loading[key] || false);
export const useError = (key: string) => useAppStore(state => state.errors[key] || null);

// ============ 导出类型 ============

export type { User, Notification, AppSettings, StoreState, StoreActions, AppStore };