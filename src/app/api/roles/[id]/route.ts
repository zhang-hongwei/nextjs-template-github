import { NextResponse } from "next/server";
import { requirePermissions } from "@/lib/auth/middleware";
import { PERMISSIONS } from "@/lib/auth/permissions";
import { getRoleById, updateRole, deleteRole } from "@/database/queries/rbac";
import { z } from "zod";

const updateRoleSchema = z.object({
  name: z.string().min(1, "角色名称不能为空").max(50, "角色名称不能超过50个字符").optional(),
  description: z.string().optional(),
});

/**
 * 获取角色详情
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 检查权限
    const error = await requirePermissions(PERMISSIONS.ROLE_VIEW, { returnError: true });
    if (error) return error;

    const role = await getRoleById(params.id);

    if (!role) {
      return NextResponse.json(
        { error: "角色不存在" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: role,
    });
  } catch (error) {
    console.error("Get role error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * 更新角色信息
 */
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 检查权限
    const error = await requirePermissions(PERMISSIONS.ROLE_UPDATE, { returnError: true });
    if (error) return error;

    // 检查角色是否存在
    const existingRole = await getRoleById(params.id);
    if (!existingRole) {
      return NextResponse.json(
        { error: "角色不存在" },
        { status: 404 }
      );
    }

    // 检查是否为系统角色
    if (existingRole.is_system) {
      return NextResponse.json(
        { error: "不能修改系统角色" },
        { status: 403 }
      );
    }

    const body = await request.json();
    const validatedData = updateRoleSchema.parse(body);

    const updatedRole = await updateRole(params.id, validatedData);

    if (!updatedRole) {
      return NextResponse.json(
        { error: "更新失败" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedRole,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0]?.message || "数据验证失败" },
        { status: 400 }
      );
    }

    console.error("Update role error:", error);
    
    // 处理重复名称错误
    if (error instanceof Error && error.message.includes('unique')) {
      return NextResponse.json(
        { error: "角色名称已存在" },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * 删除角色
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 检查权限
    const error = await requirePermissions(PERMISSIONS.ROLE_DELETE, { returnError: true });
    if (error) return error;

    // 检查角色是否存在
    const role = await getRoleById(params.id);
    if (!role) {
      return NextResponse.json(
        { error: "角色不存在" },
        { status: 404 }
      );
    }

    // 删除角色
    await deleteRole(params.id);

    return NextResponse.json({
      success: true,
      data: { message: "角色删除成功" },
    });
  } catch (error) {
    console.error("Delete role error:", error);
    
    // 处理系统角色删除错误
    if (error instanceof Error && error.message.includes('system role')) {
      return NextResponse.json(
        { error: "不能删除系统角色" },
        { status: 403 }
      );
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}