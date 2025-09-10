# 📚 Next.js Middleware 中间件文档

## 🎯 概述

`middleware.ts` 是 Next.js 的中间件文件，在每个请求到达路由处理器之前执行。它提供了强大的请求拦截和处理能力。

## 🚀 功能特性

### 1. 🔐 身份验证保护
- 自动检查用户登录状态
- 保护需要认证的路由
- 未登录用户自动重定向到登录页

### 2. 🛡️ 路由访问控制
- 公开路由：无需认证直接访问
- 保护路由：需要登录才能访问
- 管理员路由：需要管理员权限

### 3. 📝 请求日志记录
- 开发环境自动记录请求信息
- 包含：请求方法、路径、IP、User-Agent
- 方便调试和监控

### 4. 🌐 CORS 处理
- 开发环境支持跨域请求
- 自动处理 OPTIONS 预检请求
- 生产环境可配置特定域名

### 5. 🛡️ 安全头添加
- 自动添加安全相关的 HTTP 头
- 防止 XSS、点击劫持等攻击
- 生产环境启用更严格的 CSP

## 📋 路由配置

### 🌍 公开路由（无需认证）
```typescript
const publicRoutes = [
  '/',                    // 首页
  '/auth/signin',         // 登录页
  '/auth/signup',         // 注册页
  '/auth/forgot-password', // 忘记密码
  '/api/auth',           // 认证 API
  '/api/upload-image',   // 图片上传 API
  '/api/upload-simple',  // 简单上传 API
  '/api/upload-base64',  // Base64 上传 API
];
```

### 🔐 保护路由（需要登录）
```typescript
const protectedRoutes = [
  '/dashboard',    // 仪表板
  '/profile',      // 个人资料
  '/settings',     // 设置页面
  '/meals',        // 餐食记录
  '/api/protected', // 保护的 API
];
```

### 👨‍💼 管理员路由（需要管理员权限）
```typescript
const adminRoutes = [
  '/admin',      // 管理员面板
  '/api/admin',  // 管理员 API
];
```

## 🔧 配置说明

### 匹配规则
```typescript
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
```

**排除的路径：**
- `_next/static/*` - Next.js 静态资源
- `_next/image/*` - Next.js 图像优化
- `favicon.ico` - 网站图标
- `*.svg|png|jpg|jpeg|gif|webp` - 静态图片文件

## 📊 安全头配置

### 基础安全头（所有环境）
```typescript
'X-Content-Type-Options': 'nosniff'                    // 防止 MIME 类型嗅探
'X-Frame-Options': 'DENY'                              // 防止点击劫持
'X-XSS-Protection': '1; mode=block'                    // XSS 保护
'Referrer-Policy': 'strict-origin-when-cross-origin'   // 控制 Referer 头
```

### 生产环境额外安全头
```typescript
'Strict-Transport-Security': 'max-age=31536000; includeSubDomains'  // 强制 HTTPS
'Content-Security-Policy': '...'                                     // 内容安全策略
```

### 开发环境 CORS 头
```typescript
'Access-Control-Allow-Origin': '*'                                   // 允许所有来源
'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'    // 允许的方法
'Access-Control-Allow-Headers': 'Content-Type, Authorization'        // 允许的头部
```

## 🔄 工作流程

### 1. 请求到达
```mermaid
graph TD
    A[用户请求] --> B[Middleware 拦截]
    B --> C{是静态资源?}
    C -->|是| D[直接通过]
    C -->|否| E[执行中间件逻辑]
```

### 2. 身份验证流程
```mermaid
graph TD
    A[检查路径] --> B{公开路由?}
    B -->|是| C[直接通过]
    B -->|否| D[检查登录状态]
    D --> E{已登录?}
    E -->|是| F[检查权限]
    E -->|否| G[重定向到登录页]
    F --> H{有权限?}
    H -->|是| I[允许访问]
    H -->|否| J[重定向到未授权页]
```

### 3. 响应处理
```mermaid
graph TD
    A[处理请求] --> B[添加安全头]
    B --> C[记录日志]
    C --> D[返回响应]
```

## 🛠️ 自定义配置

### 添加新的保护路由
```typescript
// 在 protectedRoutes 数组中添加新路径
const protectedRoutes = [
  '/dashboard',
  '/profile',
  '/settings',
  '/meals',
  '/your-new-route',  // 添加新路由
  '/api/protected',
];
```

### 添加管理员权限检查
```typescript
// 取消注释并修改管理员权限检查逻辑
if (isRouteMatch(pathname, adminRoutes)) {
  if (!session?.user) {
    return NextResponse.redirect(new URL('/auth/signin', request.url));
  }
  
  // 启用管理员权限检查
  const userRole = session.user.role;
  if (userRole !== 'admin') {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }
}
```

### 自定义 CORS 配置
```typescript
// 生产环境特定域名 CORS
if (process.env.NODE_ENV === 'production') {
  const allowedOrigins = ['https://yourdomain.com', 'https://app.yourdomain.com'];
  const origin = request.headers.get('origin');
  
  if (allowedOrigins.includes(origin)) {
    response.headers.set('Access-Control-Allow-Origin', origin);
  }
}
```

## 🐛 调试和监控

### 开发环境日志
Middleware 在开发环境会自动输出请求日志：
```bash
🌐 GET /dashboard
📍 IP: ::1 | 🔧 UA: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)...
```

### 生产环境监控
可以添加生产环境的监控逻辑：
```typescript
// 在 logRequest 函数中添加
if (process.env.NODE_ENV === 'production') {
  // 发送到监控服务
  analytics.track('page_view', {
    path: new URL(url).pathname,
    user_agent: userAgent,
    ip: ip
  });
}
```

## ⚠️ 注意事项

### 1. 性能考虑
- Middleware 在每个请求上都会执行
- 避免在 middleware 中执行耗时操作
- 数据库查询应该在路由处理器中进行

### 2. 静态资源
- 静态资源（图片、CSS、JS）不会经过 middleware
- 确保 matcher 配置正确排除静态文件

### 3. API 路由
- API 路由也会经过 middleware 验证
- 确保公开的 API 路由添加到 `publicRoutes`

### 4. 重定向循环
- 避免登录页重定向到登录页的循环
- 确保认证相关页面在 `publicRoutes` 中

## 🔗 相关文档

- [Next.js Middleware 官方文档](https://nextjs.org/docs/app/building-your-application/routing/middleware)
- [NextAuth.js Middleware](https://next-auth.js.org/configuration/nextjs#middleware)
- [Web 安全头最佳实践](https://owasp.org/www-project-secure-headers/)

## 📝 更新日志

- **v1.0.0** - 初始版本
  - 基础身份验证保护
  - 路由访问控制
  - 安全头添加

- **v1.1.0** - 功能增强
  - 添加请求日志记录
  - CORS 支持
  - 管理员权限检查（注释状态）

- **v1.2.0** - 安全加强
  - 生产环境 CSP 策略
  - 更完善的安全头配置
  - OPTIONS 预检请求处理