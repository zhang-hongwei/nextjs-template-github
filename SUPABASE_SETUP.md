# Supabase 集成设置指南

本项目已集成 Supabase 作为数据库解决方案。

## 🚀 快速开始

### 1. 环境变量已配置

环境变量已在 `.env.local` 中设置：
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase 项目 URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Supabase 匿名密钥

### 2. 创建数据库表

在 Supabase 控制台的 SQL Editor 中运行以下脚本：

```bash
# 运行项目中的 SQL 脚本
sql/create_instruments_table.sql
```

### 3. 验证连接

访问测试页面验证 Supabase 连接：

```
http://localhost:3000/instruments
```

## 📁 文件结构

```
src/lib/supabase/
├── server.ts      # 服务端 Supabase 客户端
├── client.ts      # 客户端 Supabase 客户端  
└── types.ts       # TypeScript 类型定义

sql/
└── create_instruments_table.sql  # 数据库初始化脚本
```

## 🔧 使用方法

### Server Component 中使用

```typescript
import { createClient } from '@/lib/supabase/server';

export default async function Page() {
  const supabase = await createClient();
  const { data } = await supabase.from('instruments').select();
  return <div>{JSON.stringify(data)}</div>;
}
```

### Client Component 中使用

```typescript
"use client";

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

export default function ClientPage() {
  const [data, setData] = useState([]);
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      const { data } = await supabase.from('instruments').select();
      setData(data || []);
    }
    fetchData();
  }, []);

  return <div>{JSON.stringify(data)}</div>;
}
```

## 🔐 安全设置

- 已启用 Row Level Security (RLS)
- 公共读取权限（匿名用户可查看）
- 认证用户可进行增删改操作

## 📚 相关文档

- [Supabase Documentation](https://supabase.com/docs)
- [Next.js with Supabase](https://supabase.com/docs/guides/getting-started/quickstarts/nextjs)