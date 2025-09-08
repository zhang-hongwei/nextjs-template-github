import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { MealRecordsStore } from "./types";
import {
  getMealRecordsApi,
  getMealRecordsByDateRangeApi,
  getMealRecordByIdApi,
  createMealRecordApi,
  updateMealRecordApi,
  deleteMealRecordApi,
  getDailyNutritionStatsApi,
  getHealthGoalApi,
  updateHealthGoalApi,
} from "./api";

export const useMealRecordsStore = create<MealRecordsStore>()(
  devtools(
    (set, get) => ({
      // 初始状态
      records: [],
      currentRecord: null,
      healthGoal: null,
      dailyStats: null,
      loading: false,
      error: null,
      filter: {
        startDate: null,
        endDate: null,
        mealType: null,
      },

      // Actions
      setState: (newState) => set(newState),

      fetchRecords: async (limit = 20, offset = 0) => {
        set({ loading: true, error: null });
        try {
          const response = await getMealRecordsApi(limit, offset);
          set({ records: response.data, loading: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to fetch records",
            loading: false,
          });
        }
      },

      fetchRecordsByDateRange: async (startDate, endDate) => {
        set({ loading: true, error: null });
        try {
          const response = await getMealRecordsByDateRangeApi(startDate, endDate);
          set({ records: response.data, loading: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to fetch records",
            loading: false,
          });
        }
      },

      fetchRecordById: async (id) => {
        set({ loading: true, error: null });
        try {
          const response = await getMealRecordByIdApi(id);
          set({ currentRecord: response.data, loading: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to fetch record",
            loading: false,
          });
        }
      },

      createRecord: async (data) => {
        set({ loading: true, error: null });
        try {
          const response = await createMealRecordApi(data);
          const { records } = get();
          set({
            records: [response.data, ...records],
            loading: false,
          });
          return response.data;
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to create record",
            loading: false,
          });
          throw error;
        }
      },

      updateRecord: async (id, data) => {
        set({ loading: true, error: null });
        try {
          const response = await updateMealRecordApi(id, data);
          const { records } = get();
          set({
            records: records.map((r) => (r.id === id ? response.data : r)),
            currentRecord: response.data,
            loading: false,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to update record",
            loading: false,
          });
        }
      },

      deleteRecord: async (id) => {
        set({ loading: true, error: null });
        try {
          await deleteMealRecordApi(id);
          const { records } = get();
          set({
            records: records.filter((r) => r.id !== id),
            loading: false,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to delete record",
            loading: false,
          });
        }
      },

      fetchDailyStats: async (date) => {
        set({ loading: true, error: null });
        try {
          const response = await getDailyNutritionStatsApi(date);
          set({ dailyStats: response.data, loading: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to fetch stats",
            loading: false,
          });
        }
      },

      fetchHealthGoal: async () => {
        set({ loading: true, error: null });
        try {
          const response = await getHealthGoalApi();
          set({ healthGoal: response.data, loading: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to fetch health goal",
            loading: false,
          });
        }
      },

      updateHealthGoal: async (data) => {
        set({ loading: true, error: null });
        try {
          const response = await updateHealthGoalApi(data);
          set({ healthGoal: response.data, loading: false });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : "Failed to update health goal",
            loading: false,
          });
        }
      },

      setFilter: (filter) => {
        const currentFilter = get().filter;
        set({ filter: { ...currentFilter, ...filter } });
      },

      clearError: () => set({ error: null }),
    }),
    {
      name: "meal-records-store",
    }
  )
);