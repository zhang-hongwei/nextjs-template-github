import { eq, desc, and, gte, lte, sql } from "drizzle-orm";
import { db } from "../client";
import { mealRecords } from "../schema/mealRecords";
import { healthGoals } from "../schema/auth";

// 创建饮食记录
export async function createMealRecord(data: {
  userId: string;
  imageUrl: string;
  thumbnailUrl?: string;
  mealType: string;
  description?: string;
  location?: string;
  rating?: number;
  calories?: string;
  protein?: string;
  carbs?: string;
  fat?: string;
  tags?: string[];
  isPublic?: number;
  recordDate?: Date;
}) {
  const [record] = await db.insert(mealRecords).values(data).returning();
  return record;
}

// 获取用户的饮食记录列表
export async function getUserMealRecords(
  userId: string,
  limit = 20,
  offset = 0
) {
  return await db
    .select()
    .from(mealRecords)
    .where(eq(mealRecords.userId, userId))
    .orderBy(desc(mealRecords.recordDate))
    .limit(limit)
    .offset(offset);
}

// 获取指定日期范围的饮食记录
export async function getMealRecordsByDateRange(
  userId: string,
  startDate: Date,
  endDate: Date
) {
  return await db
    .select()
    .from(mealRecords)
    .where(
      and(
        eq(mealRecords.userId, userId),
        gte(mealRecords.recordDate, startDate),
        lte(mealRecords.recordDate, endDate)
      )
    )
    .orderBy(desc(mealRecords.recordDate));
}

// 获取单条饮食记录
export async function getMealRecordById(id: string) {
  const [record] = await db
    .select()
    .from(mealRecords)
    .where(eq(mealRecords.id, id))
    .limit(1);
  return record;
}

// 更新饮食记录
export async function updateMealRecord(
  id: string,
  data: Partial<{
    description: string;
    location: string;
    rating: number;
    calories: string;
    protein: string;
    carbs: string;
    fat: string;
    tags: string[];
    isPublic: number;
  }>
) {
  const [record] = await db
    .update(mealRecords)
    .set({
      ...data,
      updatedAt: new Date(),
    })
    .where(eq(mealRecords.id, id))
    .returning();
  return record;
}

// 删除饮食记录
export async function deleteMealRecord(id: string) {
  await db.delete(mealRecords).where(eq(mealRecords.id, id));
}

// 获取每日营养统计
export async function getDailyNutritionStats(userId: string, date: Date) {
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const result = await db
    .select({
      totalCalories: sql<string>`COALESCE(SUM(${mealRecords.calories}), 0)`,
      totalProtein: sql<string>`COALESCE(SUM(${mealRecords.protein}), 0)`,
      totalCarbs: sql<string>`COALESCE(SUM(${mealRecords.carbs}), 0)`,
      totalFat: sql<string>`COALESCE(SUM(${mealRecords.fat}), 0)`,
      mealCount: sql<number>`COUNT(*)`,
    })
    .from(mealRecords)
    .where(
      and(
        eq(mealRecords.userId, userId),
        gte(mealRecords.recordDate, startOfDay),
        lte(mealRecords.recordDate, endOfDay)
      )
    );

  return result[0];
}

// 健康目标相关查询
export async function createOrUpdateHealthGoal(data: {
  userId: string;
  goalType: string;
  dailyCalories: string;
  dailyProtein: string;
  dailyCarbs: string;
  dailyFat: string;
}) {
  const existing = await db
    .select()
    .from(healthGoals)
    .where(eq(healthGoals.userId, data.userId))
    .limit(1);

  if (existing.length > 0) {
    const [goal] = await db
      .update(healthGoals)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(healthGoals.userId, data.userId))
      .returning();
    return goal;
  } else {
    const [goal] = await db.insert(healthGoals).values(data).returning();
    return goal;
  }
}

export async function getUserHealthGoal(userId: string) {
  const [goal] = await db
    .select()
    .from(healthGoals)
    .where(eq(healthGoals.userId, userId))
    .limit(1);
  return goal;
}