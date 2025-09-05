# NextAuth.js v5 配置文档

## 📁 文件结构

```
src/lib/next-auth/
├── index.ts              # 主配置文件，导出 NextAuth 实例
├── auth.config.ts        # NextAuth 配置选项
├── providers/            # 认证提供商目录
│   ├── index.ts         # 统一管理和导出所有提供商
│   ├── credentials.ts   # 自建验证系统（用户名密码）
│   ├── github.ts        # GitHub OAuth 提供商
│   └── google.ts        # Google OAuth 提供商
└── utils/               # 工具函数
    └── error-handler.ts # 错误处理和日志记录
```

## 🚀 使用方式

### 1. 基本引用

```typescript
// 在任何需要使用 NextAuth 的地方
import { auth, signIn, signOut, handlers } from "@/auth";
// 或者直接从 lib/next-auth 引用
import { auth, signIn, signOut, handlers } from "@/lib/next-auth";
```

### 2. API 路由

```typescript
// src/app/api/auth/[...nextauth]/route.ts
import { handlers } from "@/auth";
export const { GET, POST } = handlers;
```

### 3. 中间件

```typescript  
// middleware.ts
export { auth as middleware } from "@/auth";
```

### 4. 客户端使用

```typescript
"use client";
import { useSession, signIn, signOut } from "next-auth/react";
import { signIn } from "@/auth";

// 登录
await signIn("credentials", { email, password });
await signIn("github");

// 登出
await signOut();
```

## 📝 配置说明

### 认证提供商配置

每个提供商都有独立的配置文件，具有统一的结构：

```typescript
// providers/example.ts
const provider = {
  id: "provider-name",
  enabled: boolean, // 是否启用，通常基于环境变量
  provider: ProviderFunction({
    // 具体的提供商配置
  }),
};
```

### 环境变量要求

```env
# NextAuth 基础配置
NEXT_PUBLIC_ENABLE_NEXT_AUTH=true
NEXT_AUTH_SECRET="your-secret-key"

# GitHub OAuth（可选）
AUTH_GITHUB_ID=your_github_client_id  
AUTH_GITHUB_SECRET=your_github_client_secret

# Google OAuth（可选）
AUTH_GOOGLE_ID=your_google_client_id
AUTH_GOOGLE_SECRET=your_google_client_secret
```

## 🔧 扩展新的认证提供商

1. 在 `providers/` 目录下创建新文件，例如 `twitter.ts`
2. 按照统一格式配置：

```typescript
// providers/twitter.ts
import Twitter from "next-auth/providers/twitter";

const provider = {
  id: "twitter",
  enabled: !!(process.env.AUTH_TWITTER_ID && process.env.AUTH_TWITTER_SECRET),
  provider: Twitter({
    clientId: process.env.AUTH_TWITTER_ID!,
    clientSecret: process.env.AUTH_TWITTER_SECRET!,
  }),
};

export default provider;
```

3. 在 `providers/index.ts` 中添加引用：

```typescript
import twitterProvider from "./twitter";

export const authProviders: AuthProvider[] = [
  credentialsProvider,
  githubProvider,
  googleProvider,
  twitterProvider, // 添加新提供商
].filter(p => p.enabled);
```

## 🛡️ 安全特性

- ✅ JWT 会话策略，无状态认证
- ✅ 密码 bcrypt 加密存储  
- ✅ CSRF 保护
- ✅ 安全的 Cookie 配置
- ✅ OAuth 回调验证
- ✅ 错误处理和日志记录

## 📊 支持的认证方式

1. **自建验证系统**：用户名密码注册登录
2. **GitHub OAuth**：使用 GitHub 账号登录
3. **Google OAuth**：使用 Google 账号登录
4. **扩展性**：易于添加更多 OAuth 提供商

## 🔗 相关文件

- `src/auth.ts` - NextAuth 导出的统一入口
- `middleware.ts` - 路由保护中间件
- `src/app/api/auth/[...nextauth]/route.ts` - API 路由处理器
- `src/app/api/register/route.ts` - 用户注册 API