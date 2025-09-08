import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createOrUpdateHealthGoal,
  getUserHealthGoal,
} from "@/database/queries/mealRecords";

const healthGoalSchema = z.object({
  goalType: z.enum(["lose_weight", "gain_muscle", "maintain"]),
  dailyCalories: z.string(),
  dailyProtein: z.string(),
  dailyCarbs: z.string(),
  dailyFat: z.string(),
});

// GET /api/health-goals - 获取用户健康目标
export async function GET(request: NextRequest) {
  try {
    // 临时使用固定的userId，生产环境需要从session获取
    const userId = "00000000-0000-0000-0000-000000000001";

    const goal = await getUserHealthGoal(userId);

    return NextResponse.json({ data: goal });
  } catch (error) {
    console.error("Error fetching health goal:", error);
    return NextResponse.json(
      { error: "Failed to fetch health goal" },
      { status: 500 }
    );
  }
}

// POST /api/health-goals - 创建或更新健康目标
export async function POST(request: NextRequest) {
  try {
    // 临时使用固定的userId，生产环境需要从session获取
    const userId = "00000000-0000-0000-0000-000000000001";

    const body = await request.json();
    const validatedData = healthGoalSchema.parse(body);

    const goal = await createOrUpdateHealthGoal({
      ...validatedData,
      userId,
    });

    return NextResponse.json({ data: goal });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid request data", details: error.errors },
        { status: 400 }
      );
    }
    console.error("Error creating/updating health goal:", error);
    return NextResponse.json(
      { error: "Failed to create/update health goal" },
      { status: 500 }
    );
  }
}