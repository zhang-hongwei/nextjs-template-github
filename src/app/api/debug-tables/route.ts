import { NextResponse } from "next/server";
import { db } from "@/database";

export async function GET() {
  try {
    // 尝试查询用户表数据
    const users = await db.execute(`SELECT COUNT(*) as user_count FROM users`);
    
    // 尝试查询所有表的行数
    const tableQueries = [
      'SELECT COUNT(*) as count FROM users',
      'SELECT COUNT(*) as count FROM health_goals',
      'SELECT COUNT(*) as count FROM meal_records',
    ];
    
    const results = await Promise.allSettled(
      tableQueries.map(query => db.execute(query))
    );
    
    return NextResponse.json({
      success: true,
      data: {
        users_count: users.rows[0],
        table_results: results.map((result, index) => ({
          table: ['users', 'health_goals', 'meal_records'][index],
          status: result.status,
          count: result.status === 'fulfilled' ? result.value.rows[0] : null,
          error: result.status === 'rejected' ? result.reason.message : null,
        })),
      },
    });
  } catch (error) {
    console.error("Debug tables error:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "调试表失败",
        details: error instanceof Error ? error.message : "未知错误",
      },
      { status: 500 }
    );
  }
}