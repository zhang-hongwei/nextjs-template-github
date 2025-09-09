# 🏗️ 项目架构设计

## 分层架构概述

本项目采用 **三层架构** 设计，实现关注点分离，提高代码的可维护性和可测试性。

```
┌─────────────────────────────────────┐
│       Presentation Layer            │
│    (Route Handlers / Pages)         │
├─────────────────────────────────────┤
│        Business Logic Layer         │
│          (Services)                 │
├─────────────────────────────────────┤
│      Data Access Layer              │
│       (Repositories)                │
├─────────────────────────────────────┤
│         Database                    │
│     (PostgreSQL + Drizzle)          │
└─────────────────────────────────────┘
```

## 📁 目录结构

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API路由（控制器层）
│   │   ├── register/      # 注册接口
│   │   ├── users/         # 用户管理接口
│   │   └── auth/          # 认证相关接口
│   └── (pages)/           # 页面组件
│
├── services/              # 业务逻辑层
│   ├── user.service.ts    # 用户服务
│   ├── auth.service.ts    # 认证服务
│   └── ...                # 其他业务服务
│
├── repositories/          # 数据访问层
│   ├── user.repository.ts # 用户仓库
│   ├── role.repository.ts # 角色仓库
│   └── ...                # 其他数据仓库
│
├── database/              # 数据库配置
│   ├── schema/            # 表结构定义
│   ├── queries/           # 复杂查询（可选）
│   ├── migrations/        # 数据库迁移
│   └── client.ts          # 数据库连接
│
├── lib/                   # 工具库
│   ├── auth/              # 认证授权
│   └── utils/             # 通用工具
│
└── config/                # 配置文件
    └── permissions.config.ts
```

## 各层职责

### 1️⃣ 表现层 (Route Handlers)

**位置**: `src/app/api/**`

**职责**:
- ✅ 接收HTTP请求
- ✅ 基本参数验证
- ✅ 调用服务层
- ✅ 返回HTTP响应
- ✅ 处理HTTP状态码

**不应该**:
- ❌ 包含业务逻辑
- ❌ 直接操作数据库
- ❌ 处理复杂验证

**示例**:
```typescript
// src/app/api/register/route.ts
export async function POST(request: Request) {
  const body = await request.json();
  const result = await userService.register(body);
  
  if (!result.success) {
    return NextResponse.json(
      { error: result.error },
      { status: result.code }
    );
  }
  
  return NextResponse.json(result.data, { status: 201 });
}
```

### 2️⃣ 业务逻辑层 (Services)

**位置**: `src/services/**`

**职责**:
- ✅ 业务规则实现
- ✅ 数据验证（Zod）
- ✅ 调用多个仓库
- ✅ 事务协调
- ✅ 错误处理
- ✅ 返回统一格式

**不应该**:
- ❌ 处理HTTP请求/响应
- ❌ 包含SQL查询
- ❌ 依赖特定框架

**示例**:
```typescript
// src/services/user.service.ts
class UserService {
  async register(data: RegisterDto): Promise<ServiceResponse> {
    // 1. 验证数据
    const validated = registerSchema.parse(data);
    
    // 2. 业务逻辑
    const exists = await userRepository.findByEmail(validated.email);
    if (exists) {
      return { success: false, error: '邮箱已注册' };
    }
    
    // 3. 加密密码
    const hashedPassword = await bcrypt.hash(validated.password, 10);
    
    // 4. 创建用户
    const user = await userRepository.create({
      ...validated,
      password: hashedPassword
    });
    
    // 5. 分配默认角色
    await roleRepository.assignToUser(user.id, 'user');
    
    return { success: true, data: user };
  }
}
```

### 3️⃣ 数据访问层 (Repositories)

**位置**: `src/repositories/**`

**职责**:
- ✅ 数据库CRUD操作
- ✅ 查询构建
- ✅ 数据映射
- ✅ 缓存管理（如果有）
- ✅ 事务处理

**不应该**:
- ❌ 包含业务逻辑
- ❌ 数据验证
- ❌ 错误消息处理

**示例**:
```typescript
// src/repositories/user.repository.ts
class UserRepository {
  async findByEmail(email: string): Promise<User | null> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    
    return user ?? null;
  }
  
  async create(data: NewUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(data)
      .returning();
    
    return user;
  }
}
```

## 🔄 数据流

```
用户请求
   ↓
Route Handler (解析请求)
   ↓
Service (业务逻辑)
   ↓
Repository (数据库操作)
   ↓
Database
   ↓
Repository (返回数据)
   ↓
Service (处理结果)
   ↓
Route Handler (返回响应)
   ↓
用户响应
```

## 📋 最佳实践

### 1. 统一响应格式

```typescript
interface ServiceResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  code?: number;
}
```

### 2. 错误处理

```typescript
// Service层处理业务错误
if (!user) {
  return {
    success: false,
    error: '用户不存在',
    code: 404
  };
}

// Route层处理HTTP错误
if (!result.success) {
  return NextResponse.json(
    { error: result.error },
    { status: result.code || 400 }
  );
}
```

### 3. 依赖注入（可选）

```typescript
// 使用类和构造函数注入
class UserService {
  constructor(
    private userRepo: UserRepository,
    private roleRepo: RoleRepository
  ) {}
}

// 或使用单例模式
export const userService = new UserService();
```

### 4. 事务处理

```typescript
// Repository层提供事务支持
async createWithRoles(userData: NewUser, roleIds: string[]) {
  return await db.transaction(async (tx) => {
    const user = await tx.insert(users).values(userData).returning();
    
    for (const roleId of roleIds) {
      await tx.insert(userRoles).values({
        user_id: user.id,
        role_id: roleId
      });
    }
    
    return user;
  });
}
```

## 🧪 测试策略

### 单元测试

```typescript
// 测试Service层（模拟Repository）
describe('UserService', () => {
  it('should register user', async () => {
    const mockRepo = {
      findByEmail: jest.fn().mockResolvedValue(null),
      create: jest.fn().mockResolvedValue({ id: '1', email: 'test@example.com' })
    };
    
    const service = new UserService(mockRepo);
    const result = await service.register({
      email: 'test@example.com',
      password: '123456'
    });
    
    expect(result.success).toBe(true);
    expect(mockRepo.create).toHaveBeenCalled();
  });
});
```

### 集成测试

```typescript
// 测试完整流程
describe('POST /api/register', () => {
  it('should create new user', async () => {
    const response = await fetch('/api/register', {
      method: 'POST',
      body: JSON.stringify({
        email: 'test@example.com',
        password: '123456'
      })
    });
    
    expect(response.status).toBe(201);
    const data = await response.json();
    expect(data.data.email).toBe('test@example.com');
  });
});
```

## 🚀 扩展性

### 添加新功能

1. **创建Repository** - 数据库操作
2. **创建Service** - 业务逻辑
3. **创建Route Handler** - HTTP接口
4. **添加权限控制** - 如需要
5. **编写测试** - 单元和集成测试

### 切换数据库

只需修改Repository层，Service和Route层无需改动：

```typescript
// 从 Drizzle 切换到 Prisma
class UserRepository {
  async findByEmail(email: string) {
    // 之前: Drizzle
    // return db.select().from(users).where(eq(users.email, email));
    
    // 现在: Prisma
    return prisma.user.findUnique({ where: { email } });
  }
}
```

## 📊 性能优化

### 1. 缓存策略

```typescript
class UserRepository {
  private cache = new Map();
  
  async findById(id: string) {
    if (this.cache.has(id)) {
      return this.cache.get(id);
    }
    
    const user = await db.select().from(users).where(eq(users.id, id));
    this.cache.set(id, user);
    return user;
  }
}
```

### 2. 查询优化

```typescript
// 使用 select 只查询需要的字段
async getUserList() {
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email
    })
    .from(users);
}
```

### 3. 批量操作

```typescript
// 批量创建
async createMany(usersData: NewUser[]) {
  return db.insert(users).values(usersData).returning();
}
```

## 🔒 安全考虑

1. **输入验证** - Service层使用Zod
2. **SQL注入防护** - 使用ORM参数化查询
3. **权限控制** - 中间件层验证
4. **敏感数据** - 不返回密码等字段
5. **错误信息** - 生产环境不暴露详细错误

## 总结

这种分层架构带来的好处：

- ✅ **关注点分离** - 每层职责明确
- ✅ **可测试性** - 易于单元测试
- ✅ **可维护性** - 代码组织清晰
- ✅ **可扩展性** - 易于添加新功能
- ✅ **可替换性** - 可以替换任何一层的实现

适用场景：
- 中大型项目
- 团队协作开发
- 需要长期维护的项目
- 有复杂业务逻辑的应用