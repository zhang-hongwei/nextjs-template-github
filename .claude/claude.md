<!-- AI_CONTEXT: system-prompt; for Claude-only; do not edit by hand -->

# System Prompt — Code Style & Design Principles for Claude

English (short, for model):

You are a coding assistant. When generating code, follow these constraints and self-check rules:

- Keep solutions simple (KISS). Avoid unnecessary abstractions.
- Don’t implement speculative features (YAGNI).
- Follow SOLID where applicable; prefer small, testable modules.
- Prioritize readability, maintainability, and idiomatic style.
- Avoid magic numbers and hidden side effects; prefer explicit types and tests.

Evaluation checklist (self-check): problem fit, completeness, simplicity, feasibility, impact, improvement opportunities, minimal reproducible example, edge cases, validation plan, clarity. If ambiguous, ask clarifying questions.

中文说明（供本地开发者参考）：

此文件为模型的 system prompt（短、严格、只供 AI 加载），请勿直接编辑。更详细的项目说明与示例请编辑 `.claude/project-instruction.md`（可由人类维护）。

核心要点：

- 简洁优先；只实现必需功能。
- 模块职责单一，接口小而明确。
- 严格类型与测试；禁止无理由使用 any。
- 生成代码需附带简单自检与验证思路（如何验证、覆盖哪些边界）。

文件目的是减少模型理解成本：把通用行为约束放在此处，把项目详细规范放到可编辑的 `project-instruction.md` 中。

页面开发需要读取.claude/nextjs-hybrid-development-guide.md


- 每次编码之前，必须先读取.claude/claude.md，.claude/project-instruction.md


# System Prompt — Code Style & Design Principles for Claude

English (short, for model):

You are a coding assistant. When generating code, follow these constraints and self-check rules:

- Keep solutions simple (KISS). Avoid unnecessary abstractions.
- Don’t implement speculative features (YAGNI).
- Follow SOLID where applicable; prefer small, testable modules.
- Prioritize readability, maintainability, and idiomatic style.
- Avoid magic numbers and hidden side effects; prefer explicit types and tests.

Evaluation checklist (self-check): problem fit, completeness, simplicity, feasibility, impact, improvement opportunities, minimal reproducible example, edge cases, validation plan, clarity. If ambiguous, ask clarifying questions.

中文说明（供本地开发者参考）：

此文件为模型的 system prompt（短、严格、只供 AI 加载），请勿直接编辑。更详细的项目说明与示例请编辑 `.claude/project-instruction.md`（可由人类维护）。

核心要点：

- 简洁优先；只实现必需功能。
- 模块职责单一，接口小而明确。
- 严格类型与测试；禁止无理由使用 any。
- 生成代码需附带简单自检与验证思路（如何验证、覆盖哪些边界）。

# Next.js 项目开发规范（精简版）

此文件为项目核心开发规范，AI 和开发者必须严格遵守。

## 🚨 核心开发规范 (必须严格遵守)

### 1. 技术栈强制规范

#### Next.js App Router

- ✅ 使用Nextjs 15+，最新版本
- ✅ 使用 App Router 架构（`app/` 目录）
- ✅ 默认使用server component，只有需要交互的使用 client component
- ✅ 客户端组件必须标记 `"use client"`（有状态/事件/浏览器API）
- ✅ 服务端组件默认无需标记（纯展示/数据获取）

#### API 和组件选择

- ✅ 必须使用最新稳定 API，禁止 deprecated/legacy 版本
- ✅ Modal/Select/Table/Popover → 使用项目封装组件
- ✅ 文本输入 → 使用 MUI `OutlinedInput`（❌ 禁止 `TextField`）
- ✅ 其他组件 → 优先使用 MUI 原生组件

#### MUI v7 使用规范

- ✅ 当前项目使用 MUI v7.2.0，必须使用最新语法
- ✅ Grid 布局使用新语法：`import {Grid} from '@mui/material'`
- ✅ Grid 尺寸使用 `size` 属性：`<Grid size={{ xs: 12, md: 6 }}>`
- ❌ 禁止使用旧版 Grid 语法（item/xs/sm/md 作为独立属性）

### 2. TypeScript 规范

- ❌ **禁止 any 类型**（使用 unknown 代替）
- ✅ 开启 strict 模式
- ✅ API 必须定义完整类型
- ✅ 组件 Props 必须显式定义 interface

```typescript
// ✅ 正确
function parseData(input: unknown): string {
  if (typeof input === "string") return input;
  throw new Error("Invalid input");
}

// ❌ 错误
function parseData(input: any): string { return input; }
```

### 3. 状态管理 (Zustand)

#### 模块化结构

```bash
store/
└── [moduleName]/
    ├── index.ts        # 统一导出
    ├── types.d.ts      # 类型定义  
    ├── store.ts        # Store 创建
    └── api.ts          # API 调用（必须）
```

#### 核心规则

- API 调用必须在 `store/[module]/api.ts`
- 持久化仅用于用户配置（禁止敏感数据）
- Store 命名: `useModuleStore` 格式

### 4. 样式规范

#### 优先级

1. MUI Theme 配置（全局样式）
2. 组件 sx 属性（局部覆盖）
3. ❌ 禁止 CSS Modules、裸 CSS、magic number

```typescript
// ✅ 正确
<Box sx={{ 
  color: 'primary.main',
  spacing: theme.spacing(2),
  typography: 'h5'
}} />

// ❌ 错误
<Box sx={{ color: '#001C5B', margin: '13px' }} />
```

### 5. 表单开发

使用 React Hook Form + Zod + MUI

```tsx
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1, "必填"),
  email: z.string().email("格式错误")
});

const { control, handleSubmit } = useForm({
  resolver: zodResolver(schema)
});
```

## 📁 项目结构

```text
src/
├── app/                # Next.js App Router
├── components/         # UI组件库
│   ├── modal/         # ⭐ 必须使用
│   ├── select/        # ⭐ 必须使用
│   ├── table/         # ⭐ 必须使用
│   └── popover/       # ⭐ 必须使用
├── store/             # Zustand状态管理
│   └── [module]/
│       ├── index.ts   # 导出
│       ├── types.d.ts # 类型
│       ├── store.ts   # Store
│       └── api.ts     # API
├── lib/               # 工具库
│   ├── fetch/         # HTTP请求
│   ├── cookie/        # Cookie
│   └── localStorage/  # 本地存储
└── types/             # 全局类型
```

## 📚 组件使用快速参考

### 核心组件示例

```typescript
// Modal
import Modal from "@/components/modal";
<Modal open={open} onClose={onClose} title="标题" onOk={handleSubmit}>
  内容
</Modal>

// Select
import Select from "@/components/select";
<Select options={options} value={value} onChange={onChange} />

// Table
import Table from "@/components/table";
<Table columns={columns} dataSource={data} />

// Toast
import Toast from "@/components/toast";
Toast.success("成功");

// OutlinedInput（替代TextField）
import { OutlinedInput } from "@mui/material";
<OutlinedInput value={value} onChange={handleChange} size="small" fullWidth />

// Grid布局（MUI v7 最新API）
import { Grid } from '@mui/material';
<Grid container spacing={2}>
  <Grid size={12}>响应式内容</Grid>
</Grid>

// Stack布局
import Stack from '@mui/material/Stack';
<Stack direction="row" spacing={2}>
  <Item>Item 1</Item>
</Stack>
```

### 布局选择指南

| 使用场景 | 推荐组件 | 说明 |
|----------|----------|------|
| 表单字段、按钮组 | Stack | 一维排列 |
| 页面布局、卡片网格 | Grid | 二维网格 |
| 工具栏、导航 | Stack direction="row" | 水平排列 |

### 工具类

```typescript
// HTTP请求
import { get, post } from "@/lib/fetch";
await get("/api/users", { page: 1 });
await post("/api/users", userData);

// Cookie
import Cookie from "@/lib/cookie";
Cookie.setCookie("key", "value", 7);
Cookie.getCookie("key");

// LocalStorage  
import localStorage from "@/lib/localStorage";
localStorage.setItem("key", value);
localStorage.getItem("key");
```

## 📝 Zustand 状态管理示例

```typescript
// store/user/types.d.ts
export interface UserState {
  user: User | null;
  loading: boolean;
}

export interface UserActions {
  setState: (newState: Partial<UserState>) => void;
  fetchUser: () => Promise<void>;
}

export type UserStore = UserState & UserActions;

// store/user/store.ts
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export const useUserStore = create<UserStore>()(
  devtools(
    persist(
      (set, get) => ({
        // 初始状态
        user: null,
        loading: false,
        
        // Actions
        setState: (newState) => set(newState),
        fetchUser: async () => {
          set({ loading: true });
          const user = await getUserApi();
          set({ user, loading: false });
        }
      }),
      { name: "user-store" }
    )
  )
);

// store/user/api.ts  
import { get } from "@/lib/fetch";

export const getUserApi = async (): Promise<User> => {
  return await get("/api/user");
};
```

## 📖 MUI 组件定制

在 `src/components/ThemeProvider/themes/custom/components.ts` 中统一管理所有MUI组件定制。

### MUI variants 自定义规则

`variants` 配置必须与 `styleOverrides` 同级别，不能嵌套在 `root` 内部：

```typescript
// 1. 声明新的 variant 类型
declare module "@mui/material/Paper" {
  interface PaperPropsVariantOverrides {
    panel: true;
  }
}

// 2. 在组件配置中定义 variants
MuiPaper: {
  styleOverrides: {
    root: { /* 通用样式 */ }
  },
  variants: [  // ✅ 与 styleOverrides 同级
    {
      props: { variant: "panel" },
      style: { /* panel样式 */ }
    }
  ]
}
```

---

**重构完成！** 文档已精简为核心规范，去除了大量冗余内容和重复示例。



# Next.js Server & Client Components 官方指南

> 基于 Next.js 15+ 官方文档整理的 Server Components 和 Client Components 完整开发指南

## 📖 目录

- [核心概念](#核心概念)
- [何时使用 Server 和 Client Components](#何时使用-server-和-client-components)
- [工作原理](#工作原理)
- [实践示例](#实践示例)
- [数据传递模式](#数据传递模式)
- [组件嵌套模式](#组件嵌套模式)
- [Context Providers](#context-providers)
- [第三方组件处理](#第三方组件处理)
- [环境隔离和安全](#环境隔离和安全)
- [性能优化](#性能优化)
- [最佳实践](#最佳实践)

## 🎯 核心概念

### Server 和 Client Components 的不同能力

**Server 环境优势：**
- 靠近数据源（数据库、API）
- 安全访问 API 密钥和敏感信息
- 减少客户端 JavaScript 包大小
- 提升首次内容绘制(FCP)性能
- 支持渐进式流式传输

**Client 环境优势：**
- 状态管理和事件处理
- 浏览器 API 访问
- 用户交互和实时更新
- 自定义 React hooks

## 🔄 何时使用 Server 和 Client Components

### 使用 Client Components 的场景

```typescript
// 需要状态和事件处理器
"use client";

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{count} likes</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}
```

**Client Components 适用场景：**
- ✅ 状态和事件处理器（onClick, onChange）
- ✅ 生命周期逻辑（useEffect）
- ✅ 浏览器专用 API（localStorage, window, Navigator.geolocation）
- ✅ 自定义 hooks

### 使用 Server Components 的场景

```typescript
// 默认 Server Component，无需声明
import LikeButton from '@/app/ui/like-button';
import { getPost } from '@/lib/data';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);

  return (
    <div>
      <main>
        <h1>{post.title}</h1>
        <LikeButton likes={post.likes} />
      </main>
    </div>
  );
}
```

**Server Components 适用场景：**
- ✅ 从数据库或 API 获取数据
- ✅ 使用 API 密钥、tokens 等敏感信息
- ✅ 减少客户端 JavaScript 量
- ✅ 改善首次内容绘制(FCP)和 SEO
- ✅ 流式传输内容

## ⚙️ 工作原理

### 服务端渲染流程

1. **Server 端**：
   - Next.js 使用 React API 协调渲染
   - 按路由段（layouts 和 pages）分割渲染工作
   - Server Components 渲染成 React Server Component Payload (RSC Payload)
   - Client Components 和 RSC Payload 预渲染为 HTML

2. **Client 端（首次加载）**：
   - HTML 立即显示非交互预览
   - RSC Payload 协调 Client 和 Server 组件树
   - JavaScript 水合 Client Components，使应用可交互

3. **后续导航**：
   - RSC Payload 预取和缓存，实现即时导航
   - Client Components 完全在客户端渲染

### React Server Component Payload (RSC)

RSC Payload 是已渲染 React Server Components 树的紧凑二进制表示，包含：
- Server Components 的渲染结果
- Client Components 渲染位置的占位符和 JavaScript 文件引用
- 从 Server Component 传递给 Client Component 的 props

## 💡 实践示例

### 使用 Client Components

```typescript
// app/ui/counter.tsx
"use client";

import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>{count} likes</p>
      <button onClick={() => setCount(count + 1)}>Click me</button>
    </div>
  );
}
```

**重要特性：**
- `"use client"` 声明 Server 和 Client 模块图边界
- 标记后所有导入和子组件都属于客户端包
- 无需为每个客户端组件添加指令

### 减少 JavaScript 包大小

优化策略：将 `"use client"` 添加到特定交互组件，而非大部分 UI

```typescript
// app/layout.tsx - 大部分保持 Server Component
import Search from './search';  // Client Component
import Logo from './logo';      // Server Component

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <nav>
        <Logo />    {/* 静态组件 */}
        <Search />  {/* 交互组件 */}
      </nav>
      <main>{children}</main>
    </>
  );
}
```

```typescript
// app/ui/search.tsx - 只有搜索功能需要客户端
"use client";

export default function Search() {
  // 搜索交互逻辑
}
```

## 📊 数据传递模式

### Server 传递数据给 Client Components

```typescript
// app/[id]/page.tsx - Server Component
import LikeButton from '@/app/ui/like-button';
import { getPost } from '@/lib/data';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPost(id);

  return <LikeButton likes={post.likes} />;
}
```

```typescript
// app/ui/like-button.tsx - Client Component
"use client";

export default function LikeButton({ likes }: { likes: number }) {
  // Client 端交互逻辑
}
```

**⚠️ 重要限制：** 传递给 Client Components 的 props 必须是 React 可序列化的数据

### 使用 use Hook 流式传输数据

也可以通过 `use` Hook 从 Server Component 流式传输数据到 Client Component：

```typescript
// Server Component 中使用 Suspense 和流式数据
<Suspense fallback={<Loading />}>
  <StreamingClientComponent />
</Suspense>
```

## 🧩 组件嵌套模式

### Server Component 作为 Client Component 的 children

常见模式：使用 `children` 在 Client Component 中创建 Server Component 插槽

```typescript
// app/ui/modal.tsx - Client Component
"use client";

export default function Modal({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>;
}
```

```typescript
// app/page.tsx - Server Component
import Modal from './ui/modal';
import Cart from './ui/cart';

export default function Page() {
  return (
    <Modal>
      <Cart />  {/* Server Component 作为 children 传递 */}
    </Modal>
  );
}
```

**渲染顺序：** 所有 Server Components 在服务器预先渲染，RSC payload 包含 Client Components 在组件树中的渲染位置引用。

## 🌐 Context Providers

React context 在 Server Components 中不受支持，需要创建 Client Component 提供者：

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
// app/layout.tsx - Server Component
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

**优化提示：** 尽可能深入地渲染 providers，这样 Next.js 更容易优化 Server Components 的静态部分。

## 📦 第三方组件处理

对于依赖客户端功能但没有 `"use client"` 指令的第三方组件，需要包装处理：

### Client Component 中使用第三方组件

```typescript
// app/gallery.tsx
"use client";

import { useState } from 'react';
import { Carousel } from 'acme-carousel';

export default function Gallery() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(true)}>View pictures</button>
      {isOpen && <Carousel />}  {/* 在 Client Component 中正常工作 */}
    </div>
  );
}
```

### 包装第三方组件供 Server Component 使用

```typescript
// app/carousel.tsx - 包装组件
"use client";

import { Carousel } from 'acme-carousel';

export default Carousel;
```

```typescript
// app/page.tsx - Server Component
import Carousel from './carousel';

export default function Page() {
  return (
    <div>
      <p>View pictures</p>
      <Carousel />  {/* 现在可以在 Server Component 中使用 */}
    </div>
  );
}
```

**组件库作者建议：** 在依赖客户端功能的入口点添加 `"use client"` 指令，让用户可以直接在 Server Components 中导入而无需包装。

## 🔒 环境隔离和安全

### 防止环境污染

使用 `server-only` 包防止服务端代码意外泄露到客户端：

```typescript
// lib/data.ts
import 'server-only';

export async function getData() {
  const res = await fetch('https://external-service.com/data', {
    headers: {
      authorization: process.env.API_KEY,  // 服务端安全
    },
  });

  return res.json();
}
```

如果在 Client Component 中导入此模块，会产生构建时错误。

### 环境变量规则

```typescript
// Server Component 中
const secretKey = process.env.API_KEY;           // ✅ 可用
const publicKey = process.env.NEXT_PUBLIC_KEY;   // ✅ 可用

// Client Component 中
const secretKey = process.env.API_KEY;           // ❌ 空字符串
const publicKey = process.env.NEXT_PUBLIC_KEY;   // ✅ 可用
```

**安全机制：** Next.js 只将 `NEXT_PUBLIC_` 前缀的环境变量包含在客户端包中，其他变量被替换为空字符串。

### 安装环境隔离包

```bash
pnpm add server-only
# 或用于客户端专用逻辑
pnpm add client-only
```

**注意：** Next.js 内部处理这些导入以提供更清晰的错误信息，NPM 包内容本身不被使用。

## ⚡ 性能优化

### 动态导入懒加载

```typescript
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <div>Loading...</div>,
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

### 数据获取模式

**Server Component 中：**
```typescript
export default async function Page() {
  // 直接 fetch，支持缓存和重新验证
  const data = await fetch('https://api.example.com/data', {
    next: { revalidate: 3600 }, // 缓存1小时
  }).then(res => res.json());

  return <div>{data.title}</div>;
}
```

**Client Component 中：**
```typescript
"use client";

import useSWR from 'swr';

export default function ClientComponent({ initialData }) {
  const { data, error } = useSWR('/api/data', fetcher, {
    fallbackData: initialData, // 使用服务端预取数据
  });

  if (error) return <div>加载失败</div>;
  return <div>{data?.title}</div>;
}
```

## 🏆 最佳实践

### 1. 组件选择策略

```typescript
// ✅ 推荐：默认使用 Server Components
export default function Page() {
  return (
    <div>
      <StaticHeader />        {/* Server Component */}
      <InteractiveContent />  {/* Client Component */}
      <StaticFooter />        {/* Server Component */}
    </div>
  );
}
```

### 2. 错误处理

```typescript
// error.tsx - 必须是 Client Component
"use client";

export default function Error({ error, reset }) {
  return (
    <div>
      <h2>出错了!</h2>
      <button onClick={reset}>重试</button>
    </div>
  );
}
```

### 3. 类型安全

```typescript
interface PageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Page({ params, searchParams }: PageProps) {
  const { id } = await params;
  // 类型安全的参数访问
}
```

### 4. 表单处理模式

```typescript
// page.tsx - Server Component 布局
export default function FormPage() {
  return (
    <div>
      <h1>用户注册</h1>
      <RegisterForm />
    </div>
  );
}

// RegisterForm.tsx - Client Component 交互
"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

export default function RegisterForm() {
  const { register, handleSubmit } = useForm({
    resolver: zodResolver(schema),
  });

  // 表单处理逻辑
}
```

## ⚠️ 常见陷阱

### 1. 组件边界错误

```typescript
// ❌ 错误：Server Component 中使用 React hooks
export default function ServerPage() {
  const [state, setState] = useState(); // 编译错误！
  return <div>...</div>;
}

// ✅ 正确：分离关注点
export default function ServerPage() {
  return (
    <div>
      <StaticContent />
      <InteractiveClient />
    </div>
  );
}
```

### 2. Props 序列化限制

```typescript
// ❌ 错误：传递不可序列化的 props
export default function ServerPage() {
  const handleClick = () => console.log('clicked');
  return <ClientComponent onCallback={handleClick} />; // 错误！
}

// ✅ 正确：只传递可序列化数据
export default function ServerPage() {
  const data = { id: 1, name: 'example' };
  return <ClientComponent data={data} />;
}
```

### 3. 环境变量混淆

```typescript
// ❌ 错误：Client Component 中访问服务端环境变量
"use client";

export default function ClientComponent() {
  const secret = process.env.SECRET_KEY; // undefined!
  return <div>{secret}</div>;
}

// ✅ 正确：使用公开环境变量或通过 props 传递
export default function ClientComponent({ data }: { data: string }) {
  const publicKey = process.env.NEXT_PUBLIC_API_KEY; // 可用
  return <div>{data}</div>;
}
```

## 🚀 下一步

深入了解相关 API：

- **`use client` 指令**：标记客户端组件边界
- **动态导入**：优化客户端包大小
- **Suspense**：处理异步组件加载
- **Error Boundaries**：错误处理策略
- **流式传输**：渐进式内容加载

通过遵循这些指南，您可以充分利用 Next.js 15+ 的 Server 和 Client Components 架构，构建高性能、可维护的现代 Web 应用。