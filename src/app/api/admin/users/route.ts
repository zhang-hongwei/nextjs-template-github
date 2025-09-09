import { NextResponse } from "next/server";
import { userService } from "@/services/user.service";
import { withPermissions } from "@/lib/auth/middleware";
import { PERMISSIONS } from "@/lib/auth/permissions";

/**
 * 管理员用户管理API
 * 演示分层架构的使用
 */

// 使用装饰器模式的权限控制
export const GET = withPermissions(PERMISSIONS.ADMIN_ACCESS)(
  async (request: Request) => {
    try {
      // 解析查询参数
      const { searchParams } = new URL(request.url);
      const page = parseInt(searchParams.get("page") || "1");
      const limit = parseInt(searchParams.get("limit") || "10");
      const search = searchParams.get("search") || undefined;

      // 调用服务层获取用户列表
      const result = await userService.list({ page, limit, search });

      if (!result.success) {
        return NextResponse.json(
          { error: result.error },
          { status: result.code || 500 }
        );
      }

      return NextResponse.json({
        success: true,
        data: result.data,
        message: "获取用户列表成功",
      });
    } catch (error) {
      console.error("Admin get users error:", error);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  }
);

// 使用装饰器模式创建用户
export const POST = withPermissions([PERMISSIONS.USER_CREATE, PERMISSIONS.ADMIN_ACCESS])(
  async (request: Request) => {
    try {
      const body = await request.json();
      
      // 调用服务层创建用户
      const result = await userService.register(body);

      if (!result.success) {
        return NextResponse.json(
          { error: result.error },
          { status: result.code || 400 }
        );
      }

      return NextResponse.json({
        success: true,
        data: result.data,
        message: "用户创建成功",
      }, { status: 201 });
    } catch (error) {
      console.error("Admin create user error:", error);
      return NextResponse.json(
        { error: "Internal server error" },
        { status: 500 }
      );
    }
  }
);