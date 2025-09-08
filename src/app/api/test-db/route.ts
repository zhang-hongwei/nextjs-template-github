import { NextResponse } from "next/server";
import { db } from "@/database";

export async function GET() {
  try {
    // 简单的数据库连接测试
    const result = await db.execute(`SELECT 1 as test`);
    
    return NextResponse.json({
      success: true,
      message: "数据库连接正常",
      data: result.rows[0],
    });
  } catch (error) {
    console.error("Database connection error:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "数据库连接失败",
        details: error instanceof Error ? error.message : "未知错误",
      },
      { status: 500 }
    );
  }
}