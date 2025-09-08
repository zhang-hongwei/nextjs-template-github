import { NextResponse } from "next/server";
import { db } from "@/database";

export async function GET() {
  try {
    // 检查users表的结构
    const usersColumns = await db.execute(`
      SELECT column_name, data_type 
      FROM information_schema.columns 
      WHERE table_name = 'users'
      ORDER BY ordinal_position;
    `);
    
    // 检查其他表
    const tables = await db.execute(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_type = 'BASE TABLE'
      ORDER BY table_name;
    `);
    
    return NextResponse.json({
      success: true,
      data: {
        users_columns: usersColumns.rows,
        all_tables: tables.rows,
      },
    });
  } catch (error) {
    console.error("Database structure check error:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "检查数据库结构失败",
        details: error instanceof Error ? error.message : "未知错误",
      },
      { status: 500 }
    );
  }
}