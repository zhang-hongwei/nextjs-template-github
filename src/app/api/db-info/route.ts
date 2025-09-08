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
    
    // 获取最近创建的用户（前5个）
    const recentUsers = await db.execute(`
      SELECT id, email, name, created_at 
      FROM users 
      ORDER BY created_at DESC 
      LIMIT 5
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
        recent_users: recentUsers.rows,
        env_check: {
          database_url_prefix: connectionInfo?.substring(0, 50) + "...",
        }
      },
    });
  } catch (error) {
    console.error("Database info error:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "获取数据库信息失败",
        details: error instanceof Error ? error.message : "未知错误",
      },
      { status: 500 }
    );
  }
}