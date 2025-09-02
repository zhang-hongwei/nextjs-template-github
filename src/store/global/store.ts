import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { GlobalStore } from "./types";
import { globalInitialState } from "./initialState";
import { createGlobalActions } from "./actions";

export const useGlobalStore = create<GlobalStore>()(
  devtools(
    persist(
      (set, get, api) => ({
        ...globalInitialState,
        ...createGlobalActions()(set, get, api),
      }),
      {
        name: "global-store",
        // 持久化导航相关状态
        partialize: (state) => ({
          navItems: state.navItems,
          activeNavKey: state.activeNavKey,
          navSelected: state.navSelected,
        }),
      }
    ),
    {
      name: "global-store",
    }
  )
);

export default useGlobalStore;
