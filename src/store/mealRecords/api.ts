import { get, post, put, del } from "@/lib/fetch";
import type { MealRecord, HealthGoal, NutritionStats } from "./types";

// 饮食记录API
export const getMealRecordsApi = async (
  limit = 20,
  offset = 0
): Promise<{ data: MealRecord[] }> => {
  return await get(`/api/meal-records?limit=${limit}&offset=${offset}`);
};

export const getMealRecordsByDateRangeApi = async (
  startDate: Date,
  endDate: Date
): Promise<{ data: MealRecord[] }> => {
  return await get(
    `/api/meal-records?startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`
  );
};

export const getMealRecordByIdApi = async (
  id: string
): Promise<{ data: MealRecord }> => {
  return await get(`/api/meal-records/${id}`);
};

export const createMealRecordApi = async (
  data: Omit<MealRecord, "id" | "userId" | "createdAt" | "updatedAt">
): Promise<{ data: MealRecord }> => {
  return await post("/api/meal-records", data);
};

export const updateMealRecordApi = async (
  id: string,
  data: Partial<MealRecord>
): Promise<{ data: MealRecord }> => {
  return await put(`/api/meal-records/${id}`, data);
};

export const deleteMealRecordApi = async (id: string): Promise<void> => {
  return await del(`/api/meal-records/${id}`);
};

// 营养统计API
export const getDailyNutritionStatsApi = async (
  date: Date
): Promise<{ data: NutritionStats }> => {
  return await get(`/api/nutrition-stats?date=${date.toISOString()}`);
};

// 健康目标API
export const getHealthGoalApi = async (): Promise<{ data: HealthGoal | null }> => {
  return await get("/api/health-goals");
};

export const updateHealthGoalApi = async (
  data: Omit<HealthGoal, "id" | "userId" | "createdAt" | "updatedAt">
): Promise<{ data: HealthGoal }> => {
  return await post("/api/health-goals", data);
};