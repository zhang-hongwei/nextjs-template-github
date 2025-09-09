import { NextResponse } from "next/server";
import { requirePermissions } from "@/lib/auth/middleware";
import { PERMISSIONS } from "@/lib/auth/permissions";
import { getUserRoles, assignRoleToUser, removeRoleFromUser } from "@/database/queries/rbac";
import { getRoleById } from "@/database/queries/rbac";
import { z } from "zod";

const assignRoleSchema = z.object({
  roleId: z.string().uuid("角色ID格式不正确"),
});

const removeRoleSchema = z.object({
  roleId: z.string().uuid("角色ID格式不正确"),
});

/**
 * 获取用户角色列表
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 检查权限
    const error = await requirePermissions(PERMISSIONS.ROLE_VIEW, { returnError: true });
    if (error) return error;

    const roles = await getUserRoles(params.id);

    return NextResponse.json({
      success: true,
      data: roles,
    });
  } catch (error) {
    console.error("Get user roles error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * 分配角色给用户
 */
export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 检查权限
    const error = await requirePermissions(PERMISSIONS.ROLE_ASSIGN, { returnError: true });
    if (error) return error;

    const body = await request.json();
    const validatedData = assignRoleSchema.parse(body);

    // 检查角色是否存在
    const role = await getRoleById(validatedData.roleId);
    if (!role) {
      return NextResponse.json(
        { error: "角色不存在" },
        { status: 404 }
      );
    }

    // 分配角色
    await assignRoleToUser(params.id, validatedData.roleId);

    return NextResponse.json({
      success: true,
      data: { message: "角色分配成功" },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0]?.message || "数据验证失败" },
        { status: 400 }
      );
    }

    console.error("Assign role error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * 移除用户角色
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 检查权限
    const error = await requirePermissions(PERMISSIONS.ROLE_ASSIGN, { returnError: true });
    if (error) return error;

    const body = await request.json();
    const validatedData = removeRoleSchema.parse(body);

    // 移除角色
    await removeRoleFromUser(params.id, validatedData.roleId);

    return NextResponse.json({
      success: true,
      data: { message: "角色移除成功" },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0]?.message || "数据验证失败" },
        { status: 400 }
      );
    }

    console.error("Remove role error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}