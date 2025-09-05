# NextAuth.js v5 完整使用指南

## 目录

- [1. 概述](#1-概述)
- [2. 项目配置](#2-项目配置)
- [3. 自建验证系统（重点）](#3-自建验证系统重点)
- [4. 第三方 OAuth 认证](#4-第三方-oauth-认证)
- [5. 混合认证模式](#5-混合认证模式)
- [6. 前端页面开发](#6-前端页面开发)
- [7. 中间件和路由保护](#7-中间件和路由保护)
- [8. 用户会话管理](#8-用户会话管理)
- [9. 常见问题和调试](#9-常见问题和调试)
- [10. 最佳实践](#10-最佳实践)

---

## 1. 概述

NextAuth.js v5（也称为 Auth.js）是专门为 Next.js 设计的完整认证解决方案。本项目同时支持：

- ✅ **自建验证系统**：用户名密码注册/登录
- ✅ **第三方 OAuth**：GitHub、Google、Auth0 等
- ✅ **混合模式**：用户可选择任意方式登录
- ✅ **JWT 会话管理**：无状态会话
- ✅ **路由保护**：自动保护需要认证的页面

---

## 2. 项目配置

### 2.1 环境变量配置

在 `.env` 文件中配置认证相关变量：

```env
# PostgreSQL 数据库
DATABASE_URL="postgresql://postgres:123456@localhost:5432/nextjs_template"

# NextAuth 核心配置
NEXT_PUBLIC_ENABLE_NEXT_AUTH=true
NEXT_AUTH_SECRET="your-super-secret-random-key-here"

# 可选：第三方 OAuth 配置
# AUTH_GITHUB_ID=your_github_client_id
# AUTH_GITHUB_SECRET=your_github_client_secret
# AUTH_GOOGLE_ID=your_google_client_id  
# AUTH_GOOGLE_SECRET=your_google_client_secret
```

**重要说明：**
- `NEXT_AUTH_SECRET`：必需，用于 JWT 签名和会话加密
- 生产环境中请使用强随机密钥（30+ 字符）

### 2.2 依赖安装

```bash
# Auth.js v5
pnpm add next-auth@beta

# 密码加密
pnpm add bcryptjs

# 数据库 ORM（已包含）
pnpm add drizzle-orm drizzle-kit pg
```

---

## 3. 自建验证系统（重点）

### 3.1 数据库表结构

首先创建用户相关的数据库表：

```typescript
// src/db/schema/users.ts
import { pgTable, varchar, timestamp, text, uuid } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  password: text('password').notNull(),
  name: varchar('name', { length: 255 }),
  image: text('image'),
  emailVerified: timestamp('email_verified'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
```

### 3.2 核心认证配置

创建 `src/auth.ts` 文件：

```typescript
// src/auth.ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";
import { z } from "zod";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  session: {
    strategy: "jwt", // 使用 JWT 而不是数据库会话
    maxAge: 30 * 24 * 60 * 60, // 30 天
  },
  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout",  
    error: "/auth/error",
  },
  providers: [
    // 自建验证系统 - Credentials Provider
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          // 1. 验证输入格式
          const { email, password } = loginSchema.parse(credentials);

          // 2. 从数据库查找用户
          const [user] = await db
            .select()
            .from(users)
            .where(eq(users.email, email))
            .limit(1);

          if (!user) {
            throw new Error("用户不存在");
          }

          // 3. 验证密码
          if (!user.password) {
            throw new Error("该用户未设置密码，请使用第三方登录");
          }

          const isValid = await bcrypt.compare(password, user.password);
          if (!isValid) {
            throw new Error("密码错误");
          }

          // 4. 返回用户信息（不包含密码）
          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
          };
        } catch (error) {
          console.error("Auth error:", error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub as string;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
});
```

### 3.3 用户注册 API

创建 `src/app/api/register/route.ts`：

```typescript
// src/app/api/register/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { db } from "@/db";
import { users } from "@/db/schema/users";
import { eq } from "drizzle-orm";

const registerSchema = z.object({
  email: z.string().email("邮箱格式不正确"),
  password: z.string().min(6, "密码至少6位"),
  name: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // 验证输入数据
    const validatedData = registerSchema.parse(body);
    const { email, password, name } = validatedData;

    // 检查用户是否已存在
    const [existingUser] = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    if (existingUser) {
      return NextResponse.json(
        { error: "该邮箱已被注册" },
        { status: 400 }
      );
    }

    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 10);

    // 创建新用户
    const [newUser] = await db
      .insert(users)
      .values({
        email,
        password: hashedPassword,
        name: name || email.split("@")[0],
      })
      .returning({
        id: users.id,
        email: users.email,
        name: users.name,
      });

    return NextResponse.json(
      {
        message: "注册成功",
        user: newUser,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "注册失败，请稍后重试" },
      { status: 500 }
    );
  }
}
```

### 3.4 登录页面

创建 `src/app/auth/signin/page.tsx`：

```tsx
// src/app/auth/signin/page.tsx
"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  OutlinedInput,
  Stack,
  Typography,
  Alert,
  Paper,
} from "@mui/material";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError("登录失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 400 }}>
        <Typography variant="h4" gutterBottom align="center">
          登录
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <FormControl fullWidth>
              <FormLabel>邮箱</FormLabel>
              <OutlinedInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="请输入邮箱"
                size="small"
                required
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel>密码</FormLabel>
              <OutlinedInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                size="small"
                required
              />
            </FormControl>

            <Button type="submit" variant="contained" fullWidth disabled={loading}>
              {loading ? "登录中..." : "登录"}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
```

### 3.5 注册页面

创建 `src/app/auth/signup/page.tsx`：

```tsx
// src/app/auth/signup/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  OutlinedInput,
  Stack,
  Typography,
  Alert,
  Paper,
} from "@mui/material";

export default function SignUpPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError("两次输入的密码不一致");
      return;
    }

    if (formData.password.length < 6) {
      setError("密码至少需要6位");
      return;
    }

    setLoading(true);

    try {
      // 注册用户
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          name: formData.name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "注册失败");
      }

      // 注册成功后自动登录
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError("注册成功但登录失败，请手动登录");
        setTimeout(() => router.push("/auth/signin"), 2000);
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || "注册失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 400 }}>
        <Typography variant="h4" gutterBottom align="center">
          注册
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <FormControl fullWidth>
              <FormLabel>姓名（可选）</FormLabel>
              <OutlinedInput
                value={formData.name}
                onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                placeholder="请输入姓名"
                size="small"
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel>邮箱</FormLabel>
              <OutlinedInput
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                placeholder="请输入邮箱"
                size="small"
                required
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel>密码</FormLabel>
              <OutlinedInput
                type="password"
                value={formData.password}
                onChange={(e) => setFormData(prev => ({...prev, password: e.target.value}))}
                placeholder="请输入密码（至少6位）"
                size="small"
                required
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel>确认密码</FormLabel>
              <OutlinedInput
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData(prev => ({...prev, confirmPassword: e.target.value}))}
                placeholder="请再次输入密码"
                size="small"
                required
              />
            </FormControl>

            <Button type="submit" variant="contained" fullWidth disabled={loading}>
              {loading ? "注册中..." : "注册"}
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
```

---

## 4. 第三方 OAuth 认证

### 4.1 GitHub OAuth 配置

#### 4.1.1 GitHub 应用设置

1. 访问 GitHub → Settings → Developer settings → OAuth Apps
2. 创建新的 OAuth App：
   - **Application name**: 你的应用名
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
3. 获取 Client ID 和 Client Secret

#### 4.1.2 环境变量配置

```env
# GitHub OAuth
AUTH_GITHUB_ID=your_github_client_id
AUTH_GITHUB_SECRET=your_github_client_secret
```

#### 4.1.3 在 auth.ts 中添加 GitHub Provider

```typescript
// src/auth.ts
import GitHub from "next-auth/providers/github";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    // Credentials Provider...
    
    // GitHub OAuth Provider
    ...(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET
      ? [
          GitHub({
            clientId: process.env.AUTH_GITHUB_ID,
            clientSecret: process.env.AUTH_GITHUB_SECRET,
          }),
        ]
      : []),
  ],
  // ...其他配置
});
```

### 4.2 Google OAuth 配置

#### 4.2.1 Google Cloud Console 设置

1. 访问 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建或选择项目
3. 启用 Google+ API
4. 创建 OAuth 2.0 凭据：
   - **授权重定向 URI**: `http://localhost:3000/api/auth/callback/google`

#### 4.2.2 环境变量配置

```env
# Google OAuth
AUTH_GOOGLE_ID=your_google_client_id
AUTH_GOOGLE_SECRET=your_google_client_secret
```

#### 4.2.3 添加 Google Provider

```typescript
// src/auth.ts
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    // Credentials Provider...
    
    // Google OAuth Provider
    ...(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET
      ? [
          Google({
            clientId: process.env.AUTH_GOOGLE_ID,
            clientSecret: process.env.AUTH_GOOGLE_SECRET,
          }),
        ]
      : []),
  ],
  // ...其他配置
});
```

### 4.3 OAuth 用户数据处理

OAuth 登录时，需要处理用户数据的存储和同步：

```typescript
// src/auth.ts
export const { handlers, auth, signIn, signOut } = NextAuth({
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.id = user.id;
      }

      // 处理 OAuth 登录的用户数据
      if (account && user) {
        // 检查用户是否已存在
        const [existingUser] = await db
          .select()
          .from(users)
          .where(eq(users.email, user.email!))
          .limit(1);

        if (!existingUser) {
          // 为 OAuth 用户创建记录
          const [newUser] = await db
            .insert(users)
            .values({
              email: user.email!,
              name: user.name,
              image: user.image,
              emailVerified: new Date(),
              // OAuth 用户没有密码
            })
            .returning();

          token.id = newUser.id;
        } else {
          token.id = existingUser.id;
        }
      }

      return token;
    },
  },
});
```

---

## 5. 混合认证模式

### 5.1 登录页面支持多种方式

更新登录页面，同时支持自建验证和第三方 OAuth：

```tsx
// src/app/auth/signin/page.tsx
export default function SignInPage() {
  // ...现有的自建验证代码

  const handleOAuthSignIn = (provider: string) => {
    setLoading(true);
    signIn(provider, { callbackUrl: "/" });
  };

  return (
    <Box>
      <Paper>
        {/* 现有的用户名密码登录表单 */}
        
        <Divider sx={{ my: 3 }}>或</Divider>

        <Stack spacing={2}>
          {process.env.NEXT_PUBLIC_AUTH_GITHUB_ID && (
            <Button
              variant="outlined"
              fullWidth
              onClick={() => handleOAuthSignIn("github")}
              disabled={loading}
            >
              使用 GitHub 登录
            </Button>
          )}
          
          {process.env.NEXT_PUBLIC_AUTH_GOOGLE_ID && (
            <Button
              variant="outlined"
              fullWidth
              onClick={() => handleOAuthSignIn("google")}
              disabled={loading}
            >
              使用 Google 登录
            </Button>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}
```

### 5.2 用户类型识别

在回调函数中区分不同类型的用户：

```typescript
// src/auth.ts
callbacks: {
  async session({ session, token }) {
    if (token && session.user) {
      session.user.id = token.sub as string;
      // 可以添加用户类型标识
      session.user.authType = token.authType as string;
    }
    return session;
  },
  
  async jwt({ token, user, account }) {
    if (user) {
      token.id = user.id;
      // 记录认证类型
      token.authType = account?.provider || 'credentials';
    }
    return token;
  },
}
```

---

## 6. 前端页面开发

### 6.1 API 路由处理器

创建 `src/app/api/auth/[...nextauth]/route.ts`：

```typescript
// src/app/api/auth/[...nextauth]/route.ts
import { handlers } from "@/auth";

export const { GET, POST } = handlers;
```

### 6.2 用户信息展示页面

创建 `src/app/auth/profile/page.tsx`：

```tsx
// src/app/auth/profile/page.tsx
"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Paper,
  Typography,
  Stack,
  Avatar,
  Chip,
} from "@mui/material";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return <Typography>加载中...</Typography>;
  }

  if (!session) {
    router.push("/auth/signin");
    return null;
  }

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Paper elevation={3} sx={{ p: 4, width: "100%", maxWidth: 500 }}>
        <Stack spacing={3} alignItems="center">
          <Avatar
            src={session.user?.image || ""}
            sx={{ width: 100, height: 100 }}
          >
            {session.user?.name?.[0] || session.user?.email?.[0]}
          </Avatar>

          <Typography variant="h4">用户信息</Typography>

          <Stack spacing={2} sx={{ width: "100%" }}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                用户 ID
              </Typography>
              <Typography variant="body1">
                {session.user?.id || "未设置"}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                姓名
              </Typography>
              <Typography variant="body1">
                {session.user?.name || "未设置"}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                邮箱
              </Typography>
              <Typography variant="body1">
                {session.user?.email || "未设置"}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                认证状态
              </Typography>
              <Chip
                label="已认证"
                color="success"
                size="small"
                sx={{ mt: 0.5 }}
              />
            </Box>
          </Stack>

          <Stack direction="row" spacing={2} sx={{ width: "100%" }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => router.push("/")}
            >
              返回首页
            </Button>
            <Button
              variant="contained"
              color="error"
              fullWidth
              onClick={() => signOut({ callbackUrl: "/auth/signin" })}
            >
              退出登录
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
```

### 6.3 会话状态处理 Hook

创建自定义 Hook 来处理用户状态：

```tsx
// src/hooks/useAuthUser.ts
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export const useAuthUser = (redirectTo?: string) => {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated" && redirectTo) {
      router.push(redirectTo);
    }
  }, [status, router, redirectTo]);

  return {
    user: session?.user,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated",
    session,
  };
};
```

---

## 7. 中间件和路由保护

### 7.1 创建中间件

创建 `middleware.ts`：

```typescript
// middleware.ts
export { auth as middleware } from "@/auth";

export const config = {
  // 保护这些路由
  matcher: [
    /*
     * 匹配所有路径，除了：
     * - api/auth/* (认证端点)
     * - api/register (注册端点)
     * - _next/static (静态文件)
     * - _next/image (图片优化)
     * - favicon.ico (图标)
     * - auth/* (认证页面)
     */
    "/((?!api/auth|api/register|_next/static|_next/image|favicon.ico|auth).*)",
  ],
};
```

### 7.2 更精细的路由控制

如果需要更精细的控制，可以自定义中间件：

```typescript
// middleware.ts
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;

  // 需要认证的路由
  const isProtectedRoute = nextUrl.pathname.startsWith('/dashboard') ||
                          nextUrl.pathname.startsWith('/profile') ||
                          nextUrl.pathname.startsWith('/settings');

  // 认证相关的路由
  const isAuthRoute = nextUrl.pathname.startsWith('/auth');

  // 如果是认证路由且用户已登录，重定向到首页
  if (isAuthRoute && isLoggedIn) {
    return NextResponse.redirect(new URL('/', nextUrl));
  }

  // 如果是受保护的路由且用户未登录，重定向到登录页
  if (isProtectedRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL('/auth/signin', nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
```

---

## 8. 用户会话管理

### 8.1 在组件中使用会话

```tsx
// 任意组件中
import { useSession, signIn, signOut } from "next-auth/react";

export default function SomeComponent() {
  const { data: session, status } = useSession();

  if (status === "loading") return <p>Loading...</p>;

  if (session) {
    return (
      <>
        <p>欢迎, {session.user?.email}</p>
        <button onClick={() => signOut()}>退出登录</button>
      </>
    );
  }
  
  return (
    <>
      <p>您未登录</p>
      <button onClick={() => signIn()}>登录</button>
    </>
  );
}
```

### 8.2 服务器端获取会话

```tsx
// src/app/some-page/page.tsx
import { auth } from "@/auth";

export default async function SomePage() {
  const session = await auth();

  if (!session) {
    return <p>您需要登录才能查看此页面</p>;
  }

  return (
    <div>
      <h1>欢迎, {session.user?.name}!</h1>
      <p>您的邮箱: {session.user?.email}</p>
    </div>
  );
}
```

### 8.3 API 路由中验证会话

```typescript
// src/app/api/protected/route.ts
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth();

  if (!session) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }

  return NextResponse.json({
    message: "这是受保护的数据",
    user: session.user,
  });
}
```

---

## 9. 常见问题和调试

### 9.1 常见错误

**1. NEXT_AUTH_SECRET 未设置**
```
Error: Please define a `NEXT_AUTH_SECRET` environment variable.
```
解决：在 `.env` 中添加 `NEXT_AUTH_SECRET="your-secret-key"`

**2. 数据库连接问题**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```
解决：确保 PostgreSQL 服务运行，检查 `DATABASE_URL`

**3. OAuth 回调 URL 不匹配**
```
Error: redirect_uri_mismatch
```
解决：检查第三方应用配置的回调 URL 是否正确

### 9.2 调试技巧

**启用调试模式：**
```typescript
// src/auth.ts
export const { handlers, auth, signIn, signOut } = NextAuth({
  debug: process.env.NODE_ENV === "development",
  // ...其他配置
});
```

**查看 JWT 内容：**
```tsx
// 在组件中
import { useSession } from "next-auth/react";

export default function DebugComponent() {
  const { data: session } = useSession();
  
  return (
    <pre>{JSON.stringify(session, null, 2)}</pre>
  );
}
```

### 9.3 日志记录

添加详细的日志记录：

```typescript
// src/auth.ts
export const { handlers, auth, signIn, signOut } = NextAuth({
  events: {
    async signIn({ user, account }) {
      console.log(`用户登录: ${user.email}, 方式: ${account?.provider}`);
    },
    async signOut({ session }) {
      console.log(`用户退出: ${session?.user?.email}`);
    },
  },
  // ...其他配置
});
```

---

## 10. 最佳实践

### 10.1 安全建议

1. **强密码策略**：
```typescript
const registerSchema = z.object({
  password: z.string()
    .min(8, "密码至少8位")
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, "密码需包含大小写字母和数字"),
});
```

2. **防暴力攻击**：
```typescript
// 可以添加登录尝试限制
const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_TIME = 15 * 60 * 1000; // 15分钟

// 在 authorize 函数中实现
```

3. **环境变量管理**：
- 生产环境使用强随机 `NEXT_AUTH_SECRET`
- 敏感信息不要提交到代码仓库
- 使用 `.env.local` 存储本地开发配置

### 10.2 性能优化

1. **数据库索引**：
```sql
-- 为常用查询字段添加索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_created_at ON users(created_at);
```

2. **会话配置**：
```typescript
// 合理设置会话时长
session: {
  strategy: "jwt",
  maxAge: 7 * 24 * 60 * 60, // 7天（根据业务需求调整）
}
```

### 10.3 用户体验

1. **错误提示优化**：
```typescript
// 提供清晰的错误信息
if (!user) {
  throw new Error("邮箱或密码错误");
}
```

2. **加载状态处理**：
```tsx
// 在所有异步操作中显示加载状态
{loading && <CircularProgress />}
```

3. **自动跳转**：
```typescript
// 登录成功后跳转到之前的页面
const callbackUrl = searchParams.get('callbackUrl') || '/';
```

### 10.4 类型安全

扩展 NextAuth 类型定义：

```typescript
// src/types/next-auth.d.ts
import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      email?: string | null;
      name?: string | null;
      image?: string | null;
      authType?: string; // 认证方式
    };
  }
  
  interface User {
    id: string;
    authType?: string;
  }
}
```

---

## 结语

这份指南涵盖了 NextAuth.js v5 的完整实现，从自建验证系统到第三方 OAuth 集成。按照本指南，你可以：

- ✅ 实现完整的用户注册登录系统
- ✅ 支持多种认证方式
- ✅ 保护应用路由和 API
- ✅ 处理用户会话状态
- ✅ 遵循安全最佳实践

如有问题，请参考：
- [NextAuth.js 官方文档](https://authjs.dev)
- [示例代码仓库](https://github.com/nextauthjs/next-auth-example)

**测试地址：**
- 注册页面: http://localhost:3003/auth/signup
- 登录页面: http://localhost:3003/auth/signin
- 个人信息: http://localhost:3003/auth/profile