import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { UserStore } from "./types";
import { userInitialState } from "./initialState";
import { createUserActions } from "./actions";

export const useUserStore = create<UserStore>()(
  devtools(
    persist(
      (set, get, api) => ({
        ...userInitialState,
        ...createUserActions()(set, get, api),
      }),
      {
        name: "user-store",
        // 持久化用户信息和登录状态
        partialize: (state) => ({
          info: state.info,
          isLoggedIn: state.isLoggedIn,
          token: state.token,
        }),
      }
    ),
    {
      name: "user-store",
    }
  )
);

export default useUserStore;