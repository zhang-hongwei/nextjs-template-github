import { requirePermissions } from "@/lib/auth/middleware";
import { PERMISSIONS } from "@/lib/auth/permissions";
import { listRoles, createRole } from "@/database/queries/rbac";
import { createApiHandler, successResponse, createdResponse } from "@/lib/api-response";
import { z } from "zod";

const createRoleSchema = z.object({
  name: z.string().min(1, "角色名称不能为空").max(50, "角色名称不能超过50个字符"),
  description: z.string().optional(),
});

/**
 * 获取角色列表
 */
export const GET = createApiHandler(async (request: Request) => {
  // 检查权限
  const error = await requirePermissions(PERMISSIONS.ROLE_VIEW, { returnError: true });
  if (error) return error;

  const roles = await listRoles();

  return successResponse(roles, "获取角色列表成功");
});

/**
 * 创建新角色
 */
export const POST = createApiHandler(async (request: Request) => {
  // 检查权限
  const error = await requirePermissions(PERMISSIONS.ROLE_CREATE, { returnError: true });
  if (error) return error;

  const body = await request.json();
  const validatedData = createRoleSchema.parse(body);

  const role = await createRole({
    name: validatedData.name,
    description: validatedData.description,
    is_system: false, // 用户创建的角色不是系统角色
  });

  return createdResponse(role, "角色创建成功");
});