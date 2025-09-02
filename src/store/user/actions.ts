import { StateCreator } from 'zustand';
import { UserStore, UserInfo } from './types';
import { userInitialState } from './initialState';

export const createUserActions = (): StateCreator<
    UserStore,
    [],
    [],
    UserStore
> => (set, get) => ({
    // Initial state
    ...userInitialState,

    // 基础状态操作
    setState: (newState: Partial<UserStore>) => {
        set((state) => ({ ...state, ...newState }));
    },

    setLoading: (loading: boolean) => {
        set({ isLoading: loading });
    },

    // 用户相关操作
    setUserInfo: (userInfo: UserInfo) => {
        set({ info: userInfo });
    },

    updateUserInfo: (updates: Partial<UserInfo>) => {
        set((state) => ({
            info: { ...state.info, ...updates }
        }));
    },

    setToken: (token: string) => {
        set({ token, isLoggedIn: true });
    },

    login: (userInfo: UserInfo, token: string) => {
        set({
            info: userInfo,
            token,
            isLoggedIn: true,
        });
    },

    logout: () => {
        set({
            ...userInitialState,
            isLoggedIn: false,
            token: undefined,
        });
    },

    // 权限相关
    hasPermission: (permission: string) => {
        const state = get();
        return state.info.permissions?.includes(permission) || false;
    },

    setPermissions: (permissions: string[]) => {
        set((state) => ({
            info: { ...state.info, permissions }
        }));
    },
});