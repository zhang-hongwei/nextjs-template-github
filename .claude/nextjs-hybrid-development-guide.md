# Next.js 15+ Server/Client Components 开发指南

## 🎯 概述

本项目基于 **Next.js 15+ App Router** 架构，采用 Server Components 和 Client Components 混合开发模式，遵循官方最佳实践，实现高性能、可维护的现代Web应用。

### 核心理念
- **默认服务端渲染**：所有组件默认为 Server Components，提升性能和 SEO
- **按需客户端交互**：仅在需要交互时使用 Client Components
- **数据流优化**：Server Components 预取数据，通过 props 传递给 Client Components
- **环境分离**：明确服务端/客户端边界，防止环境污染

## 📋 组件分类规范

### Server Components (默认)

所有 **layouts** 和 **pages** 默认为 Server Components，无需声明指令。

```typescript
// ✅ Server Component - 默认，无需 "use client"
import type { Metadata } from "next";
import { getPost } from '@/lib/data';
import LikeButton from '@/app/ui/like-button';

export const metadata: Metadata = {
  title: "页面标题",
  description: "页面描述",
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const post = await getPost(id);
  
  return (
    <div>
      <main>
        <h1>{post.title}</h1>
        {/* Server Component 可以嵌套 Client Component */}
        <LikeButton likes={post.likes} />
      </main>
    </div>
  );
}
```

**使用场景：**
- 📄 从数据库或API获取数据（靠近数据源）
- 🔐 使用API密钥、token等敏感信息而不暴露给客户端
- 📦 减少发送到浏览器的JavaScript量
- 🚀 改善首次内容绘制(FCP)，渐进式流式传输内容
- 🔍 SEO优化和元数据设置

**限制：**
- ❌ 不能使用状态和事件处理器（useState, onClick等）
- ❌ 不能使用生命周期钩子（useEffect）
- ❌ 不能访问浏览器专用API（localStorage, window等）
- ❌ 不能使用自定义钩子
- ✅ 可以作为 props 传递给 Client Components

### Client Components

在文件顶部添加 `"use client"` 指令声明边界。

```typescript
// ✅ Client Component - 必须以 "use client" 开头
"use client";

import { useState } from 'react';

export default function LikeButton({ likes }: { likes: number }) {
  const [count, setCount] = useState(likes);

  return (
    <div>
      <p>{count} likes</p>
      <button onClick={() => setCount(count + 1)}>
        点赞
      </button>
    </div>
  );
}
```

**使用场景：**
- 🎯 状态和事件处理器（onClick, onChange）
- 🔄 生命周期逻辑（useEffect）
- 🌐 浏览器专用API（localStorage, window, Navigator.geolocation等）
- 🪝 自定义钩子

**重要特性：**
- `"use client"` 声明了 Server 和 Client 模块图的边界
- 一旦文件标记为 `"use client"`，所有导入和子组件都被视为客户端包的一部分
- 不需要为每个客户端组件都添加指令

## 🏗️ 架构模式和组合

### 减少客户端JavaScript包大小

将 `"use client"` 添加到特定的交互组件，而不是将大部分UI标记为Client Components。

```typescript
// ✅ 推荐：Layout保持Server Component，只有Search是Client Component
import Search from './search';
import Logo from './logo';

// Layout默认是Server Component
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav>
        <Logo />        {/* Server Component */}
        <Search />      {/* Client Component */}
      </nav>
      <main>{children}</main>
    </>
  );
}
```

```typescript
// app/ui/search.tsx
"use client";

export default function Search() {
  // 搜索逻辑...
}
```

### 数据传递：Server → Client Components

通过 props 将数据从 Server Components 传递给 Client Components。

```typescript
// app/[id]/page.tsx (Server Component)
import LikeButton from '@/app/ui/like-button';
import { getPost } from '@/lib/data';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params;
  const post = await getPost(id);

  return <LikeButton likes={post.likes} />;
}
```

```typescript
// app/ui/like-button.tsx (Client Component)
"use client";

export default function LikeButton({ likes }: { likes: number }) {
  // 客户端逻辑...
}
```

**注意**：传递给Client Components的props必须是可序列化的。

### 嵌套Server和Client Components

可以将Server Components作为props传递给Client Component，实现视觉上的嵌套。

```typescript
// app/ui/modal.tsx (Client Component)
"use client";

export default function Modal({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}
```

```typescript
// app/page.tsx (Server Component)
import Modal from './ui/modal';
import Cart from './ui/cart';

export default function Page() {
  return (
    <Modal>
      <Cart />  {/* Server Component作为children传递 */}
    </Modal>
  );
}
```

### Context Providers

React context在Server Components中不受支持。需要创建Client Component来提供context：

```typescript
// app/theme-provider.tsx
"use client";

import { createContext } from 'react';

export const ThemeContext = createContext({});

export default function ThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ThemeContext.Provider value="dark">{children}</ThemeContext.Provider>;
}
```

```typescript
// app/layout.tsx (Server Component)
import ThemeProvider from './theme-provider';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
```

### 第三方组件处理

对于依赖客户端功能但没有`"use client"`指令的第三方组件，需要包装：

```typescript
// app/carousel.tsx
"use client";

import { Carousel } from 'acme-carousel';

export default Carousel;
```

```typescript
// app/page.tsx (Server Component)
import Carousel from './carousel';

export default function Page() {
  return (
    <div>
      <p>查看图片</p>
      <Carousel />  {/* 现在可以在Server Component中使用 */}
    </div>
  );
}
```

## 🔧 技术栈集成

### 状态管理
```typescript
// stores/user.ts - Zustand Store
import { create } from 'zustand';

interface UserState {
  user: User | null;
  isLoggedIn: boolean;
}

interface UserActions {
  setUser: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserState & UserActions>((set) => ({
  user: null,
  isLoggedIn: false,
  setUser: (user) => set({ user, isLoggedIn: true }),
  logout: () => set({ user: null, isLoggedIn: false }),
}));
```

### 表单处理
```typescript
// 使用 react-hook-form + zod
"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

type FormData = z.infer<typeof schema>;

const LoginForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    // 处理表单提交
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* 表单字段 */}
    </form>
  );
};
```

### UI组件规范
```typescript
// 使用 MUI + 主题系统
import { Box, Button, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';

const StyledComponent = () => {
  const theme = useTheme();
  
  return (
    <Box sx={{ 
      bgcolor: theme.palette.background.paper,
      p: theme.spacing(2),
    }}>
      <Typography variant="h4">
        标题内容
      </Typography>
      <Button variant="contained" color="primary">
        操作按钮
      </Button>
    </Box>
  );
};
```

## 📝 开发规范

### 1. 文件命名
```
page.tsx          # 页面入口 (Server Component)
layout.tsx        # 布局组件 (Server Component) 
loading.tsx       # 加载状态 (Server Component)
error.tsx         # 错误边界 (Client Component)
not-found.tsx     # 404页面 (Server Component)

content.tsx       # 客户端内容组件
components/       # 组件目录
  ├── ui/         # 通用UI组件
  ├── forms/      # 表单组件
  └── charts/     # 图表组件
```

### 2. 数据流模式
```typescript
// ✅ 正确的数据流：Server → Client
// page.tsx (Server)
const Page = async () => {
  const data = await fetchServerData();
  return <ClientContent initialData={data} />;
};

// content.tsx (Client)
const ClientContent = ({ initialData }) => {
  const [data, setData] = useState(initialData);
  // 客户端状态管理
};
```

### 3. API调用规范
```typescript
// Server Component 中
const serverData = await fetch('/api/data').then(res => res.json());

// Client Component 中 
const { data, error } = useSWR('/api/data', fetcher);
// 或使用项目的统一 fetch 工具
import { get } from '@/lib/fetch';
const result = await get('/api/data');
```

## 🚀 最佳实践

### 1. 性能优化
```typescript
// ✅ 使用 dynamic import 懒加载客户端组件
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div>Loading...</div>,
  ssr: false, // 仅客户端渲染
});

// ✅ 合理使用 memo 和 useMemo
const OptimizedComponent = memo(({ data }) => {
  const processedData = useMemo(() => {
    return heavyCalculation(data);
  }, [data]);

  return <div>{processedData}</div>;
});
```

### 2. 错误处理
```typescript
// error.tsx (Client Component)
"use client";

const ErrorBoundary = ({ error, reset }) => {
  return (
    <div>
      <h2>出错了!</h2>
      <button onClick={reset}>重试</button>
    </div>
  );
};
```

### 3. 类型安全
```typescript
// 定义清晰的 Props 类型
interface PageProps {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

const Page = ({ params, searchParams }: PageProps) => {
  // 类型安全的参数访问
};
```

## 🚫 防止环境污染

### 使用 server-only 包

防止服务端代码意外泄露到客户端：

```typescript
// lib/data.ts
import 'server-only';

export async function getData() {
  const res = await fetch('https://external-service.com/data', {
    headers: {
      authorization: process.env.API_KEY, // 服务端环境变量
    },
  });

  return res.json();
}
```

### 环境变量规则

- **Server Components**: 可以访问所有环境变量
- **Client Components**: 只能访问 `NEXT_PUBLIC_` 前缀的变量

```typescript
// Server Component中
const secretKey = process.env.SECRET_KEY; // ✅ 可用

// Client Component中  
const publicKey = process.env.NEXT_PUBLIC_API_KEY; // ✅ 可用
const secretKey = process.env.SECRET_KEY; // ❌ 为空字符串
```

### 安装环境包

```bash
pnpm add server-only
# 或者用于客户端专用代码
pnpm add client-only
```

## 🔄 数据获取模式

### Server Component 数据获取

```typescript
// 服务端直接fetch，支持缓存和重新验证
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await fetch(`https://api.example.com/posts/${id}`, {
    next: { revalidate: 3600 }, // 缓存1小时
  }).then(res => res.json());

  return (
    <div>
      <h1>{data.title}</h1>
      <InteractiveComponent data={data} />
    </div>
  );
}
```

### Client Component 数据获取

```typescript
"use client";

import useSWR from 'swr';
import { get } from '@/lib/fetch';

const fetcher = (url: string) => get(url);

export default function InteractiveComponent({ initialData }: { initialData: any }) {
  const { data, error, isLoading } = useSWR('/api/data', fetcher, {
    fallbackData: initialData, // 使用服务端预取的数据
  });

  if (error) return <div>加载失败</div>;
  if (isLoading) return <div>加载中...</div>;
  
  return <div>{data?.title}</div>;
}
```

## 🛠️ 开发工具配置

### ESLint 规则
```json
{
  "rules": {
    "react-hooks/rules-of-hooks": "error",
    "@next/next/no-client-element-in-server-component": "error"
  }
}
```

### TypeScript 配置
```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
```

## 📚 常见模式示例

### 1. 带表单的页面
```typescript
// page.tsx (Server)
const FormPage = () => {
  return (
    <div>
      <h1>用户注册</h1>
      <RegisterForm />
    </div>
  );
};

// RegisterForm.tsx (Client)
"use client";
const RegisterForm = () => {
  // 表单逻辑
};
```

### 2. 仪表板页面
```typescript
// page.tsx (Server)
const DashboardPage = async () => {
  const stats = await getStats();
  
  return (
    <div>
      <h1>仪表板</h1>
      <StaticStats data={stats} />
      <InteractiveDashboard initialData={stats} />
    </div>
  );
};
```

### 3. 列表页面
```typescript
// page.tsx (Server)  
const ListPage = async ({ searchParams }) => {
  const data = await fetchList(searchParams);
  
  return (
    <div>
      <SearchFilters />
      <DataList initialData={data} />
    </div>
  );
};
```

## ⚠️ 常见问题和最佳实践

### 1. 组件边界错误

```typescript
// ❌ 错误：在Server Component中使用React hooks
export default function ServerPage() {
  const [state, setState] = useState(); // 编译错误！
  return <div>...</div>;
}

// ✅ 正确：将交互逻辑移至Client Component
export default function ServerPage() {
  return (
    <div>
      <StaticContent />
      <InteractiveClient />
    </div>
  );
}
```

### 2. Props序列化限制

```typescript
// ❌ 错误：传递不可序列化的props
export default function ServerPage() {
  const handleClick = () => console.log('clicked');
  return <ClientComponent onCallback={handleClick} />; // 错误！
}

// ✅ 正确：只传递可序列化的数据
export default function ServerPage() {
  const data = { id: 1, name: 'example' };
  return <ClientComponent data={data} />;
}
```

### 3. 环境变量混淆

```typescript
// ❌ 错误：在Client Component中访问服务端环境变量  
"use client";
export default function ClientComponent() {
  const secret = process.env.SECRET_KEY; // undefined!
  return <div>{secret}</div>;
}

// ✅ 正确：使用公开环境变量或通过props传递
"use client";
export default function ClientComponent({ publicData }: { publicData: string }) {
  const publicKey = process.env.NEXT_PUBLIC_API_KEY; // 可用
  return <div>{publicData}</div>;
}
```

### 4. 动态导入优化

```typescript
// ✅ 推荐：懒加载重型Client Components
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div>Loading chart...</div>,
  ssr: false, // 跳过服务端渲染
});

export default function DashboardPage() {
  return (
    <div>
      <h1>仪表板</h1>
      <HeavyChart />
    </div>
  );
}
```

## 🎯 AI 开发指导原则

### 何时选择Server Components
**优先使用Server Components**，除非明确需要客户端功能：

```
✅ 使用Server Components：
- 数据获取和展示
- 静态内容渲染  
- SEO优化页面
- 布局和导航
- API密钥访问

❌ 需要Client Components：
- 表单交互和验证
- 状态管理 (useState, zustand)
- 事件处理 (onClick, onSubmit)
- 浏览器API (localStorage, window)
- 实时更新和动画
```

### AI提示词模板

在请求AI生成代码时，使用以下格式：

> **"创建一个[页面/组件名称]，使用[Server/Client]Component作为[主要功能]，需要[具体交互功能]，集成[技术栈组件]"**

**示例：**
- "创建一个产品列表页面，使用Server Component获取产品数据，Client Component处理筛选和分页，使用MUI Table和项目自定义组件"
- "创建一个用户设置页面，使用Server Component作为布局，Client Component处理表单提交和验证，集成react-hook-form和zod"

### 开发检查清单

开发完成后，检查以下要点：

**Server Components ✅**
- [ ] 无 "use client" 指令
- [ ] 可以是 async 函数
- [ ] 直接fetch数据，不使用React hooks
- [ ] 返回JSX给Client Components

**Client Components ✅**  
- [ ] 文件顶部有 "use client" 指令
- [ ] 使用React hooks和事件处理器
- [ ] 接收可序列化的props
- [ ] 不直接访问服务端环境变量

**数据流 ✅**
- [ ] Server预取数据，Client处理交互
- [ ] Props只传递可序列化数据
- [ ] 敏感信息不泄露到客户端
- [ ] 第三方组件正确包装

遵循这些原则可以确保生成的代码符合Next.js 15+最佳实践，提升应用性能和开发效率。