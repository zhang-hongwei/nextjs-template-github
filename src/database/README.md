# 数据库配置文档

## 📁 统一数据库结构

项目现在使用统一的数据库配置，所有数据库相关的代码都在 `src/database/` 目录中。

```
src/database/
├── index.ts              # 主导出文件，统一访问入口
├── client.ts             # 数据库客户端配置
├── clients/              # 不同数据库客户端
│   ├── node.ts          # Node.js PostgreSQL 客户端
│   └── neon.ts          # Neon 云数据库客户端
├── schema/              # 数据库表结构定义
│   ├── index.ts         # Schema 统一导出
│   └── users.ts         # 用户相关表（认证）
├── models/              # 数据模型
│   └── user.ts          # 用户数据模型
├── queries/             # 查询函数
│   └── users.ts         # 用户相关查询
└── migrations/          # 数据库迁移文件
    ├── 0001_add_auth_tables.sql
    └── 0002_update_auth_tables.sql
```

## 🚀 使用方式

### 1. 基本数据库操作

```typescript
// 导入数据库实例和 schema
import { db, users } from "@/database";
import { eq } from "drizzle-orm";

// 查询用户
const user = await db
  .select()
  .from(users)
  .where(eq(users.email, "user@example.com"))
  .limit(1);

// 插入用户  
const newUser = await db
  .insert(users)
  .values({
    email: "user@example.com",
    name: "User Name",
    password: hashedPassword
  })
  .returning();
```

### 2. 在认证系统中使用

```typescript
// NextAuth providers 中
import { db, users } from "@/database";

// 在 API 路由中  
import { db, users } from "@/database";
```

### 3. 兼容性

为了向后兼容，`src/database/index.ts` 同时导出：
- `db` - 数据库实例
- `users`, `sessions`, `accounts` - 认证相关表
- `User`, `NewUser` - 类型定义

这样原来的 `@/db` 引用可以直接改为 `@/database` 而无需修改其他代码。

## 🗄️ 数据库表结构

### 用户表 (users)
支持本地认证和 OAuth 登录的用户数据：

```sql
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email varchar(255) UNIQUE NOT NULL,
  password text,                    -- 可选，OAuth用户可能没有密码
  name varchar(255),
  image text,                       -- 头像
  email_verified timestamp,
  created_at timestamp DEFAULT now() NOT NULL,
  updated_at timestamp DEFAULT now() NOT NULL
);
```

### NextAuth 相关表
- `sessions` - 用户会话
- `accounts` - OAuth 账号关联  
- `verification_tokens` - 验证令牌

## ⚙️ 配置选项

### 数据库驱动
通过环境变量 `DATABASE_DRIVER` 控制：
- `node` - 使用 node-postgres (默认)
- `neon` - 使用 Neon 云数据库

### 环境变量

```env
# 数据库连接
DATABASE_URL="postgresql://postgres:123456@localhost:5432/nextjs_template"
DATABASE_DRIVER="node"

# NextAuth 认证
NEXT_PUBLIC_ENABLE_NEXT_AUTH=true
NEXT_AUTH_SECRET="your-secret-key"
```

## 🔄 数据库迁移

```bash
# 生成迁移文件
pnpm db:generate

# 执行迁移  
pnpm db:migrate

# 查看数据库状态
pnpm db:studio
```

## 📝 Schema 更新

当需要更新数据库结构时：

1. 修改 `src/database/schema/*.ts` 文件
2. 运行 `pnpm db:generate` 生成迁移
3. 运行 `pnpm db:migrate` 应用迁移
4. 更新相关的类型定义和查询

## 🔗 相关文件

- `src/auth.ts` - 认证配置入口
- `src/lib/next-auth/` - NextAuth 配置  
- `drizzle.config.ts` - Drizzle 配置
- `.env` - 环境变量配置