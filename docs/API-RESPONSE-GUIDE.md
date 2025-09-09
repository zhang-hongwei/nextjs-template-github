# 📡 API 响应格式指南

## 统一响应格式

所有API端点现在使用统一的响应格式，确保前端处理的一致性。

### 📋 标准响应结构

```typescript
interface ApiResponse<T = any> {
  success: boolean;      // 操作是否成功
  code: number;          // HTTP状态码
  message: string;       // 响应消息
  data?: T;             // 响应数据（成功时）
  error?: string;       // 错误信息（失败时）
  timestamp: string;    // 响应时间戳
}
```

### ✅ 成功响应示例

#### 基础成功响应
```json
{
  "success": true,
  "code": 200,
  "message": "获取用户信息成功",
  "data": {
    "id": "123",
    "email": "user@example.com",
    "name": "张三"
  },
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 创建成功响应 (201)
```json
{
  "success": true,
  "code": 201,
  "message": "注册成功",
  "data": {
    "id": "124",
    "email": "newuser@example.com",
    "name": "李四"
  },
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 分页响应
```json
{
  "success": true,
  "code": 200,
  "message": "获取用户列表成功",
  "data": {
    "items": [
      {
        "id": "123",
        "email": "user1@example.com",
        "name": "用户1"
      },
      {
        "id": "124", 
        "email": "user2@example.com",
        "name": "用户2"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "totalPages": 3,
      "hasNext": true,
      "hasPrev": false
    }
  },
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### ❌ 错误响应示例

#### 验证错误 (400)
```json
{
  "success": false,
  "code": 400,
  "message": "邮箱格式不正确",
  "error": "邮箱格式不正确",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 未授权 (401)
```json
{
  "success": false,
  "code": 401,
  "message": "Unauthorized",
  "error": "Authentication required",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 权限不足 (403)
```json
{
  "success": false,
  "code": 403,
  "message": "Forbidden",
  "error": "Insufficient permissions",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 资源未找到 (404)
```json
{
  "success": false,
  "code": 404,
  "message": "用户不存在",
  "error": "User not found",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 资源冲突 (409)
```json
{
  "success": false,
  "code": 409,
  "message": "该邮箱已被注册",
  "error": "Email already exists",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

#### 服务器错误 (500)
```json
{
  "success": false,
  "code": 500,
  "message": "Internal server error",
  "error": "Database connection failed",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 🛠️ 使用方法

### 后端开发

#### 导入工具函数
```typescript
import {
  successResponse,
  createdResponse,
  errorResponse,
  validationError,
  unauthorizedError,
  forbiddenError,
  notFoundError,
  conflictError,
  serverError,
  paginatedResponse,
  fromServiceResponse,
  createApiHandler
} from '@/lib/api-response';
```

#### 基础使用
```typescript
// 成功响应
export const GET = createApiHandler(async (request: Request) => {
  const data = await getUserData();
  return successResponse(data, "获取用户成功");
});

// 创建响应
export const POST = createApiHandler(async (request: Request) => {
  const user = await createUser(body);
  return createdResponse(user, "用户创建成功");
});

// 错误响应
export const DELETE = createApiHandler(async (request: Request) => {
  const exists = await checkUserExists(id);
  if (!exists) {
    return notFoundError("用户不存在");
  }
  // ... 删除逻辑
});
```

#### 从Service响应转换
```typescript
export const POST = createApiHandler(async (request: Request) => {
  const body = await request.json();
  const result = await userService.register(body);
  
  // 自动转换Service响应为API响应
  return fromServiceResponse(result, "注册成功", 201);
});
```

#### 分页响应
```typescript
export const GET = createApiHandler(async (request: Request) => {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  
  const result = await userService.list({ page, limit });
  const { users, total } = result.data;
  
  return paginatedResponse(users, page, limit, total, "获取用户列表成功");
});
```

#### 自动错误处理
```typescript
// createApiHandler 自动处理常见异常
export const POST = createApiHandler(async (request: Request) => {
  const body = await request.json();
  
  // Zod验证错误自动转换为400响应
  const validatedData = schema.parse(body);
  
  // 数据库唯一约束错误自动转换为409响应
  const user = await createUser(validatedData);
  
  return createdResponse(user, "用户创建成功");
});
```

### 前端使用

#### TypeScript类型定义
```typescript
interface ApiResponse<T = any> {
  success: boolean;
  code: number;
  message: string;
  data?: T;
  error?: string;
  timestamp: string;
}

interface PaginatedResponse<T = any> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}
```

#### 请求处理
```typescript
// 基础请求
async function getUser(id: string) {
  const response = await fetch(`/api/users/${id}`);
  const result: ApiResponse<User> = await response.json();
  
  if (result.success) {
    return result.data;
  } else {
    throw new Error(result.error || result.message);
  }
}

// 分页请求
async function getUsers(page: number = 1, limit: number = 10) {
  const response = await fetch(`/api/users?page=${page}&limit=${limit}`);
  const result: ApiResponse<PaginatedResponse<User>> = await response.json();
  
  if (result.success) {
    return result.data;
  } else {
    throw new Error(result.error || result.message);
  }
}

// 创建请求
async function createUser(userData: CreateUserData) {
  const response = await fetch('/api/users', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  
  const result: ApiResponse<User> = await response.json();
  
  if (!result.success) {
    throw new Error(result.error || result.message);
  }
  
  return result.data;
}
```

#### React Hook 示例
```typescript
function useUsers(page: number = 1, limit: number = 10) {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  useEffect(() => {
    setLoading(true);
    setError(null);
    
    fetch(`/api/users?page=${page}&limit=${limit}`)
      .then(res => res.json())
      .then((result: ApiResponse<PaginatedResponse<User>>) => {
        if (result.success && result.data) {
          setUsers(result.data.items);
          setPagination(result.data.pagination);
        } else {
          setError(result.error || result.message);
        }
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [page, limit]);
  
  return { users, pagination, loading, error };
}
```

## 📊 对比

### 重构前 (不统一)
```typescript
// 不同的响应格式
return NextResponse.json(userData);                    // 直接返回数据
return NextResponse.json({ error: "Error message" }); // 简单错误
return NextResponse.json({ success: true, data: {} }); // 部分格式
```

### 重构后 (统一)
```typescript
// 统一的响应格式
return successResponse(userData, "获取成功");
return errorResponse("错误信息", 400);
return fromServiceResponse(result);
```

## 🎯 最佳实践

1. **总是使用统一工具函数**，不要直接使用 NextResponse.json()
2. **提供有意义的消息**，帮助前端用户理解操作结果
3. **正确使用HTTP状态码**，便于RESTful API标准
4. **利用自动错误处理**，减少重复的try-catch代码
5. **为分页数据使用专用响应格式**，提供完整的分页信息

这种统一的响应格式让API更加专业、易用，也为前端开发提供了一致的处理体验。