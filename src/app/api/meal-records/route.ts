import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createMealRecord,
  getUserMealRecords,
  getMealRecordsByDateRange,
} from "@/database/queries/mealRecords";

const createMealRecordSchema = z.object({
  imageUrl: z.string().url(),
  thumbnailUrl: z.string().url().optional(),
  mealType: z.enum(["breakfast", "lunch", "dinner", "snack"]),
  description: z.string().optional(),
  location: z.string().optional(),
  rating: z.number().min(0).max(5).optional(),
  calories: z.string().optional(),
  protein: z.string().optional(),
  carbs: z.string().optional(),
  fat: z.string().optional(),
  tags: z.array(z.string()).optional(),
  isPublic: z.number().min(0).max(1).optional(),
  recordDate: z.string().datetime().optional(),
});

// GET /api/meal-records - 获取饮食记录列表
export async function GET(request: NextRequest) {
  try {
    console.log('🔍 开始获取meal records...');
    
    // 临时使用固定的userId，生产环境需要从session获取
    const userId = "00000000-0000-0000-0000-000000000001";

    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = parseInt(searchParams.get("offset") || "0");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    console.log('📊 查询参数:', { userId, limit, offset, startDate, endDate });

    let records;
    if (startDate && endDate) {
      console.log('📅 查询日期范围数据...');
      records = await getMealRecordsByDateRange(
        userId,
        new Date(startDate),
        new Date(endDate)
      );
    } else {
      console.log('📋 查询用户记录列表...');
      records = await getUserMealRecords(userId, limit, offset);
    }

    console.log('✅ 查询完成，记录数:', records?.length || 0);
    return NextResponse.json({ data: records });
  } catch (error) {
    console.error("Error fetching meal records:", error);
    return NextResponse.json(
      { error: "Failed to fetch meal records" },
      { status: 500 }
    );
  }
}

// POST /api/meal-records - 创建新的饮食记录
export async function POST(request: NextRequest) {
  try {
    // 临时使用固定的userId，生产环境需要从session获取
    const userId = "00000000-0000-0000-0000-000000000001";

    const body = await request.json();
    const validatedData = createMealRecordSchema.parse(body);

    const record = await createMealRecord({
      ...validatedData,
      userId,
      recordDate: validatedData.recordDate
        ? new Date(validatedData.recordDate)
        : new Date(),
    });

    return NextResponse.json({ data: record }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error creating meal record:", error);
    return NextResponse.json(
      { error: "Failed to create meal record" },
      { status: 500 }
    );
  }
}