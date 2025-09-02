# React Error Boundary 官方库详细使用教程

## 概述

`react-error-boundary` 是一个轻量级、可复用的 React 错误边界组件库，由 Brian Vaughn 开发（React 核心团队成员）。它提供了优雅的错误处理机制，支持所有 React 渲染器（包括 React DOM 和 React Native）。

## 核心特性

- 🛡️ **声明式错误处理**：通过组件包装方式处理错误
- 🎯 **多种渲染方式**：支持 `fallback`、`FallbackComponent`、`fallbackRender` 三种方式
- 🔄 **错误重置机制**：支持命令式和响应式重置
- 🪝 **Hooks 支持**：提供 `useErrorBoundary` 用于命令式错误处理
- 🔧 **HOC 支持**：`withErrorBoundary` 高阶组件
- 🎯 **TypeScript 完全支持**：完整的类型定义

## 安装

```bash
# npm
npm install react-error-boundary

# pnpm  
pnpm add react-error-boundary

# yarn
yarn add react-error-boundary
```

## 核心 API

### 1. ErrorBoundary 组件

错误边界组件是核心，提供三种渲染错误 UI 的方式：

#### 方式一：使用 `fallback` 属性

最简单的方式，直接传入 JSX 元素：

```tsx
"use client";

import { ErrorBoundary } from "react-error-boundary";

function App() {
  return (
    <ErrorBoundary fallback={<div>Something went wrong</div>}>
      <ExampleApplication />
    </ErrorBoundary>
  );
}
```

#### 方式二：使用 `fallbackRender` 属性

传入渲染函数，可访问错误信息和重置函数：

```tsx
"use client";

import { ErrorBoundary } from "react-error-boundary";

function fallbackRender({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre style={{ color: "red" }}>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary
      fallbackRender={fallbackRender}
      onReset={(details) => {
        // 重置应用状态，避免错误再次发生
        console.log("Reset reason:", details.reason);
      }}
    >
      <ExampleApplication />
    </ErrorBoundary>
  );
}
```

#### 方式三：使用 `FallbackComponent` 属性

传入 React 组件：

```tsx
"use client";

import { ErrorBoundary } from "react-error-boundary";

function Fallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert">
      <p>Something went wrong:</p>
      <pre style={{ color: "red" }}>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={Fallback}
      onReset={(details) => {
        // 处理重置逻辑
      }}
    >
      <ExampleApplication />
    </ErrorBoundary>
  );
}
```

### 2. ErrorBoundary Props

```typescript
interface ErrorBoundaryProps {
  // 错误处理回调
  onError?: (error: Error, info: ErrorInfo) => void;
  
  // 重置回调
  onReset?: (details: {
    reason: "imperative-api" | "keys";
    args?: any[];
    prev?: any[];
    next?: any[];
  }) => void;
  
  // 重置键值 - 当这些值变化时自动重置错误边界
  resetKeys?: any[];
  
  // 三种渲染方式之一
  fallback?: ReactNode;
  FallbackComponent?: ComponentType<FallbackProps>;
  fallbackRender?: (props: FallbackProps) => ReactNode;
}

interface FallbackProps {
  error: any;
  resetErrorBoundary: (...args: any[]) => void;
}
```

### 3. useErrorBoundary Hook

用于命令式触发错误边界或重置错误状态：

```tsx
"use client";

import { useErrorBoundary } from "react-error-boundary";

function Example() {
  const { showBoundary, resetBoundary } = useErrorBoundary();

  useEffect(() => {
    fetchGreeting(name).then(
      response => {
        // 设置数据并重新渲染
        setData(response);
      },
      error => {
        // 显示错误边界
        showBoundary(error);
      }
    );
  });

  return (
    <div>
      <button onClick={() => showBoundary(new Error("手动触发错误"))}>
        触发错误
      </button>
    </div>
  );
}
```

#### Hook API

```typescript
interface UseErrorBoundaryApi<TError> {
  // 显示错误边界
  showBoundary: (error: TError) => void;
  // 重置错误边界
  resetBoundary: () => void;
}
```

### 4. withErrorBoundary HOC

高阶组件方式包装组件：

```tsx
"use client";

import { withErrorBoundary } from 'react-error-boundary'

const ComponentWithErrorBoundary = withErrorBoundary(ExampleComponent, {
  fallback: <div>Something went wrong</div>,
  onError(error, info) {
    // 处理错误，例如记录到日志服务
    console.error("Error caught by HOC:", error);
  },
})

// 使用: <ComponentWithErrorBoundary {...props} />
```

## 高级用法

### 1. 错误日志记录

```tsx
import { ErrorBoundary } from "react-error-boundary";

const logError = (error: Error, info: { componentStack: string }) => {
  // 发送到错误监控服务
  console.error("Error:", error);
  console.error("Component Stack:", info.componentStack);
  
  // 集成 Sentry
  // Sentry.captureException(error, { extra: info });
  
  // 发送到自定义 API
  // fetch('/api/errors', {
  //   method: 'POST',
  //   body: JSON.stringify({ error: error.message, stack: error.stack, ...info })
  // });
};

function App() {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      onError={logError}
    >
      <ExampleApplication />
    </ErrorBoundary>
  );
}
```

### 2. 响应式重置（resetKeys）

当某些依赖项变化时自动重置错误边界：

```tsx
function UserProfile({ userId }) {
  return (
    <ErrorBoundary
      FallbackComponent={ErrorFallback}
      resetKeys={[userId]} // 当 userId 变化时自动重置
      onReset={() => {
        // 清理用户相关的缓存或状态
        clearUserCache();
      }}
    >
      <UserDetails userId={userId} />
      <UserPosts userId={userId} />
    </ErrorBoundary>
  );
}
```

### 3. 嵌套错误边界

为不同层级提供不同的错误处理策略：

```tsx
function App() {
  return (
    // 应用级错误边界
    <ErrorBoundary
      FallbackComponent={AppLevelErrorFallback}
      onError={(error) => {
        // 记录严重错误
        reportCriticalError(error);
      }}
    >
      <Header />
      <main>
        {/* 页面级错误边界 */}
        <ErrorBoundary
          FallbackComponent={PageLevelErrorFallback}
          onError={(error) => {
            // 记录页面错误
            reportPageError(error);
          }}
        >
          <Dashboard />
        </ErrorBoundary>
        
        {/* 组件级错误边界 */}
        <ErrorBoundary
          fallback={<div>Widget failed to load</div>}
        >
          <WeatherWidget />
        </ErrorBoundary>
      </main>
    </ErrorBoundary>
  );
}
```

### 4. 异步错误处理

处理异步操作中的错误：

```tsx
function AsyncComponent() {
  const { showBoundary } = useErrorBoundary();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/data');
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const result = await response.json();
      setData(result);
    } catch (error) {
      showBoundary(error); // 触发错误边界
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return <div>{JSON.stringify(data)}</div>;
}
```

### 5. 自定义错误组件

创建丰富的错误展示组件：

```tsx
function CustomErrorFallback({ error, resetErrorBoundary }) {
  const [showDetails, setShowDetails] = useState(false);
  
  return (
    <div style={{ 
      padding: '20px', 
      border: '1px solid #f56565', 
      borderRadius: '8px',
      backgroundColor: '#fed7d7',
      color: '#c53030'
    }}>
      <h2>⚠️ 出现错误</h2>
      <p>抱歉，应用程序遇到了意外错误。</p>
      
      <button 
        onClick={() => setShowDetails(!showDetails)}
        style={{ marginRight: '10px' }}
      >
        {showDetails ? '隐藏' : '显示'} 错误详情
      </button>
      
      <button onClick={resetErrorBoundary}>
        重试
      </button>
      
      <button onClick={() => window.location.reload()}>
        刷新页面
      </button>
      
      {showDetails && (
        <details style={{ marginTop: '10px' }}>
          <summary>技术细节</summary>
          <pre style={{ 
            backgroundColor: '#1a202c',
            color: '#e2e8f0',
            padding: '10px',
            borderRadius: '4px',
            overflow: 'auto',
            fontSize: '12px'
          }}>
            {error.stack}
          </pre>
        </details>
      )}
    </div>
  );
}
```

### 6. 条件错误边界

根据环境或配置有条件地应用错误边界：

```tsx
function ConditionalErrorBoundary({ children, enabled = true }) {
  if (!enabled) {
    return children;
  }

  return (
    <ErrorBoundary
      FallbackComponent={process.env.NODE_ENV === 'development' 
        ? DevelopmentErrorFallback 
        : ProductionErrorFallback
      }
      onError={(error) => {
        if (process.env.NODE_ENV === 'production') {
          // 只在生产环境记录错误
          reportError(error);
        }
      }}
    >
      {children}
    </ErrorBoundary>
  );
}
```

## 实际应用示例

### 完整的应用示例

```tsx
"use client";

import { ErrorBoundary, useErrorBoundary } from "react-error-boundary";
import { useState, useEffect } from "react";

// 错误组件
function ErrorFallback({ error, resetErrorBoundary }) {
  return (
    <div role="alert" style={{ padding: '20px', textAlign: 'center' }}>
      <h2>🚨 Something went wrong</h2>
      <p>Error: {error.message}</p>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

// 可能抛出错误的组件
function BuggyComponent() {
  const [count, setCount] = useState(0);
  
  if (count >= 5) {
    throw new Error("Count exceeded limit!");
  }
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

// 异步错误处理组件
function AsyncBuggyComponent() {
  const { showBoundary } = useErrorBoundary();
  const [data, setData] = useState(null);
  
  const fetchData = async () => {
    try {
      // 模拟可能失败的 API 调用
      const response = await fetch('/api/data');
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      setData(await response.json());
    } catch (error) {
      showBoundary(error);
    }
  };
  
  return (
    <div>
      <button onClick={fetchData}>Fetch Data</button>
      {data && <div>Data: {JSON.stringify(data)}</div>}
    </div>
  );
}

// 主应用
function App() {
  return (
    <div>
      <h1>React Error Boundary Demo</h1>
      
      {/* 同步错误处理 */}
      <ErrorBoundary
        FallbackComponent={ErrorFallback}
        onError={(error, errorInfo) => {
          console.log('Sync error:', error);
          console.log('Error info:', errorInfo);
        }}
        onReset={() => {
          console.log('Error boundary reset');
        }}
      >
        <h2>Sync Error Example</h2>
        <BuggyComponent />
      </ErrorBoundary>
      
      {/* 异步错误处理 */}
      <ErrorBoundary
        FallbackComponent={ErrorFallback}
        onError={(error, errorInfo) => {
          console.log('Async error:', error);
        }}
      >
        <h2>Async Error Example</h2>
        <AsyncBuggyComponent />
      </ErrorBoundary>
    </div>
  );
}

export default App;
```

## 核心源码架构

### 主要文件结构

- **ErrorBoundary**: `src/ErrorBoundary.ts:21` - 核心错误边界类组件
- **useErrorBoundary**: `src/useErrorBoundary.ts:14` - 错误边界 Hook
- **withErrorBoundary**: `src/withErrorBoundary.ts:14` - 高阶组件
- **ErrorBoundaryContext**: `src/ErrorBoundaryContext.ts:9` - React Context
- **types**: `src/types.ts:3` - TypeScript 类型定义

### 核心实现原理

1. **ErrorBoundary 组件**使用 React 类组件的 `componentDidCatch` 和 `getDerivedStateFromError` 生命周期方法
2. **Context Provider** 提供错误状态和重置函数给子组件
3. **useErrorBoundary Hook** 通过 React 的 `throw` 机制触发最近的错误边界
4. **resetKeys 机制**通过 `componentDidUpdate` 监听依赖项变化

## 最佳实践

### 1. 错误边界放置策略

- **应用级**：在应用根部放置，捕获未处理的严重错误
- **路由级**：在路由组件周围，防止单个页面错误影响整个应用
- **功能级**：在独立功能模块周围，提供精细化错误处理
- **组件级**：在可能出错的单个组件周围，提供最小化影响范围

### 2. 错误处理分级

```tsx
// 不同级别使用不同的错误处理策略
const errorLevels = {
  critical: (error) => {
    // 严重错误：上报并重定向到错误页面
    reportCriticalError(error);
    window.location.href = '/error';
  },
  
  recoverable: (error) => {
    // 可恢复错误：展示友好提示，允许重试
    showNotification('操作失败，请重试');
    logError(error);
  },
  
  minor: (error) => {
    // 轻微错误：静默记录，不影响用户体验
    logError(error, { level: 'warning' });
  }
};
```

### 3. 开发 vs 生产环境

```tsx
function EnvironmentAwareErrorBoundary({ children }) {
  const isDevelopment = process.env.NODE_ENV === 'development';
  
  return (
    <ErrorBoundary
      FallbackComponent={isDevelopment ? DevErrorFallback : ProdErrorFallback}
      onError={(error, errorInfo) => {
        if (isDevelopment) {
          // 开发环境：详细的控制台输出
          console.group('🚨 Error Boundary');
          console.error('Error:', error);
          console.error('Component Stack:', errorInfo.componentStack);
          console.groupEnd();
        } else {
          // 生产环境：发送到监控服务
          errorReportingService.captureException(error, {
            extra: errorInfo
          });
        }
      }}
    >
      {children}
    </ErrorBoundary>
  );
}
```

### 4. 错误边界测试

```tsx
// 测试错误边界的辅助组件
function ErrorBoundaryTestTrigger() {
  return (
    <button
      onClick={() => {
        throw new Error('Test error for error boundary');
      }}
    >
      Trigger Error (Development Only)
    </button>
  );
}

// 只在开发环境显示
{process.env.NODE_ENV === 'development' && <ErrorBoundaryTestTrigger />}
```

## 常见问题与解决方案

### 1. TypeScript 类型错误

如果遇到 "ErrorBoundary cannot be used as a JSX component" 错误：

```json
// package.json
{
  "overrides": {
    "@types/react": "^18.0.0"
  }
}
```

### 2. 错误边界不捕获的情况

错误边界**无法**捕获以下错误：
- 事件处理器中的错误
- 异步代码中的错误（setTimeout、Promise 等）
- 服务端渲染错误
- 错误边界自身的错误

对于这些情况，使用 `useErrorBoundary` hook：

```tsx
function EventHandlerExample() {
  const { showBoundary } = useErrorBoundary();
  
  const handleClick = () => {
    try {
      // 可能出错的事件处理逻辑
      riskyOperation();
    } catch (error) {
      showBoundary(error);
    }
  };
  
  return <button onClick={handleClick}>Click me</button>;
}
```

## 版本信息

- **当前版本**: 6.0.0
- **React 兼容性**: >=16.13.1
- **TypeScript**: 完全支持
- **包管理器**: pnpm@9.6.0

这个 `react-error-boundary` 库提供了完整且灵活的错误处理解决方案，是 React 应用中处理错误的标准选择。通过合理的错误边界策略，可以大大提升应用的稳定性和用户体验。