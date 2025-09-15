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
          const records = await getMealRecordsApi(limit, offset);
          set({ records, loading: false });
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
          const records = await getMealRecordsByDateRangeApi(startDate, endDate);
          set({ records, loading: false });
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
          const currentRecord = await getMealRecordByIdApi(id);
          set({ currentRecord, loading: false });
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
          const newRecord = await createMealRecordApi(data);
          const { records } = get();
          set({
            records: [newRecord, ...records],
            loading: false,
          });
          return newRecord;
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
          const updatedRecord = await updateMealRecordApi(id, data);
          const { records } = get();
          set({
            records: records.map((r) => (r.id === id ? updatedRecord : r)),
            currentRecord: updatedRecord,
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
          const dailyStats = await getDailyNutritionStatsApi(date);
          set({ dailyStats, loading: false });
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
          const healthGoal = await getHealthGoalApi();
          set({ healthGoal, loading: false });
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
          const healthGoal = await updateHealthGoalApi(data);
          set({ healthGoal, loading: false });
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