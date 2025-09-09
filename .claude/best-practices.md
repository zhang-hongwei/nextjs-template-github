# Next.js Server/Client 混合开发最佳实践

## 🎯 项目架构最佳实践

### 1. 目录结构规范
```
src/
├── app/                    # App Router 页面
│   ├── (auth)/            # 路由组：认证相关
│   │   ├── signin/
│   │   │   ├── page.tsx   # Server Component
│   │   │   └── form.tsx   # Client Component
│   │   └── layout.tsx
│   ├── dashboard/         # 仪表板页面
│   │   ├── page.tsx       # Server Component
│   │   ├── content.tsx    # Client Component
│   │   └── components/    # 页面专用组件
│   ├── layout.tsx         # 根布局 (Server)
│   └── global.css
├── components/            # 共享组件
│   ├── ui/               # 基础UI组件 (Client)
│   ├── forms/            # 表单组件 (Client)
│   ├── layout/           # 布局组件 (混合)
│   └── charts/           # 图表组件 (Client)
├── store/                # Zustand stores
├── lib/                  # 工具库
├── hooks/                # 自定义hooks
└── types/                # TypeScript类型
```

### 2. 组件命名规范
```typescript
// ✅ 推荐命名
page.tsx              // 页面入口 (Server)
layout.tsx            // 布局组件 (Server)
content.tsx           // 客户端内容 (Client)
form.tsx              // 表单组件 (Client)
UserProfileForm.tsx   // 具体表单 (Client)
MetricCard.tsx        // UI组件 (Client)
StaticHeader.tsx      // 静态组件 (Server)

// ❌ 避免命名
client-content.tsx    // 不要在文件名中标注类型
server-page.tsx       // 类型通过 "use client" 指令区分
```

## 🏗️ 组件设计原则

### 1. Server Component 设计原则
```typescript
// ✅ 单一职责：数据获取 + 布局
const UserPage = async ({ params }: { params: { id: string } }) => {
  // 只做数据预取
  const user = await getUserById(params.id);
  const permissions = await getUserPermissions(params.id);
  
  return (
    <div>
      <UserHeader user={user} />
      <UserContent 
        initialUser={user} 
        permissions={permissions}
      />
    </div>
  );
};

// ❌ 避免复杂逻辑
const BadServerPage = async () => {
  // 避免在Server Component中做复杂计算
  const data = await getData();
  const processedData = complexProcessing(data); // ❌
  const finalData = anotherProcessing(processedData); // ❌
  
  return <div>{finalData}</div>;
};
```

### 2. Client Component 设计原则
```typescript
// ✅ 合理的组件大小和职责
"use client";

interface UserProfileProps {
  initialUser: User;
  onUpdate?: (user: User) => void;
}

const UserProfile = ({ initialUser, onUpdate }: UserProfileProps) => {
  const [user, setUser] = useState(initialUser);
  const [editing, setEditing] = useState(false);
  
  // 单一职责：用户配置管理
  const handleSave = async (userData: User) => {
    const result = await updateUser(userData);
    if (result.success) {
      setUser(result.data);
      setEditing(false);
      onUpdate?.(result.data);
    }
  };

  return editing ? (
    <UserEditForm user={user} onSave={handleSave} />
  ) : (
    <UserDisplay user={user} onEdit={() => setEditing(true)} />
  );
};

// ❌ 避免过大的组件
const BadBigComponent = () => {
  // 避免在一个组件中处理太多职责
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  // ... 更多状态
  
  // 大量的处理逻辑...
  
  return (
    <div>
      {/* 大量的JSX */}
    </div>
  );
};
```

## 📊 状态管理最佳实践

### 1. Zustand Store 设计
```typescript
// ✅ 按业务域拆分Store
// stores/user/store.ts
export const useUserStore = create<UserStore>((set, get) => ({
  // 用户相关状态和操作
}));

// stores/product/store.ts
export const useProductStore = create<ProductStore>((set, get) => ({
  // 产品相关状态和操作
}));

// ❌ 避免巨大的单一Store
const BadBigStore = create((set, get) => ({
  // 用户状态
  user: null,
  // 产品状态
  products: [],
  // 订单状态
  orders: [],
  // ... 所有状态混在一起
}));
```

### 2. 状态同步策略
```typescript
// ✅ Server → Client 数据流
// page.tsx (Server)
const Page = async () => {
  const serverData = await fetchData();
  return <ClientContent initialData={serverData} />;
};

// content.tsx (Client)
const ClientContent = ({ initialData }) => {
  const [data, setData] = useState(initialData);
  
  // 客户端状态同步到Store
  useEffect(() => {
    useDataStore.getState().setData(data);
  }, [data]);
};

// ✅ 使用SWR进行客户端数据同步
const useUserData = (userId: string) => {
  return useSWR(`/api/users/${userId}`, fetcher, {
    onSuccess: (data) => {
      // 同步到全局状态
      useUserStore.getState().setUser(data);
    },
  });
};
```

## 🔄 数据获取策略

### 1. Server Side 数据获取
```typescript
// ✅ 并行数据获取
const DashboardPage = async () => {
  const [stats, users, orders] = await Promise.all([
    getStats(),
    getUsers(),
    getOrders(),
  ]);
  
  return (
    <Dashboard 
      initialStats={stats}
      initialUsers={users}
      initialOrders={orders}
    />
  );
};

// ✅ 错误处理
const DataPage = async () => {
  try {
    const data = await fetchData();
    return <Content data={data} />;
  } catch (error) {
    return <ErrorFallback error={error.message} />;
  }
};

// ✅ 缓存策略
const CachedDataPage = async () => {
  const data = await fetch('/api/data', {
    next: { 
      revalidate: 3600,  // 1小时缓存
      tags: ['data']     // 缓存标签
    }
  });
  
  return <Content data={data} />;
};
```

### 2. Client Side 数据获取
```typescript
// ✅ 使用SWR管理客户端数据
"use client";

const UserList = () => {
  const { data, error, isLoading, mutate } = useSWR('/api/users', fetcher, {
    refreshInterval: 30000, // 30秒刷新
    dedupingInterval: 5000, // 5秒去重
  });

  const handleDelete = async (id: string) => {
    await deleteUser(id);
    mutate(); // 重新验证数据
  };

  if (error) return <ErrorMessage error={error} />;
  if (isLoading) return <LoadingSpinner />;
  
  return <UserTable users={data} onDelete={handleDelete} />;
};

// ✅ 乐观更新
const TodoItem = ({ todo }: { todo: Todo }) => {
  const { mutate } = useSWR('/api/todos');
  
  const toggleComplete = async () => {
    // 乐观更新UI
    mutate(
      todos => todos.map(t => 
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      ),
      false // 不重新验证
    );
    
    // 发送API请求
    try {
      await updateTodo(todo.id, { completed: !todo.completed });
    } catch (error) {
      // 如果失败，回滚数据
      mutate();
    }
  };
};
```

## 🎨 UI组件最佳实践

### 1. MUI主题使用
```typescript
// ✅ 使用主题系统
const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: theme.palette.background.paper,
  borderRadius: theme.shape.borderRadius,
  boxShadow: theme.shadows[1],
  
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1),
  },
}));

// ✅ 响应式设计
const ResponsiveGrid = () => (
  <Grid container spacing={2}>
    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
      <Card />
    </Grid>
  </Grid>
);

// ❌ 避免硬编码样式
const BadCard = styled(Card)({
  padding: '16px',        // ❌ 硬编码
  backgroundColor: '#fff', // ❌ 硬编码颜色
  borderRadius: '8px',    // ❌ 硬编码
});
```

### 2. 组件封装
```typescript
// ✅ 创建可复用的表单组件
interface FormInputProps {
  name: string;
  label: string;
  control: Control<any>;
  rules?: RegisterOptions;
  type?: 'text' | 'email' | 'password' | 'number';
  placeholder?: string;
}

export const FormInput = ({ 
  name, 
  label, 
  control, 
  rules,
  type = 'text',
  placeholder 
}: FormInputProps) => (
  <Controller
    name={name}
    control={control}
    rules={rules}
    render={({ field, fieldState: { error } }) => (
      <FormControl fullWidth error={!!error}>
        <FormLabel>{label}</FormLabel>
        <OutlinedInput
          {...field}
          type={type}
          placeholder={placeholder}
          size="small"
        />
        {error && <FormHelperText>{error.message}</FormHelperText>}
      </FormControl>
    )}
  />
);

// ✅ 使用封装的组件
const LoginForm = () => {
  const { control } = useForm<LoginData>();
  
  return (
    <form>
      <FormInput
        name="email"
        label="邮箱"
        control={control}
        type="email"
        rules={{ required: '请输入邮箱' }}
      />
      <FormInput
        name="password"
        label="密码"
        control={control}
        type="password"
        rules={{ required: '请输入密码' }}
      />
    </form>
  );
};
```

## 🔒 安全最佳实践

### 1. 环境变量管理
```typescript
// ✅ Server Component 中使用私有环境变量
const ServerPage = async () => {
  const apiKey = process.env.SECRET_API_KEY; // ✅ 服务端安全
  const data = await fetch('/api/external', {
    headers: { Authorization: `Bearer ${apiKey}` }
  });
  
  return <Content data={data} />;
};

// ✅ Client Component 中使用公开环境变量
"use client";
const ClientComponent = () => {
  const publicKey = process.env.NEXT_PUBLIC_API_KEY; // ✅ 公开变量
  
  useEffect(() => {
    analytics.init(publicKey);
  }, []);
};

// ❌ 避免在客户端暴露私有变量
"use client";
const BadClientComponent = () => {
  const secretKey = process.env.SECRET_API_KEY; // ❌ 在客户端暴露
};
```

### 2. 数据验证
```typescript
// ✅ 使用Zod进行数据验证
const userSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  age: z.number().min(18).max(120),
});

// Server Action 中验证
export async function createUser(formData: FormData) {
  const rawData = Object.fromEntries(formData);
  
  try {
    const validatedData = userSchema.parse(rawData);
    // 处理验证后的数据
    return await saveUser(validatedData);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { error: error.errors };
    }
    throw error;
  }
}
```

## ⚡ 性能优化实践

### 1. 组件优化
```typescript
// ✅ 使用React.memo优化重渲染
const ExpensiveComponent = memo(({ data, onUpdate }) => {
  const processedData = useMemo(() => {
    return complexProcessing(data);
  }, [data]);
  
  const handleUpdate = useCallback((newData) => {
    onUpdate(newData);
  }, [onUpdate]);
  
  return <div>{processedData}</div>;
});

// ✅ 动态导入减少初始包体积
const ChartComponent = dynamic(() => import('./Chart'), {
  loading: () => <Skeleton height={300} />,
  ssr: false,
});

// ✅ 图片优化
import Image from 'next/image';

const OptimizedImage = () => (
  <Image
    src="/images/hero.jpg"
    alt="Hero image"
    width={800}
    height={600}
    priority // 首屏图片
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  />
);
```

### 2. 数据获取优化
```typescript
// ✅ 使用Suspense进行流式渲染
import { Suspense } from 'react';

const StreamingPage = () => (
  <div>
    <Header />
    <Suspense fallback={<UsersSkeleton />}>
      <UsersSection />
    </Suspense>
    <Suspense fallback={<ProductsSkeleton />}>
      <ProductsSection />
    </Suspense>
  </div>
);

// ✅ 数据预加载
const ProductList = () => {
  const { data } = useSWR('/api/products', fetcher);
  
  // 预加载下一页数据
  useSWRNext('/api/products?page=2', fetcher);
  
  return <div>{/* 产品列表 */}</div>;
};
```

## 🧪 测试最佳实践

### 1. 组件测试
```typescript
// ✅ Server Component 测试
import { render } from '@testing-library/react';
import ServerPage from './page';

// Mock fetch
global.fetch = jest.fn();

test('renders server page with data', async () => {
  (fetch as jest.Mock).mockResolvedValue({
    ok: true,
    json: () => Promise.resolve({ title: 'Test Data' }),
  });
  
  const { getByText } = render(await ServerPage());
  expect(getByText('Test Data')).toBeInTheDocument();
});

// ✅ Client Component 测试
import { render, fireEvent, waitFor } from '@testing-library/react';
import ClientForm from './client-form';

test('submits form with valid data', async () => {
  const onSubmit = jest.fn();
  const { getByLabelText, getByRole } = render(
    <ClientForm onSubmit={onSubmit} />
  );
  
  fireEvent.change(getByLabelText('邮箱'), {
    target: { value: 'test@example.com' }
  });
  
  fireEvent.click(getByRole('button', { name: '提交' }));
  
  await waitFor(() => {
    expect(onSubmit).toHaveBeenCalledWith({
      email: 'test@example.com'
    });
  });
});
```

### 2. 端到端测试
```typescript
// ✅ Playwright E2E测试
import { test, expect } from '@playwright/test';

test('user can login and view dashboard', async ({ page }) => {
  await page.goto('/auth/signin');
  
  await page.fill('[name="email"]', 'user@example.com');
  await page.fill('[name="password"]', 'password123');
  await page.click('button[type="submit"]');
  
  await expect(page).toHaveURL('/dashboard');
  await expect(page.getByText('欢迎回来')).toBeVisible();
});
```

## 📋 开发流程建议

### 1. 功能开发流程
```
1. 分析需求 → 确定 Server/Client 边界
2. 设计数据流 → Server数据预取 + Client状态管理
3. 创建组件 → 先Server骨架 + 后Client交互
4. 集成测试 → 单元测试 + 集成测试
5. 性能优化 → 代码分割 + 缓存策略
6. 部署验证 → 生产环境验证
```

### 2. 代码审查清单
```
✅ Server/Client 职责划分清晰
✅ 环境变量使用正确
✅ 数据验证完整
✅ 错误处理完善
✅ 类型定义准确
✅ 性能考虑充分
✅ 测试覆盖充分
✅ 无安全隐患
```

这份最佳实践指南将帮助团队在Next.js Server/Client混合开发模式下，构建高质量、高性能、可维护的现代Web应用。