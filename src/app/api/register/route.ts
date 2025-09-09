import { userService } from "@/services/user.service";
import { createApiHandler, fromServiceResponse } from "@/lib/api-response";

/**
 * 用户注册 API
 * 
 * 职责：
 * 1. 接收HTTP请求
 * 2. 调用服务层处理业务逻辑
 * 3. 返回HTTP响应
 * 
 * 不处理：
 * - 业务逻辑（交给service）
 * - 数据库操作（交给repository）
 */
export const POST = createApiHandler(async (request: Request) => {
  // 1. 解析请求体
  const body = await request.json();
  
  // 2. 调用服务层处理注册逻辑
  const result = await userService.register(body);
  
  // 3. 统一响应格式
  return fromServiceResponse(result, "注册成功", 201);
});