import { NextRequest, NextResponse } from "next/server";
import { getDailyNutritionStats } from "@/database/queries/mealRecords";

// GET /api/nutrition-stats - 获取每日营养统计
export async function GET(request: NextRequest) {
  try {
    // 临时使用固定的userId，生产环境需要从session获取
    const userId = "00000000-0000-0000-0000-000000000001";

    const searchParams = request.nextUrl.searchParams;
    const dateParam = searchParams.get("date");
    const date = dateParam ? new Date(dateParam) : new Date();

    const stats = await getDailyNutritionStats(userId, date);

    return NextResponse.json({ data: stats });
  } catch (error) {
    console.error("Error fetching nutrition stats:", error);
    return NextResponse.json(
      { error: "Failed to fetch nutrition stats" },
      { status: 500 }
    );
  }
}