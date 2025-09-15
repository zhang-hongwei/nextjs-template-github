---
description: Project directory structure overview
alwaysApply: false
---

# Next.js Template Project Structure

## 📁 项目结构

```text
nextjs-template/
├── .claude/                   # Claude AI configuration
│   └── rules/                 # Development rules and guidelines
├── .github/                   # GitHub configuration
│   └── workflows/             # CI/CD workflows
├── public/                    # Static assets
│   ├── icons/                 # Application icons
│   └── images/                # Image resources
├── src/                       # Main application source code
│   ├── app/                   # Next.js App Router
│   │   ├── globals.css        # Global styles
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   └── api/               # API routes
│   ├── components/            # Reusable UI components
│   │   ├── ui/                # Base UI components
│   │   ├── modal/             # Modal components
│   │   ├── select/            # Select components
│   │   ├── table/             # Table components
│   │   └── popover/           # Popover components
│   ├── lib/                   # Utility libraries
│   │   ├── fetch/             # HTTP request utilities
│   │   ├── cookie/            # Cookie management
│   │   └── localStorage/      # Local storage utilities
│   ├── store/                 # Zustand state management
│   │   └── [module]/          # Module-based stores
│   │       ├── index.ts       # Store exports
│   │       ├── types.d.ts     # Type definitions
│   │       ├── store.ts       # Store implementation
│   │       └── api.ts         # API calls
│   ├── styles/                # Additional styles
│   └── types/                 # Global TypeScript definitions
├── package.json               # Project dependencies
├── next.config.ts             # Next.js configuration
├── tsconfig.json              # TypeScript configuration
├── tailwind.config.ts         # Tailwind CSS configuration
└── CLAUDE.md                  # Development guidelines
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

// MUI OutlinedInput（替代TextField）
import { OutlinedInput } from "@mui/material";
<OutlinedInput value={value} onChange={handleChange} size="small" fullWidth />
```

### 布局选择指南

| 使用场景 | 推荐组件 | 说明 |
|----------|----------|------|
| 表单字段、按钮组 | Stack | 一维排列 |
| 页面布局、卡片网格 | Grid | 二维网格 |
| 工具栏、导航 | Stack direction="row" | 水平排列 |

### 工具类使用

```typescript
// HTTP请求
import { get, post } from "@/lib/fetch";
await get("/api/users", { page: 1 });
await post("/api/users", userData);

// Cookie管理
import Cookie from "@/lib/cookie";
Cookie.setCookie("key", "value", 7);
Cookie.getCookie("key");

// LocalStorage
import localStorage from "@/lib/localStorage";
localStorage.setItem("key", value);
localStorage.getItem("key");
```

## 🏗️ 架构原则

### 1. **组件层级**
- **页面组件**: `app/` 目录下的 page.tsx 文件
- **布局组件**: layout.tsx 文件，定义页面结构
- **业务组件**: 特定功能的复合组件
- **UI组件**: 可复用的基础组件

### 2. **状态管理**
- 使用 Zustand 进行状态管理
- 按功能模块组织 store
- API 调用统一放在各模块的 api.ts 中

### 3. **样式管理**
- 优先使用 MUI 组件和主题系统
- 使用 Tailwind CSS 进行快速样式开发
- 避免内联样式，使用 sx 属性或 className

### 4. **类型安全**
- 所有组件 Props 必须定义接口
- API 调用必须定义请求/响应类型
- 禁止使用 any 类型，使用 unknown 替代