import { get, post, put, del } from "@/lib/fetch";
import type { MealRecord, HealthGoal, NutritionStats } from "./types";

/**
 * 饮食记录API模块
 * 
 * 类型修复说明:
 * 1. 定义了统一的ApiResponse接口，匹配后台实际返回格式
 * 2. 修改了所有API函数的返回类型，直接返回data字段内容
 * 3. 使用类型断言确保类型安全，避免类型推导错误
 * 4. 删除操作返回void，符合实际使用场景
 * 5. 所有返回类型都基于后台真实数据结构
 */

/**
 * 后台API统一返回格式
 * 基于 /src/lib/fetch/index.ts 中的实际返回结构
 */
interface ApiResponse<T = unknown> {
  success: boolean;
  code: number;
  message: string;
  data: T;
  error?: string;
  timestamp?: any;
}

// 饮食记录API
export const getMealRecordsApi = async (
  limit = 20,
  offset = 0
): Promise<MealRecord[]> => {
  const response = await get(`/api/meal-records?limit=${limit}&offset=${offset}`) as ApiResponse<MealRecord[]>;
  return response.data;
};

export const getMealRecordsByDateRangeApi = async (
  startDate: Date,
  endDate: Date
): Promise<MealRecord[]> => {
  const response = await get(
    `/api/meal-records?startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`
  ) as ApiResponse<MealRecord[]>;
  return response.data;
};

export const getMealRecordByIdApi = async (
  id: string
): Promise<MealRecord> => {
  const response = await get(`/api/meal-records/${id}`) as ApiResponse<MealRecord>;
  return response.data;
};

export const createMealRecordApi = async (
  data: Omit<MealRecord, "id" | "userId" | "createdAt" | "updatedAt">
): Promise<MealRecord> => {
  const response = await post("/api/meal-records", data) as ApiResponse<MealRecord>;
  return response.data;
};

export const updateMealRecordApi = async (
  id: string,
  data: Partial<MealRecord>
): Promise<MealRecord> => {
  const response = await put(`/api/meal-records/${id}`, data) as ApiResponse<MealRecord>;
  return response.data;
};

export const deleteMealRecordApi = async (id: string): Promise<void> => {
  await del(`/api/meal-records/${id}`);
};

// 营养统计API
export const getDailyNutritionStatsApi = async (
  date: Date
): Promise<NutritionStats> => {
  const response = await get(`/api/nutrition-stats?date=${date.toISOString()}`) as ApiResponse<NutritionStats>;
  return response.data;
};

// 健康目标API
export const getHealthGoalApi = async (): Promise<HealthGoal | null> => {
  const response = await get("/api/health-goals") as ApiResponse<HealthGoal | null>;
  return response.data;
};

export const updateHealthGoalApi = async (
  data: Omit<HealthGoal, "id" | "userId" | "createdAt" | "updatedAt">
): Promise<HealthGoal> => {
  const response = await post("/api/health-goals", data) as ApiResponse<HealthGoal>;
  return response.data;
};