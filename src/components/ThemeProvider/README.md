# ThemeProvider 主题系统

## 📋 概述

这是一个完整的 Material-UI 主题系统，支持动态主题切换、设计令牌管理和 SSR 优化。

## 🚀 主要功能

### ✅ 已实现功能

1. **动态主题切换**
   - 支持亮色/暗色模式切换
   - 多种颜色预设 (默认、青色、紫色、蓝色、橙色、红色)
   - 实时主题更新，无需刷新页面

2. **设计令牌系统**
   - 统一的颜色、字体、间距、圆角令牌
   - 响应式设计支持
   - 易于维护和扩展

3. **优化的组件样式**
   - 清理了硬编码颜色值
   - 统一的样式工具函数
   - 减少了样式重复和碎片化

4. **完善的 Typography**
   - 合理的 h1-h6 权重层级
   - 统一的字体族配置
   - 正确的字号和行高设置

5. **SSR 性能优化**
   - 错误处理机制
   - 样式缓存优化
   - 降级处理支持

## 📁 文件结构

```
ThemeProvider/
├── index.tsx              # 主题注册组件
├── theme.ts               # 主题创建函数
├── create-palette.ts      # 调色板创建
├── create-components.ts   # 组件样式覆盖
├── create-typography.ts   # 字体排版配置
├── create-shadows.ts      # 阴影配置
├── EmotionCache.tsx       # Emotion SSR 缓存
├── ThemeToggle.tsx        # 主题切换组件
├── ThemeDemo.tsx          # 主题演示组件
├── hooks/
│   ├── index.ts
│   └── use-theme.ts       # 主题 Hook
├── tokens/
│   ├── index.ts
│   ├── breakpoints.ts     # 断点令牌
│   ├── typography.ts      # 字体令牌
│   ├── color-presets.ts   # 颜色预设
│   └── design-tokens.ts   # 设计令牌
└── utils/
    └── style-utils.ts     # 样式工具函数
```

## 🎯 使用方法

### 基础使用

```tsx
import ThemeRegistry from '@/components/ThemeProvider';

function App() {
  return (
    <ThemeRegistry>
      <YourApp />
    </ThemeRegistry>
  );
}
```

### 主题控制

```tsx
import { useTheme } from '@/components/ThemeProvider';

function ThemeControls() {
  const { 
    mode, 
    toggleMode, 
    colorPresets, 
    setColorPresets,
    theme 
  } = useTheme();

  return (
    <div>
      <button onClick={toggleMode}>
        切换到 {mode === 'light' ? '暗色' : '亮色'} 模式
      </button>
      
      <select 
        value={colorPresets} 
        onChange={(e) => setColorPresets(e.target.value)}
      >
        <option value="default">默认</option>
        <option value="blue">蓝色</option>
        <option value="purple">紫色</option>
      </select>
    </div>
  );
}
```

### 主题演示

```tsx
import ThemeDemo from '@/components/ThemeProvider/ThemeDemo';

// 完整的主题功能演示
<ThemeDemo />
```

## 🎨 设计令牌

### 颜色系统

```ts
import { colorTokens } from '@/components/ThemeProvider/tokens';

// 使用设计令牌
const styles = {
  backgroundColor: colorTokens.primary.main,
  color: colorTokens.text.light.primary,
  border: `1px solid ${colorTokens.border.light.default}`,
};
```

### 字体系统

```ts
import { fontTokens } from '@/components/ThemeProvider/tokens';

const textStyles = {
  fontFamily: fontTokens.family.chinese,
  fontSize: fontTokens.size.sm,
  fontWeight: fontTokens.weight.medium,
};
```

## 🔧 自定义配置

### 添加新的颜色预设

1. 在 `tokens/color-presets.ts` 中添加新预设
2. 更新 `@/types/enum.ts` 中的 `ThemeColorPresets` 枚举
3. 在 `ThemeDemo.tsx` 中添加新选项

### 自定义组件样式

在 `create-components.ts` 中添加或修改组件样式：

```ts
export function createComponents(config) {
  return {
    MuiYourComponent: {
      styleOverrides: {
        root: {
          // 使用设计令牌
          backgroundColor: colorTokens.background.light.default,
          color: colorTokens.text.light.primary,
        },
      },
    },
  };
}
```

## 🚀 性能优化

1. **设计令牌缓存**: 所有令牌都是静态定义，避免运行时计算
2. **样式复用**: 通过工具函数减少重复样式定义
3. **SSR 优化**: 错误处理和降级机制确保服务端渲染稳定
4. **按需加载**: 只加载当前主题模式需要的样式

## 🐛 故障排除

### 主题不生效
- 确保 `ThemeRegistry` 包裹在应用根部
- 检查是否正确导入了 `useTheme` Hook

### 样式冲突
- 检查是否有其他 CSS 覆盖了主题样式
- 确保使用了正确的设计令牌

### SSR 问题
- 检查控制台是否有 Emotion 相关错误
- 确保 Next.js 配置正确

## 📝 更新日志

### v2.0.0 (当前版本)
- ✅ 实现动态主题切换
- ✅ 添加设计令牌系统
- ✅ 优化 Typography 结构
- ✅ 清理冗余样式定义
- ✅ 完善暗色模式适配
- ✅ 优化 SSR 性能
- ✅ 删除旧的主题系统

### v1.0.0 (原版本)
- 基础 MUI 主题配置
- 静态主题支持

## 🎨 Uko 主题系统

### 新增 Uko Dashboard 主题

基于现代 Dashboard 设计的 Uko 主题，提供：

- **现代配色方案**: 以蓝色为主色调的专业配色
- **卡片式设计**: 圆角卡片和微妙阴影
- **完整组件样式**: 覆盖所有常用 MUI 组件
- **响应式布局**: 适配各种屏幕尺寸
- **低耦合设计**: 支持快速切换主题

### 使用 Uko 主题

```tsx
import ThemeRegistry, { ThemeVariant } from '@/components/ThemeProvider';

// 在 ThemeProvider 中已默认使用 Uko 主题
<ThemeRegistry>
  <YourApp />
</ThemeRegistry>
```

### 主题切换

```tsx
import { ThemeSelector, ThemeToggleButton } from '@/components/ThemeProvider';

// 完整的主题选择器
<ThemeSelector />

// 简单的模式切换按钮
<ThemeToggleButton />
```

### 自定义主题

```tsx
import { registerCustomTheme, ThemeVariant } from '@/components/ThemeProvider';

// 注册自定义主题
registerCustomTheme(ThemeVariant.CUSTOM, {
  createTheme: (config) => {
    // 返回自定义主题配置
  },
  getPreview: () => ({
    name: '自定义主题',
    description: '我的自定义主题',
    primaryColor: '#FF5722',
    preview: '/custom-preview.png',
  }),
});
```

### Uko 设计令牌

```tsx
import { ukoColorPalette, ukoLayout } from '@/components/ThemeProvider';

// 使用 Uko 设计令牌
const styles = {
  backgroundColor: ukoColorPalette.primary.main,
  padding: ukoLayout.container.padding,
  borderRadius: '8px',
};
```
