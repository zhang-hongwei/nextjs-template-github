import { userService } from "@/services/user.service";
import { requirePermissions } from "@/lib/auth/middleware";
import { PERMISSIONS } from "@/lib/auth/permissions";
import { createApiHandler, paginatedResponse, fromServiceResponse } from "@/lib/api-response";

/**
 * 获取用户列表
 */
export const GET = createApiHandler(async (request: Request) => {
  // 检查权限
  const error = await requirePermissions(PERMISSIONS.USER_VIEW, { returnError: true });
  if (error) return error;

  // 解析查询参数
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const search = searchParams.get("search") || undefined;

  const result = await userService.list({ page, limit, search });

  if (!result.success) {
    return fromServiceResponse(result);
  }

  // 使用分页响应格式
  const { users, total } = result.data;
  return paginatedResponse(users, page, limit, total, "获取用户列表成功");
});