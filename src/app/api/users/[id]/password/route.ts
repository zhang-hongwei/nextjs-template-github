import { NextResponse } from "next/server";
import { auth } from "@/lib/next-auth";
import { userService } from "@/services/user.service";
import { z } from "zod";

const changePasswordSchema = z.object({
  oldPassword: z.string().min(1, "原密码不能为空"),
  newPassword: z.string().min(6, "新密码至少6位"),
  confirmPassword: z.string().min(1, "确认密码不能为空"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "两次输入的密码不一致",
  path: ["confirmPassword"],
});

/**
 * 修改用户密码
 */
export async function POST(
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

    // 只能修改自己的密码
    if (params.id !== session.user.id) {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const body = await request.json();
    
    // 验证输入
    const validatedData = changePasswordSchema.parse(body);
    
    // 调用服务层修改密码
    const result = await userService.changePassword(
      params.id,
      validatedData.oldPassword,
      validatedData.newPassword
    );

    if (!result.success) {
      return NextResponse.json(
        { error: result.error },
        { status: result.code || 400 }
      );
    }

    return NextResponse.json(result.data);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0]?.message || "数据验证失败" },
        { status: 400 }
      );
    }

    console.error("Change password error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}