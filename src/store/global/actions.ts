import { StateCreator } from "zustand";
import { GlobalStore, NavItem } from "./types";
import { globalInitialState } from "./initialState";

export const createGlobalActions =
  (): StateCreator<GlobalStore, [], [], GlobalStore> => (set, get) => ({
    // Initial state
    ...globalInitialState,

    // 基础状态操作
    setState: (newState: Partial<GlobalStore>) => {
      set((state) => ({ ...state, ...newState }));
    },

    setLoading: (loading: boolean) => {
      set({ isLoading: loading });
    },

    // 导航相关操作
    setNavItems: (items: NavItem[]) => {
      set({ navItems: items });
    },

    setActiveNav: (key: string) => {
      set((state) => ({
        activeNavKey: key,
        navItems: state.navItems.map((item) => ({
          ...item,
          active: item.key === key,
        })),
      }));
    },

    updateNavItem: (key: string, updates: Partial<NavItem>) => {
      set((state) => ({
        navItems: state.navItems.map((item) =>
          item.key === key ? { ...item, ...updates } : item
        ),
      }));
    },

    // Nav组件选择操作
    setNavSelected: (selected: string) => {
      set({ navSelected: selected });
    },

    // 缩放比例操作
    setScale: (scale) => {
      set({ scale });
    },
  });
