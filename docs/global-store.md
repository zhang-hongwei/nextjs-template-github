# 🌐 全局状态管理 (Global Store)

## 📋 概述

全局状态管理模块提供应用级别的状态管理，使用 Zustand 构建，支持持久化存储和 TypeScript 类型安全。

## 🚀 功能特性

### 🎨 应用设置管理
- **主题模式**: 浅色/深色/系统主题
- **主色调**: 自定义应用主色调
- **语言设置**: 多语言支持
- **布局配置**: 侧边栏、面包屑、页脚等

### ⏳ 加载状态管理
- **全局加载**: 应用级加载状态
- **模块加载**: 按模块/功能分类的加载状态
- **智能判断**: 便捷的加载状态检查

### 🔔 通知系统
- **多种类型**: success、error、warning、info
- **自动消失**: 可配置自动消失时间
- **消息管理**: 已读/未读状态管理

### 📱 设备信息检测
- **设备类型**: 自动检测手机/平板/桌面
- **用户代理**: 获取浏览器信息
- **响应式适配**: 根据设备自动调整布局

### 🔗 模态框管理
- **统一管理**: 全局模态框状态管理
- **数据传递**: 支持模态框数据传递
- **状态同步**: 多组件间模态框状态同步

### 📄 页面信息管理
- **页面标题**: 动态设置页面标题
- **面包屑**: 自动生成和管理面包屑导航
- **路径追踪**: 当前页面路径信息

## 📖 使用指南

### 基础使用

```tsx
import { useGlobalStore, useGlobalActions } from '@/store/global';

function MyComponent() {
  // 方式1: 直接使用 store
  const themeMode = useGlobalStore(state => state.settings.themeMode);
  const isLoading = useGlobalStore(state => state.isLoading('api'));
  
  // 方式2: 使用 actions hook
  const { setThemeMode, showSuccess, setLoading } = useGlobalActions();
  
  return (
    <div>
      <p>当前主题: {themeMode}</p>
      <button onClick={() => setThemeMode('dark')}>
        切换到深色主题
      </button>
    </div>
  );
}
```

### 便捷的选择器 Hooks

```tsx
import { 
  useThemeSettings,
  useSidebarState,
  useDeviceInfo,
  usePageInfo,
  useNotifications 
} from '@/store/global';

function App() {
  // 主题设置
  const { themeMode, primaryColor } = useThemeSettings();
  
  // 侧边栏状态
  const { collapsed, mobile } = useSidebarState();
  
  // 设备信息
  const { isMobile, isTablet } = useDeviceInfo();
  
  // 页面信息
  const { title, breadcrumbs } = usePageInfo();
  
  // 通知列表
  const notifications = useNotifications();
  
  return (
    <div className={`theme-${themeMode} ${isMobile ? 'mobile' : ''}`}>
      {/* 应用内容 */}
    </div>
  );
}
```

## 🎛️ 功能模块详解

### 1. 主题和设置管理

```tsx
import { useGlobalActions } from '@/store/global';

function ThemeSettings() {
  const { 
    setThemeMode, 
    setPrimaryColor, 
    setLocale, 
    updateSettings 
  } = useGlobalActions();
  
  return (
    <div>
      {/* 主题模式切换 */}
      <select onChange={(e) => setThemeMode(e.target.value)}>
        <option value="light">浅色</option>
        <option value="dark">深色</option>
        <option value="system">跟随系统</option>
      </select>
      
      {/* 主色调设置 */}
      <input 
        type="color" 
        onChange={(e) => setPrimaryColor(e.target.value)}
      />
      
      {/* 语言设置 */}
      <select onChange={(e) => setLocale(e.target.value)}>
        <option value="zh-CN">中文</option>
        <option value="en-US">English</option>
        <option value="ja-JP">日本語</option>
      </select>
      
      {/* 批量更新设置 */}
      <button onClick={() => updateSettings({
        enableAnimations: false,
        autoSave: true,
        showBreadcrumb: false
      })}>
        应用设置
      </button>
    </div>
  );
}
```

### 2. 加载状态管理

```tsx
import { useGlobalActions } from '@/store/global';

function DataFetching() {
  const { setLoading, setGlobalLoading, isLoading } = useGlobalActions();
  
  const fetchUserData = async () => {
    setLoading('users', true);
    try {
      const data = await api.getUsers();
      // 处理数据
    } finally {
      setLoading('users', false);
    }
  };
  
  const fetchAllData = async () => {
    setGlobalLoading(true);
    try {
      await Promise.all([
        fetchUserData(),
        fetchProductData(),
        fetchOrderData(),
      ]);
    } finally {
      setGlobalLoading(false);
    }
  };
  
  return (
    <div>
      <button 
        onClick={fetchUserData}
        disabled={isLoading('users')}
      >
        {isLoading('users') ? '加载中...' : '获取用户数据'}
      </button>
      
      <button 
        onClick={fetchAllData}
        disabled={isLoading()}
      >
        {isLoading() ? '全局加载中...' : '获取所有数据'}
      </button>
    </div>
  );
}
```

### 3. 通知系统

```tsx
import { useGlobalActions, useNotifications } from '@/store/global';

function NotificationExample() {
  const { 
    showSuccess, 
    showError, 
    showWarning, 
    showInfo,
    addNotification,
    removeNotification,
    clearNotifications 
  } = useGlobalActions();
  
  const notifications = useNotifications();
  
  const handleAction = async () => {
    try {
      showInfo('开始处理请求...');
      await someAsyncOperation();
      showSuccess('操作成功完成！');
    } catch (error) {
      showError('操作失败: ' + error.message);
    }
  };
  
  const showCustomNotification = () => {
    addNotification({
      type: 'warning',
      title: '自定义通知',
      message: '这是一个不会自动消失的通知',
      duration: 0, // 不自动消失
    });
  };
  
  return (
    <div>
      <button onClick={handleAction}>执行操作</button>
      <button onClick={showCustomNotification}>显示自定义通知</button>
      <button onClick={clearNotifications}>清空所有通知</button>
      
      {/* 通知列表 */}
      <div className="notifications">
        {notifications.map(notification => (
          <div key={notification.id} className={`notification ${notification.type}`}>
            <h4>{notification.title}</h4>
            <p>{notification.message}</p>
            <button onClick={() => removeNotification(notification.id)}>
              关闭
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### 4. 模态框管理

```tsx
import { useGlobalActions, useGlobalStore } from '@/store/global';

function ModalExample() {
  const { openModal, closeModal, toggleModal, isModalOpen, getModalData } = useGlobalActions();
  
  const userModalOpen = useGlobalStore(state => state.isModalOpen('userEdit'));
  const userModalData = useGlobalStore(state => state.getModalData('userEdit'));
  
  const handleEditUser = (user) => {
    openModal('userEdit', { user, mode: 'edit' });
  };
  
  return (
    <div>
      <button onClick={() => handleEditUser({ id: 1, name: 'John' })}>
        编辑用户
      </button>
      
      <button onClick={() => toggleModal('settings')}>
        {isModalOpen('settings') ? '关闭设置' : '打开设置'}
      </button>
      
      {/* 用户编辑模态框 */}
      {userModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h3>编辑用户: {userModalData?.user?.name}</h3>
            <button onClick={() => closeModal('userEdit')}>关闭</button>
          </div>
        </div>
      )}
    </div>
  );
}
```

### 5. 页面信息管理

```tsx
import { useGlobalActions, usePageInfo } from '@/store/global';
import { useEffect } from 'react';

function PageComponent() {
  const { setPageInfo, updatePageTitle, updateBreadcrumbs } = useGlobalActions();
  const { title, breadcrumbs } = usePageInfo();
  
  useEffect(() => {
    // 设置页面信息
    setPageInfo('用户管理', '/users', [
      { label: '首页', path: '/' },
      { label: '系统管理', path: '/system' },
      { label: '用户管理' }
    ]);
    
    return () => {
      // 清理（可选）
      setPageInfo('', '/');
    };
  }, []);
  
  return (
    <div>
      {/* 面包屑导航 */}
      <nav className="breadcrumb">
        {breadcrumbs.map((item, index) => (
          <span key={index}>
            {item.path ? (
              <a href={item.path}>{item.label}</a>
            ) : (
              <span>{item.label}</span>
            )}
            {index < breadcrumbs.length - 1 && ' > '}
          </span>
        ))}
      </nav>
      
      <h1>{title}</h1>
      {/* 页面内容 */}
    </div>
  );
}
```

### 6. 应用初始化

```tsx
import { useGlobalActions } from '@/store/global';
import { useEffect } from 'react';

function App() {
  const { initialize, initialized } = useGlobalActions();
  
  useEffect(() => {
    // 应用启动时初始化
    initialize();
  }, []);
  
  if (!initialized) {
    return <div>应用初始化中...</div>;
  }
  
  return (
    <div>
      {/* 应用主体内容 */}
    </div>
  );
}
```

## 🔧 高级配置

### 自定义持久化

```tsx
import { createJSONStorage } from 'zustand/middleware';

// 使用 sessionStorage 而不是 localStorage
const customStorage = createJSONStorage(() => sessionStorage);

// 在 store.ts 中配置
export const useGlobalStore = create<GlobalStore>()(
  persist(
    // ... store 配置
    {
      storage: customStorage,
    }
  )
);
```

### 数据迁移

```tsx
// 在 store.ts 中配置数据迁移
{
  version: 2,
  migrate: (persistedState: any, version: number) => {
    if (version < 2) {
      // 从版本 1 迁移到版本 2
      return {
        ...persistedState,
        settings: {
          ...persistedState.settings,
          newFeature: true, // 添加新特性
        },
      };
    }
    return persistedState;
  },
}
```

## 🎯 最佳实践

### 1. 选择器优化

```tsx
// ✅ 好的做法：使用浅比较选择器
const themeInfo = useGlobalStore(
  state => ({ 
    mode: state.settings.themeMode, 
    color: state.settings.primaryColor 
  }),
  shallow // 使用浅比较
);

// ❌ 避免：选择整个对象（会导致不必要的重渲染）
const settings = useGlobalStore(state => state.settings);
```

### 2. 状态更新

```tsx
// ✅ 好的做法：使用 actions 更新状态
const { updateSettings } = useGlobalActions();
updateSettings({ themeMode: 'dark' });

// ❌ 避免：直接使用 setState（不推荐）
useGlobalStore.setState({ settings: { ...settings, themeMode: 'dark' } });
```

### 3. 类型安全

```tsx
// ✅ 使用类型安全的选择器
const isLoading = useGlobalStore(
  (state): boolean => state.isLoading('api')
);

// ✅ 使用预定义的选择器 Hook
const deviceInfo = useDeviceInfo();
```

## 🧪 测试

```tsx
import { renderHook, act } from '@testing-library/react';
import { useGlobalStore, globalInitialState } from '@/store/global';

describe('Global Store', () => {
  beforeEach(() => {
    // 重置状态
    useGlobalStore.setState(globalInitialState);
  });
  
  it('should set theme mode', () => {
    const { result } = renderHook(() => useGlobalStore());
    
    act(() => {
      result.current.setThemeMode('dark');
    });
    
    expect(result.current.settings.themeMode).toBe('dark');
  });
  
  it('should manage notifications', () => {
    const { result } = renderHook(() => useGlobalStore());
    
    act(() => {
      result.current.showSuccess('Test message');
    });
    
    expect(result.current.notifications).toHaveLength(1);
    expect(result.current.notifications[0].type).toBe('success');
  });
});
```

## 📊 性能优化

1. **选择器优化**: 使用精确的选择器，避免选择大对象
2. **浅比较**: 使用 `shallow` 比较避免不必要的重渲染
3. **分模块**: 将不相关的状态分到不同的 store
4. **懒加载**: 大的数据对象考虑懒加载
5. **持久化策略**: 只持久化必要的状态

## 🔗 相关文档

- [Zustand 官方文档](https://github.com/pmndrs/zustand)
- [TypeScript 类型定义](./src/store/global/types.d.ts)
- [状态管理最佳实践](https://github.com/pmndrs/zustand#best-practices)