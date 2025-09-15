
## 📝 Zustand 状态管理示例

```typescript
// store/user/types.d.ts
export interface UserState {
  user: User | null;
  loading: boolean;
}

export interface UserActions {
  setState: (newState: Partial<UserState>) => void;
  fetchUser: () => Promise<void>;
}

export type UserStore = UserState & UserActions;

// store/user/store.ts
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export const useUserStore = create<UserStore>()(
  devtools(
    persist(
      (set, get) => ({
        // 初始状态
        user: null,
        loading: false,
        
        // Actions
        setState: (newState) => set(newState),
        fetchUser: async () => {
          set({ loading: true });
          const user = await getUserApi();
          set({ user, loading: false });
        }
      }),
      { name: "user-store" }
    )
  )
);

// store/user/api.ts  
import { get } from "@/lib/fetch";

export const getUserApi = async (): Promise<User> => {
  return await get("/api/user");
};
```