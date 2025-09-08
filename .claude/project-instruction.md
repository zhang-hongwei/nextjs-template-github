<!-- EDITABLE: project instruction for human developers. Keep examples and detailed rules here. -->

# 项目说明与开发规范（可编辑）

此文件为项目的详细开发规范与示例，供人类开发者维护与参考。
系统提示（`.claude/claude.md`）包含模型行为约束，优先用于 AI 加载；本文件用于记录完整规范、示例与如何在本仓库中实施。

## 🤖 AI 代码生成规则（Claude Code 必读）

### 生成代码前必须检查：
1. **组件类型判断**：判断是 Server Component 还是 Client Component
2. **组件选择**：根据组件选择规则使用正确的组件
3. **类型定义**：确保所有类型都有明确定义，避免使用 `any`

### 决策优先级：
1. 类型安全 > 代码简洁
2. 项目封装组件 > MUI原生组件  
3. 明确的类型 > unknown > any（最后手段）

### 错误处理原则：
- 遇到不确定的类型时，先尝试推断或查找已有类型定义
- 必须使用 any 时，添加注释说明原因
- 使用 `// @ts-expect-error` 而不是 `// @ts-ignore`

## 🚨 核心开发规范 (必须严格遵守)

### 0. 组件库API使用规范

**永远使用最新API，抛弃过时语法**

- ✅ 必须使用组件库、框架、包的最新稳定API
- ❌ 禁止使用已标记为deprecated的API
- ❌ 禁止使用legacy版本的组件
- ✅ 定期检查依赖版本，升级到最新稳定版
- ✅ 查阅官方文档，学习新API的最佳实践

### 0.1 Next.js开发规范

**App Router + Server/Client组件规范**

- ✅ 使用App Router架构（`app/`目录结构）
- ✅ 正确区分Server Components和Client Components
- ✅ Server组件：纯展示、数据获取的组件（**默认，无需任何标记**）
- ✅ Client组件：有交互、状态、事件处理、使用浏览器API的组件（**需要在文件顶部添加 `"use client"`**）
- ⚠️ **重要**：不是所有组件都需要 `"use client"`，优先使用 Server Components

```typescript
// ✅ 客户端组件（有状态、事件处理）
"use client";

import { useState } from 'react';
import { Button } from '@mui/material';

export default function InteractiveComponent() {
  const [count, setCount] = useState(0);
  
  return (
    <Button onClick={() => setCount(count + 1)}>
      点击: {count}
    </Button>
  );
}

// ✅ 服务端组件（纯展示、数据获取）
// 无需"use client"
export default function StaticComponent() {
  return <Box>静态内容</Box>;
}
```

## 📚 文档导航

### 核心开发规范（必读）

- [核心开发规范](#-核心开发规范-必须严格遵守)
- [1. 组件开发规范](#1-组件开发规范)
- [2. 状态管理规范 (Zustand)](#2-状态管理规范-zustand)
- [3. TypeScript 类型规范](#3-typescript-类型规范)

### 编码规范（建议遵守）

- [项目结构](#项目结构)
- [4. 样式规范](#4-样式规范)
- [5. 错误处理规范](#5-错误处理规范)
- [6. 表单开发规范](#6-表单开发规范)
- [7. 核心组件使用指南](#7-核心组件使用指南)
- [8. 工具类](#8-工具类)
- [9. 导入规范](#9-导入规范)
- [10. MUI组件定制](#10-mui组件定制)

## 项目结构

<!-- AI_CONTEXT: 这是项目开发规范文档，请在每次开发任务前仔细阅读 -->

```text
src/
├── app/                   # Next.js App Router 页面路由
│   ├── (manage)/         # 管理后台路由组
│   ├── (screen)/         # 大屏展示路由组
│   └── layout.tsx        # 根布局
├── components/           # 通用组件库
│   ├── charts/          # 图表组件 (基于ECharts)
│   ├── screen/          # 大屏展示专用组件
│   ├── layout/          # 布局相关组件 (WebSocket, Provider)
│   ├── modal/           # 弹窗组件 ⭐ 必须使用
│   ├── select/          # 选择器组件 ⭐ 必须使用
│   ├── table/           # 表格组件 ⭐ 必须使用
│   ├── popover/         # 浮层组件 ⭐ 必须使用
│   ├── form/            # 表单相关组件
│   ├── toast/           # 消息提示组件
│   ├── ThemeProvider/   # MUI主题管理组件
│   ├── react-error-boundary/ # 错误边界组件
│   ├── icons/           # 自定义图标组件 (160+ SVG图标)
│   ├── tree/            # 树形组件
│   ├── calendar/        # 日历组件
│   ├── loading/         # 加载组件
│   ├── input/           # 输入组件
│   ├── Textarea/        # 文本域组件
│   └── ...              # 其他通用UI组件
├── hooks/               # 自定义React Hooks
├── lib/                 # 第三方库封装和工具函数
│   ├── fetch/           # HTTP请求封装 (get, post, 类型定义)
│   ├── cookie/          # Cookie操作工具 (set, get, delete)
│   └── localStorage/    # 本地存储工具 (set, get, remove)
├── store/               # 状态管理 (Zustand)
│   ├── global/          # 全局状态模块
│   ├── user/            # 用户状态模块
│   ├── [modules]/       # 业务模块状态
│   └── 每个模块包含：
│       ├── index.ts         # 统一导出
│       ├── types.d.ts       # 类型定义
│       ├── initialState.ts  # 初始状态
│       ├── actions.ts       # 状态操作
│       ├── store.ts         # Store创建
│       └── api.ts           # API调用（可选）
├── types/               # TypeScript类型定义
├── utils/               # 工具函数
├── const/               # 常量定义
├── package.json         # 项目依赖配置
├── tsconfig.json        # TypeScript配置
├── next.config.ts       # Next.js框架配置
└── .claude/project-instruction.md # 开发文档
```

## 1. 组件开发规范

### 1.1 组件使用优先级 ⭐⭐⭐

**组件选择决策树（按顺序判断）：**

1. **必须使用项目封装组件的场景：**
   - Modal → 使用 `@/components/modal`
   - Select → 使用 `@/components/select`  
   - Table → 使用 `@/components/table`
   - Popover → 使用 `@/components/popover`

2. **输入框组件规则：**
   - 文本输入 → 使用 MUI `OutlinedInput`（❌ 禁止使用 `TextField`）
   - 文本域 → 使用 `@/components/Textarea`

3. **其他所有组件：**
   - 优先使用 MUI 原生组件（@mui/material）

```typescript
// ✅ Modal，Select，Table,Popover这几个组件，必须使用项目封装组件
import Modal from "@/components/modal";
import Select from "@/components/select"; 
import Table from "@/components/table";
import Popover from "@/components/popover";

// ❌ 禁止使用 MUI 原生组件
import { Modal, Select, AutoCompelete, Popover , TextField} from '@mui/material'; // 禁止！
```

### 1.2 组件层级规范

- `components/*` → 基础组件（无业务逻辑，可复用)

### 1.3 严格规则

- ✅ UI 组件必须纯净（无业务逻辑）
- ❌ 禁止业务逻辑放在 UI 组件内
- ✅ 业务逻辑必须放在 store 或 hooks

## 2. 状态管理规范 (Zustand)

### 2.1 模块化架构（强制结构）

```bash
store/
├── global/        # 全局状态（主题、用户信息等）
├── user/          # 用户相关状态
└── [moduleName]/      # 业务模块状态
    ├── index.ts        # TypeScript统一导出入口
    ├── types.d.ts      # 类型定义
    ├── initialState.ts # 初始状态
    ├── actions.ts      # 状态操作方法
    ├── store.ts        # Store 创建
    └── api.ts          # API 调用
```

### 2.2 核心代码模板

#### 2.2.1 类型定义规范 (`types.d.ts`)

```typescript
// 状态接口
export interface ModuleState {
  // 状态属性
}

// 操作接口
export interface ModuleActions {
  setState: (newState: Partial<ModuleState>) => void;
  // 其他操作方法
}

// Store 类型
export type ModuleStore = ModuleState & ModuleActions;

// API 参数和响应类型
export interface ApiParams {
  // 请求参数
}
```

#### 2.2.2 初始状态 (`initialState.ts`)

```typescript
import { ModuleState } from "./types";

export const ModuleInitialState: ModuleState = {
  // 初始值
};
```

#### 2.2.3 状态操作 (`actions.ts`)

```typescript
import { StateCreator } from "zustand";
import { ModuleStore } from "./types";

export const createModuleActions: StateCreator<
  ModuleStore,
  [],
  [],
  ModuleActions
> = (set, get) => ({
  // 基础状态操作
  setState: (newState: Partial<ModuleState>) => {
    set((state: ModuleState) => ({ ...state, ...newState }));
  },
  
  // 业务操作方法
  // 示例：异步操作
  fetchData: async () => {
    const data = await getDataApi({});
    set({ data });
  }
});
```

#### 2.2.4 Store 创建 (`store.ts`)

```typescript
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export const useModuleStore = create<ModuleStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...ModuleInitialState,
        ...createModuleActions(set, get),
      }),
      {
        name: "Module-store",
        partialize: (state) => ({}), // 选择持久化的状态
      }
    ),
    { name: "Module-store" }
  )
);
```

#### 2.2.5 API 层（API 调用规范）(`api.ts`)

```typescript
import { get, post } from "@/lib/fetch";
import { API_PREFIX } from "@/const/prefix";

/**
 * @description 查询方案设备表列表
 *
 * @tags 用于上级平台调用方案模块
 * @name getPageDeviceApi
 * @summary 分页查询方案设备表列表
 * @request GET:/higherScheme/pageDevice
 */
export const getDataApi = async (
  query?: GetPageDeviceParams
): Promise<ApiResponse<PageDeviceData>> => {
  return await get(`${API_PREFIX}/endpoint`, query);
};

/**
 * @description 保存方案设备数据
 *
 * @tags 用于上级平台调用方案模块
 * @name savePageDeviceApi
 * @summary 保存方案设备数据
 * @request POST:/higherScheme/saveDevice
 */
export const saveDataApi = async (
  data?: SavePageDeviceParams
): Promise<ApiResponse<SaveResult>> => {
  return await post(`${API_PREFIX}/endpoint`, data);
};

```

### 2.3 严格规则

- 所有 API 调用必须在 `store/[module]/api.ts`
- 持久化仅用于用户偏好/配置，禁止存储敏感数据, 如账号，密码，联系方式等
- 组件调用
  - store actions
  - Actions 处理业务逻辑，调用 API
  - API 响应更新 store 状态
- Store 命名: `useModuleStore` 格式
- TypeScript: 严格类型定义，包含完整的 API 类型
- 中间件**: 开发环境启用 `devtools`，生产环境启用 `persist`

## 3. TypeScript 类型规范

### 3.1 禁止 any 类型（零容忍）

1. 公共的，通用的要写在src/types
2. 具备业务属性的，仅当前组件可用的，写在当前组件下
3. 禁止直接使用 `any` 类型
4. 如确需绕过类型检查，应使用 `unknown` 并在使用前做类型收窄
5. 在无法避免时，必须通过 `// @ts-expect-error` 并附带注释说明原因，禁止使用 `// @ts-ignore`

```typescript
// ✅ 正确做法
function parseData(input: unknown): string {
  if (typeof input === "string") {
    return input;
  }
  throw new Error("Invalid input");
}

// ❌ 严格禁止
function parseData(input: any): string {  // 禁止！
  return input;
}
```

### 3.2 interface vs type 规则

- 数据模型/对象结构：优先使用 `interface`（支持继承与声明合并）
- 联合类型/工具类型/函数别名：使用 `type`

```typescript
// ✅ 数据模型使用 interface
// 数据模型使用 interface
interface User {
  id: string;
  name: string;
  email: string;
}

interface AdminUser extends User {
  permissions: string[];
}

// 联合类型使用 type
type UserRole = "admin" | "editor" | "viewer";
type ApiResponse<T> = {
  data: T;
  status: number;
  message: string;
};
```

### 3.3 组件 Props 类型（必须显式）

```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
}

const Button: FC<ButtonProps> = ({ variant = 'primary', ...props }) => {
  return <button {...props} />;
};
```

### 3.4 工具类型的使用

优先使用内置工具类型，避免手动重复声明：

```typescript
// ✅ 推荐使用工具类型
type UserUpdate = Partial<User>;
type UserCreateInput = Omit<User, 'id'>;
type UserDisplayInfo = Pick<User, 'name' | 'email'>;
type UserRoleMap = Record<string, UserRole>;

// ❌ 避免手动声明
type UserUpdate = {
  id?: string;
  name?: string;
  email?: string;
};
```

### 3.5 枚举与常量

避免使用 `enum`，推荐使用 `as const` 的字面量对象：

```typescript
// ✅ 推荐
const UserRoles = {
  Admin: "admin",
  Editor: "editor",
  Viewer: "viewer",
} as const;

type UserRole = (typeof UserRoles)[keyof typeof UserRoles];

// ❌ 避免
enum UserRole {
  Admin = "admin",
  Editor = "editor", 
  Viewer = "viewer",
}
```

### 3.6 第三方库类型处理

- 使用 `@types/*` 包管理第三方库的类型
- 如果库无类型定义，必须在 `src/types/global.d.ts` 文件中补充

```typescript
// src/types/global.d.ts
declare module 'some-untyped-library' {
  export function someFunction(param: string): Promise<unknown>;
}

// 扩展全局类型
declare global {
  interface Window {
    customProperty: string;
  }
}
```

### 3.7 React 组件类型规范

```typescript
// 组件 Props 类型定义
interface ButtonProps {
  variant?: 'primary' | 'secondary';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  children: ReactNode;
}

// 使用 FC 类型（可选，但推荐显式返回类型）
const Button: FC<ButtonProps> = ({ variant = 'primary', ...props }) => {
  return <button {...props} />;
};

// Ref 转发组件
const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  return <input ref={ref} {...props} />;
});
```

### 3.8 API 响应类型定义

```typescript
// 统一的 API 响应格式
interface ApiResponse<T = unknown> {
  code: number;
  data: T;
  message: string;
  success: boolean;
}

// 具体的业务数据类型
interface GetUserListResponse {
  users: User[];
  total: number;
  page: number;
}

// API 函数类型
type GetUserListApi = () => Promise<ApiResponse<GetUserListResponse>>;
```

### 3.9 严格模式配置

确保 `tsconfig.json` 开启以下严格检查：

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "strictFunctionTypes": true,
    "noImplicitReturns": true,
    "noImplicitThis": true,
    "noUncheckedIndexedAccess": true
  }
}
```

## 📋 编码规范 (建议遵守)

## 4. 样式规范

### 4.1 优先级原则

1. MUI Theme 配置优先 - 全局颜色、间距、排版
2. 组件级 sx 局部覆盖 - 当前组件特殊需求
3. Tailwind 辅助工具类 - 仅用于快速布局

### 4.2 全局主题配置优先

- 所有颜色、间距、排版、阴影、断点统一在 `ThemeProvider/themes/custom/*` 中定义
- 公共样式必须通过 `theme.palette`、`theme.typography`、`theme.spacing` 获取

### 4.3 组件级封装

- 复杂或通用样式统一封装到 `ThemeProvider/themes/custom/components.ts` 中的 MUI 组件配置
- 示例：统一 Button 的圆角和字号，通过 theme 配置，而不是在组件里手动 `sx`

### 4.4 局部覆盖（sx）

- 当主题无法满足场景需求时，可在组件 `sx` 属性中书写样式
- 仅限当前组件所需，不得将通用样式散落在 `sx` 中，应提炼到主题

### 4.5 Tailwind 使用场景（偶尔使用）

- 仅用于快速布局（如 `flex`、`grid`、`gap`、`overflow-hidden`）或临时开发
- 禁止将颜色、字体、spacing 等覆盖写在 Tailwind 中

### 4.6 样式编码规范

- 禁止裸 CSS：禁止直接写 `style={{}}` 或 `.css` 文件
- 间距规范：必须用 `theme.spacing`（禁止写 `margin: 13px` 这类 magic number）
- 颜色规范：必须用 `theme.palette`（禁止直接写 `#001C5B`，应写 `theme.palette.primary.main`）
- 排版规范：必须用 `theme.typography`（如 `variant="h5"`，禁止自己定义 `fontSize: '20px'`）

### 4.7 禁止使用 `*.module.css`

- 原则性规则：项目中明确禁止使用 CSS Modules（`*.module.css`）文件。
- 目的：保持样式统一、可维护性，以及与 MUI Theme / `sx` / 组件样式系统一致，避免样式分散与命名冲突。
- 替代方案（优先级）：
  1. MUI Theme（全局/组件定制）— 推荐用于颜色、间距、排版、variants 和共享样式。
  2. 组件级 `sx` 属性 — 用于局部样式覆盖或响应式调整。
  3. 使用项目中的可复用组件或将常用样式抽取为主题工具函数/组件（例如 `ThemeProvider/themes/custom/components.ts`）。

```typescript
// ✅ 推荐：使用 theme
<Box sx={{ 
  color: 'primary.main',           // theme.palette.primary.main
  spacing: theme.spacing(2),       // theme.spacing(2) 
  typography: 'h5'                 // theme.typography.h5
}} />

// ❌ 禁止：裸 CSS 和 magic number
<Box sx={{ color: '#001C5B', margin: '13px' }} />
```

## 5. 错误处理规范

### 5.1 ErrorBoundary 层级策略

在 React 项目中，ErrorBoundary 主要用于捕获渲染阶段、生命周期方法以及构造函数中的运行时错误，从而避免整个应用崩溃并提供友好的降级 UI。

### 5.2 错误边界层级策略

1. **全局层级**
   - 在 `app/layout.tsx` 中包裹全局 ErrorBoundary，兜底处理未被捕获的异常
   - 提供：错误提示信息、刷新页面按钮、错误日志上报

2. **页面级别**
   - 复杂页面必须有 ErrorBoundary（兜底 UI）
   - 保证单个页面异常不会影响整个应用

3. **模块级别**
   - Charts/第三方组件必须单独 ErrorBoundary
   - 高风险组件：动态加载组件（next/dynamic）、依赖第三方库渲染的组件、用户输入密集型组件

4. **接口错误**
   - 统一处理 API 错误响应

### 5.3 不需要 ErrorBoundary 的场景

- 简单的展示型组件（如按钮、标签、图标）无需单独包裹
- 内部已通过类型检查和单元测试覆盖的低风险组件，可以依赖全局 ErrorBoundary

### 5.4 使用规范

- ErrorBoundary 组件必须统一封装（如 `components/react-error-boundary`），禁止开发者随意创建不同风格的 ErrorBoundary
- 在捕获错误时，必须调用日志上报方法 `logError(error, info)`，保证错误可追踪
- 在 Storybook 中，需提供带 ErrorBoundary 包裹的示例，方便调试 UI 兼容性

```tsx
import { ErrorBoundaryProvider } from "@/components/react-error-boundary";
<ErrorBoundaryProvider>
  <App />
</ErrorBoundaryProvider>
```

## 6. 表单开发规范

使用 React Hook Form + Material-UI + Zod 校验，这是项目的标准表单结构

- 表单使用 FormControl + FormLabel + Controller 结构
- ✅ 表单验证必须用 Zod
- ❌ 禁止组件内 if-else 校验
- ✅ 所有字段必须有 FormLabel

```tsx
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FormControl, FormLabel, OutlinedInput, Stack } from "@mui/material";
import Select from "@/components/select";

// 1. Zod 校验规则（必须）
const schema = z.object({
  name: z.string().min(1, "姓名不能为空"),
  email: z.string().email("邮箱格式错误")
});

type FormData = z.infer<typeof schema>;

// 2. 表单结构（必须）
const { control, handleSubmit } = useForm<FormData>({
  resolver: zodResolver(schema)
});

// 3. 标准表单布局
<form onSubmit={handleSubmit(onSubmit)}>
  <Stack spacing={2}>
    {/* 文本字段 */}
    <FormControl fullWidth>
      <FormLabel>字段标签</FormLabel>
      <Controller
        name="fieldName"
        control={control}
        render={({ field }) => (
          <OutlinedInput {...field} size="small" fullWidth />
        )}
      />
    </FormControl>
    
    {/* 选择字段 */}
    <FormControl fullWidth>
      <FormLabel>选择字段</FormLabel>
      <Controller
        name="selectField"
        control={control}
        render={({ field }) => (
          <Select
            {...field}
            options={[{value: "1", label: "选项1"}]}
            placeholder="请选择"
          />
        )}
      />
    </FormControl>
  </Stack>
</form>
```

## 7. 核心组件使用指南

### 7.1 Modal 组件

- Modal 中不要写 Button，Modal 自带按钮

```tsx
import Modal from "@/components/modal";

<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="标题"
  onOk={async () => await handleSubmit()}
>
  <div>内容</div>
</Modal>

// 实例方法
Modal.confirm({ content: "确认？", onOk: () => {} });
Modal.success({ content: "成功！" });
```

### 7.2 Select 组件

```tsx
import Select from "@/components/select";

<Select
  options={[{value: "1", label: "选项1"}]}
  value={selectedValue}
  onChange={(value) => setValue(value)}
  formLabel="选择项"
/>
```

### 7.3 Table 组件

```tsx
import Table from "@/components/table";

<Table
  columns={columns}
  dataSource={data}
  rowSelection={{ onChange: handleSelect }}
  pagination={{ total: 100 }}
/>
```

### 7.4 Toast 组件

```tsx
import Toast from "@/components/toast";

Toast.success("成功");
Toast.error("错误");
Toast.info("信息");
Toast.warning("警告");
```

### 7.5 Stack 布局（一维排列）

- Stack 本质上就是一个基于 Flexbox 的容器封装
- Stack = Flexbox 容器
- 默认 `flex-direction: column`（垂直堆叠）
- 可以通过 `direction` 改成 `row`（水平排列）
- `spacing` 会转成 gap 或者 margin（新版本推荐用 gap，通过 useFlexGap 控制）
- 👉 所以可以理解为：Stack 是对 Flexbox 的一维布局封装，帮你省去写一堆 `display: flex; flex-direction; gap;` 的样式

```tsx
import Stack from '@mui/material/Stack';

// 垂直布局（默认）
<Stack spacing={2}>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
</Stack>

// 水平布局
<Stack direction="row" spacing={2}>
  <Item>Item 1</Item>
  <Item>Item 2</Item>
</Stack>

// 响应式
<Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 2 }}>
  {/* 内容 */}
</Stack>
```

### 7.6 Grid 布局（二维网格）- 使用最新API

```tsx
import Grid from '@mui/material/Grid';

// ✅ MUI v7 最新Grid组件用法（推荐）
<Grid container spacing={2}>
  <Grid size={8}>内容1</Grid>
  <Grid size={4}>内容2</Grid>
</Grid>

// ✅ 响应式布局
<Grid container spacing={2}>
  <Grid size={{ xs: 12, sm: 6, md: 4 }}>响应式内容</Grid>
  <Grid size={{ xs: 12, sm: 6, md: 8 }}>其他内容</Grid>
</Grid>

// ✅ 单一尺寸值
<Grid size={6}>固定6列</Grid>

// ✅ 自适应增长
<Grid size="grow">自适应</Grid>

// ❌ 旧版语法（禁止使用）
<Grid item xs={12} sm={6} md={4}>旧语法</Grid>

// 注意：
// - 新版Grid所有项目默认为item，无需指定item属性
// - 使用size属性替代xs/sm/md等单独属性
// - 支持offset偏移：offset={{ xs: 2, sm: 1 }}
```

### 7.7 布局选择指南

| 特性 | Stack | Grid |
|------|-------|------|
| **维度** | 一维布局（行或列） | 二维布局（行和列） |
| **用途** | 简单的垂直/水平排列 | 复杂的网格布局 |
| **底层技术** | Flexbox | CSS Grid |
| **响应式** | direction={{ xs: 'column', sm: 'row' }} | size={{ xs: 12, sm: 6, md: 4 }} |
| **间距** | spacing={2} | spacing={2} |
| **对齐** | alignItems, justifyContent | 通过 Grid 项目控制 |

| 使用场景 | 推荐布局 | 说明 |
|----------|----------|------|
| 表单字段、按钮组 | Stack | 一维排列，简单直观 |
| 页面布局、卡片网格 | Grid | 二维网格，复杂响应式 |
| 工具栏、导航菜单 | Stack direction="row" | 水平一维排列 |

### 7.8 Panel 组件（大屏专用）

- 路径: `src/components/screen/panel.tsx`
- 用途: 通用面板容器，蓝色边框设计
- Props: `children`, `width`(默认240px), `height`(默认256px), `borderRadius`(默认2px)

### 7.9 OutlinedInput 组件

- 禁止使用TextField组件，要使用OutlinedInput替代
- 路径: `@mui/material/OutlinedInput`
- 用途: Material-UI 的标准输入框组件
- 常用 Props:
  
```tsx
<OutlinedInput
  value={value}
  onChange={handleChange}
  placeholder="请输入内容"
  type="text"          // text, password, number, email 等
  size="small"         // small, medium (默认)
  fullWidth            // 填充父容器宽度
  multiline            // 多行文本
  rows={4}             // 多行时的行数
  disabled             // 禁用状态
  error                // 错误状态
  startAdornment={<Icon />}  // 前缀图标
  endAdornment={<Icon />}    // 后缀图标
  inputProps={{
    maxLength: 100,    // 最大长度
    autoComplete: "off" // 自动完成
  }}
/>
```

### 7.10 Popover 组件

- 路径: `src/components/popover/index.tsx`
- 用途: 浮层弹出组件
- Props: `open`, `onOpenChange`, `content`, `children`, `trigger`('click'|'hover'), `placement`

```tsx
<Popover
  open={open}
  onOpenChange={setOpen}
  content={<Panel>内容</Panel>}
  trigger="click"
>
  <Button>触发器</Button>
</Popover>
```

### 7.11 Textarea 组件

- 路径: `src/components/Textarea/index.tsx`
- Props: `showCount`, `maxLength`, `value`, `error`

```tsx
<Textarea
  showCount
  maxLength={200}
  value={text}
  onChange={(e) => setText(e.target.value)}
/>
```

## 8. 工具类

### 8.1 Cookie

```tsx
import Cookie from "@/lib/cookie";
Cookie.setCookie("key", "value", 7);
const value = Cookie.getCookie("key");
Cookie.deleteCookie("key");
```

### 8.2 HTTP 请求

```tsx
import { get, post } from "@/lib/fetch";
const result = await get("/api/users", { page: 1 });
const response = await post("/api/users", userData);
```

### 8.3 LocalStorage

```tsx
import localStorage from "@/lib/localStorage";
localStorage.setItem("key", value);
const storedValue = localStorage.getItem("key");
localStorage.removeItem("key");
```

## 9. 导入规范

```typescript
// 第三方库
import React from 'react';
import Button from '@mui/material/Button';

// 项目内部
import { Modal } from '@/components/modal';
import { useUserStore } from '@/store/user';
```

## 10. MUI组件定制

### 10.1 组件主题配置

所有MUI组件的定制都在 `src/components/ThemeProvider/themes/custom/components.ts` 中统一管理。

### 10.2 MUI variants 自定义规则

MUI 组件的 `variants` 配置应该与 `styleOverrides` 中的 `root` 同级别，而不是嵌套在 `root` 内部。

```typescript
// 1. 首先声明新的 variant 类型
declare module "@mui/material/Paper" {
  interface PaperPropsVariantOverrides {
    panel: true;
  }
}

// 2. 在组件配置中定义 variants
MuiPaper: {
  styleOverrides: {
    root: {
      // 通用样式覆盖
    },
  },
  variants: [  // ✅ variants 与 root 同级别
    {
      props: { variant: "panel" },
      style: {
        // 自定义 panel variant 的样式
        background: "linear-gradient(...)",
        borderRadius: "2px",
        border: "1px solid",
      },
    },
    {
      props: { variant: "outlined" },
      style: {
        // 覆盖现有 outlined variant 的样式
      },
    },
  ],
},
```

### 10.3 使用规范

- **新增 variant**: 必须先在模块声明中扩展 `PropsVariantOverrides` 接口
- **variants 位置**: 必须与 `styleOverrides.root` 同级别，不能嵌套在 `root` 内部
- **覆盖现有 variant**: 可以直接在 `variants` 数组中重新定义样式
