import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { ConstructionPlanReviewStore } from "./types";
import { ConstructionPlanReviewInitialState } from "./initialState";
import { createConstructionPlanReviewActions } from "./actions";

export const useConstructionPlanReviewStore =
  create<ConstructionPlanReviewStore>()(
    devtools(
      persist(
        (set, get, api) => ({
          ...ConstructionPlanReviewInitialState,
          ...createConstructionPlanReviewActions()(set, get, api),
        }),
        {
          name: "ConstructionPlanReview-store",
          // 持久化导航相关状态
          partialize: (state) => ({}),
        }
      ),
      {
        name: "ConstructionPlanReview-store",
      }
    )
  );

export default useConstructionPlanReviewStore;
