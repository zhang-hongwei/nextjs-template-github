import { NextResponse } from "next/server";
import { db } from "@/database";

export async function GET() {
  try {
    // 获取数据库连接信息
    const connectionInfo = process.env.DATABASE_URL;
    
    // 提取数据库名称和主机信息
    const urlParts = connectionInfo?.match(/postgresql:\/\/([^:]+):([^@]+)@([^\/]+)\/([^?]+)/);
    const [, username, , host, dbName] = urlParts || [];
    
    // 获取数据库版本信息
    const version = await db.execute(`SELECT version()`);
    
    // 获取当前数据库名称
    const currentDb = await db.execute(`SELECT current_database()`);
    
    // 获取当前用户
    const currentUser = await db.execute(`SELECT current_user`);
    
    // 获取所有表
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
        connection: {
          host: host,
          database: dbName,
          username: username,
        },
        database_info: {
          version: version.rows[0],
          current_database: currentDb.rows[0],
          current_user: currentUser.rows[0],
        },
        tables: tables.rows,
        env_check: {
          database_url_prefix: connectionInfo?.substring(0, 80) + "...",
        }
      },
    });
  } catch (error) {
    console.error("Database connection check error:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "检查数据库连接失败",
        details: error instanceof Error ? error.message : "未知错误",
      },
      { status: 500 }
    );
  }
}