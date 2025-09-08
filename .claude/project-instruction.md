<!-- EDITABLE: project instruction for human developers. Keep examples and detailed rules here. -->

# Next.js 项目开发规范（精简版）

此文件为项目核心开发规范，AI 和开发者必须严格遵守。

## 🚨 核心开发规范 (必须严格遵守)

### 1. 技术栈强制规范

#### Next.js App Router

- ✅ 使用Nextjs 15+，最新版本
- ✅ 使用 App Router 架构（`app/` 目录）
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
import { Grid2 as Grid } from '@mui/material/Grid2';
<Grid container spacing={2}>
  <Grid size={{ xs: 12, sm: 6, md: 4 }}>响应式内容</Grid>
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
