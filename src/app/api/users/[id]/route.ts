import { auth } from "@/lib/next-auth";
import { userService } from "@/services/user.service";
import { requirePermissions } from "@/lib/auth/middleware";
import { PERMISSIONS } from "@/lib/auth/permissions";
import { createApiHandler, unauthorizedError, fromServiceResponse } from "@/lib/api-response";

/**
 * 获取用户信息
 */
export const GET = createApiHandler(async (
  request: Request,
  { params }: { params: { id: string } }
) => {
  const session = await auth();
  if (!session?.user) {
    return unauthorizedError();
  }

  // 检查权限：查看所有用户需要 USER_VIEW，查看自己不需要
  if (params.id !== session.user.id) {
    const error = await requirePermissions(PERMISSIONS.USER_VIEW, { returnError: true });
    if (error) return error;
  }

  const result = await userService.getById(params.id);
  return fromServiceResponse(result, "获取用户信息成功");
});

/**
 * 更新用户信息
 */
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 检查权限：更新所有用户需要 USER_UPDATE，更新自己需要 USER_UPDATE_OWN
    if (params.id !== session.user.id) {
      const error = await requirePermissions(PERMISSIONS.USER_UPDATE, { returnError: true });
      if (error) return error;
    } else {
      const error = await requirePermissions(PERMISSIONS.USER_UPDATE_OWN, { returnError: true });
      if (error) return error;
    }

    const body = await request.json();
    const result = await userService.update(params.id, body);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: result.code || 400 }
      );
    }

    return NextResponse.json(result.data);
  } catch (error) {
    console.error("Update user error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

/**
 * 删除用户
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    // 检查权限
    const error = await requirePermissions(PERMISSIONS.USER_DELETE, { returnError: true });
    if (error) return error;

    const result = await userService.delete(params.id);

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: result.code || 404 }
      );
    }

    return NextResponse.json(result.data);
  } catch (error) {
    console.error("Delete user error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}