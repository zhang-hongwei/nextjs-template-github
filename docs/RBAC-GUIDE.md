# RBAC 权限系统使用指南

## 📋 目录

- [系统概述](#系统概述)
- [快速开始](#快速开始)
- [核心概念](#核心概念)
- [使用方法](#使用方法)
- [API参考](#api参考)
- [最佳实践](#最佳实践)

## 系统概述

本项目实现了完整的RBAC（基于角色的访问控制）权限系统，支持：

- ✅ 用户-角色-权限三层架构
- ✅ 细粒度权限控制
- ✅ 资源级权限（可选）
- ✅ 前后端权限校验
- ✅ 权限缓存机制
- ✅ 审计日志（可选）

## 快速开始

### 1. 环境配置

```bash
# 复制环境变量模板
cp .env.template .env.local

# 编辑 .env.local，设置必要的环境变量
```

### 2. 数据库初始化

```bash
# 运行数据库迁移
pnpm db:push

# 初始化种子数据（创建默认角色和权限）
pnpm db:seed

# 或一次性完成
pnpm db:setup
```

### 3. 默认角色

系统预设了以下角色：

| 角色 | 说明 | 权限范围 |
|------|------|----------|
| super_admin | 超级管理员 | 所有权限 |
| admin | 管理员 | 用户管理、角色管理等 |
| user | 普通用户 | 个人信息管理 |
| guest | 访客 | 只读权限 |

## 核心概念

### 权限代码格式

权限代码采用 `resource:action[:modifier]` 格式：

- `user:view` - 查看用户
- `user:create` - 创建用户
- `user:update:own` - 更新自己的信息

### 权限通配符

- `*` - 所有权限
- `user:*` - 用户相关的所有权限
- `*:view` - 所有资源的查看权限

## 使用方法

### 后端权限控制

#### 1. API路由保护

```typescript
// app/api/admin/route.ts
import { withPermissions } from '@/lib/auth/middleware';
import { PERMISSIONS } from '@/lib/auth/permissions';

// 方法1：装饰器模式
export const GET = withPermissions(PERMISSIONS.ADMIN_ACCESS)(
  async (request: Request) => {
    // 你的业务逻辑
    return Response.json({ data: 'admin data' });
  }
);

// 方法2：函数式
import { requirePermissions } from '@/lib/auth/middleware';

export async function POST(request: Request) {
  // 检查权限
  await requirePermissions([PERMISSIONS.USER_CREATE]);
  
  // 业务逻辑
  return Response.json({ success: true });
}
```

#### 2. 获取用户权限

```typescript
import { getUserPermissions } from '@/database/queries/rbac';
import { auth } from '@/lib/next-auth';

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }
  
  const permissions = await getUserPermissions(session.user.id);
  return Response.json({ permissions });
}
```

#### 3. 资源级权限

```typescript
import { checkUserPermission } from '@/database/queries/rbac';

// 检查用户是否可以编辑特定文档
const canEdit = await checkUserPermission(
  userId,
  'document:edit',
  'document',  // 资源类型
  documentId    // 资源ID
);
```

### 前端权限控制

#### 1. 使用权限Hook

```tsx
import { usePermissions } from '@/hooks/usePermissions';

function MyComponent() {
  const { permissions, hasPermission, loading } = usePermissions();
  
  if (loading) return <div>Loading...</div>;
  
  const canCreateUser = hasPermission('user:create');
  
  return (
    <div>
      {canCreateUser && (
        <button>创建用户</button>
      )}
    </div>
  );
}
```

#### 2. 权限门组件

```tsx
import { Can, Cannot } from '@/components/auth/PermissionGate';

function AdminPanel() {
  return (
    <>
      {/* 有权限时显示 */}
      <Can permission="admin:access">
        <AdminDashboard />
      </Can>
      
      {/* 有权限时显示，否则显示fallback */}
      <Can permission="user:delete" fallback={<div>权限不足</div>}>
        <DeleteButton />
      </Can>
      
      {/* 没有权限时显示 */}
      <Cannot permission="admin:super">
        <div>您不是超级管理员</div>
      </Cannot>
      
      {/* 检查多个权限（全部满足） */}
      <Can permission={['user:create', 'user:update']} requireAll>
        <UserForm />
      </Can>
    </>
  );
}
```

#### 3. 受保护路由

```tsx
import { ProtectedRoute } from '@/components/auth/PermissionGate';

export default function AdminPage() {
  return (
    <ProtectedRoute 
      permission="admin:access"
      redirectTo="/signin"
      fallback={<div>权限不足</div>}
    >
      <AdminContent />
    </ProtectedRoute>
  );
}
```

## API参考

### 角色管理

```typescript
// 创建角色
await createRole({
  name: 'editor',
  description: '编辑者',
  is_system: false
});

// 分配角色给用户
await assignRoleToUser(userId, roleId, assignedById);

// 获取用户角色
const roles = await getUserRoles(userId);
```

### 权限管理

```typescript
// 创建权限
await createPermission({
  code: 'post:publish',
  name: '发布文章',
  resource: 'post',
  action: 'publish'
});

// 分配权限给角色
await assignPermissionToRole(roleId, permissionId);

// 直接授予用户权限
await grantPermissionToUser(userId, permissionId);
```

### 权限检查

```typescript
import { hasPermission } from '@/lib/auth/permissions';

// 基础权限检查
const canView = hasPermission(userPermissions, 'user:view');

// 检查多个权限（任一满足）
const canModify = hasPermission(
  userPermissions, 
  ['user:update', 'user:delete']
);

// 检查多个权限（全部满足）
const canManage = hasPermission(
  userPermissions,
  ['user:create', 'user:update', 'user:delete'],
  { requireAll: true }
);

// 检查所有权
const canEditOwn = hasPermission(
  userPermissions,
  'document:edit',
  {
    checkOwnership: true,
    ownerId: documentOwnerId,
    userId: currentUserId
  }
);
```

## 最佳实践

### 1. 权限命名规范

- 使用小写字母和冒号分隔
- 格式：`resource:action[:modifier]`
- 示例：`user:create`, `post:edit:own`

### 2. 角色设计原则

- 最小权限原则：只授予必要的权限
- 角色分离：避免权限过度集中
- 层级清晰：建立合理的角色继承关系

### 3. 性能优化

- 使用权限缓存减少数据库查询
- 批量检查权限而非逐个检查
- 前端缓存权限结果

### 4. 安全建议

- 后端始终进行权限验证
- 不要仅依赖前端权限控制
- 定期审计权限分配
- 记录敏感操作日志

### 5. 扩展建议

#### 添加新权限

1. 在 `src/config/permissions.config.ts` 中定义：

```typescript
export const CUSTOM_PERMISSIONS = {
  ARTICLE_PUBLISH: 'article:publish',
  ARTICLE_REVIEW: 'article:review',
};
```

2. 运行种子数据更新：

```bash
pnpm db:seed
```

#### 添加新角色

```typescript
export const CUSTOM_ROLES = {
  REVIEWER: {
    name: 'reviewer',
    description: '审核员',
    permissions: [
      PERMISSIONS.USER_VIEW,
      CUSTOM_PERMISSIONS.ARTICLE_REVIEW,
    ],
  },
};
```

## 故障排查

### 常见问题

1. **权限不生效**
   - 检查用户是否已分配角色
   - 验证角色是否包含所需权限
   - 清除权限缓存

2. **无法访问管理页面**
   - 确认环境变量 `NEXT_PUBLIC_ENABLE_RBAC=true`
   - 检查用户是否有 `admin:access` 权限

3. **种子数据失败**
   - 确保数据库连接正常
   - 检查是否已运行迁移
   - 查看错误日志

## 相关文件

- `/src/lib/auth/permissions.ts` - 权限定义
- `/src/lib/auth/middleware.ts` - 中间件
- `/src/database/queries/rbac.ts` - 数据库查询
- `/src/components/auth/PermissionGate.tsx` - UI组件
- `/src/hooks/usePermissions.ts` - React Hook
- `/src/config/permissions.config.ts` - 配置文件