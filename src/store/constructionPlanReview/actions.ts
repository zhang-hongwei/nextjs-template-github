import { StateCreator } from "zustand";
import { ConstructionPlanReviewStore } from "./types";
import { ConstructionPlanReviewInitialState } from "./initialState";

export const createConstructionPlanReviewActions =
  (): StateCreator<
    ConstructionPlanReviewStore,
    [],
    [],
    ConstructionPlanReviewStore
  > =>
  (set, get) => ({
    // Initial state
    ...ConstructionPlanReviewInitialState,

    // 基础状态操作
    setState: (newState: Partial<ConstructionPlanReviewStore>) => {
      set((state) => ({ ...state, ...newState }));
    },
  });
