# Material-UI 主题自定义使用教程

本文档详细介绍如何在项目中使用和扩展 Material-UI 主题系统。

## 📋 目录

- [项目结构](#项目结构)
- [基础用法](#基础用法)
- [主题配置](#主题配置)
- [组件样式自定义](#组件样式自定义)
- [添加新组件样式](#添加新组件样式)
- [创建自定义 Variants](#创建自定义-variants)
- [最佳实践](#最佳实践)
- [常见问题](#常见问题)

## 项目结构

```
src/components/ThemeProvider/
├── index.tsx                    # ThemeProvider 组件入口
├── README.md                    # 项目文档
├── CUSTOMIZATION_GUIDE.md       # 本使用教程
├── ThemeTestButton.tsx          # 主题测试组件
├── ThemeToggle.tsx              # 主题切换组件
├── types/                       # 类型定义
└── themes/
    └── custom/                  # 自定义主题配置
        ├── index.ts            # 主题工厂函数
        ├── palette.ts          # 调色板配置
        ├── typography.ts       # 字体排版配置
        ├── breakpoints.ts      # 响应式断点配置
        ├── shadows.ts          # 阴影配置
        ├── colors.ts          # 颜色常量定义
        ├── config.ts          # 基础配置
        └── components/         # 组件样式配置
            ├── index.ts        # 组件配置统一导出
            ├── CssBaseline.ts  # 全局样式
            ├── Button.ts       # 按钮组件
            ├── Card.ts         # 卡片组件
            ├── Chip.ts         # 芯片组件
            ├── OutlinedInput.ts # 输入框组件
            ├── Paper.ts        # Paper 容器
            ├── TextField.ts    # 文本框组件
            └── datePickers/    # 日期选择器组件
                ├── index.ts
                ├── Clock.ts
                ├── ClockNumber.ts
                ├── PickersCalendarHeader.ts
                └── PickersDay.ts
```

## 基础用法

### 1. 应用主题

在应用根组件中使用 ThemeProvider：

```tsx
import { ThemeProvider } from '@/components/ThemeProvider';

function App() {
  return (
    <ThemeProvider>
      <YourAppContent />
    </ThemeProvider>
  );
}
```

### 2. 在组件中使用主题

```tsx
import { useTheme } from '@mui/material/styles';
import { Box, Typography } from '@mui/material';

function MyComponent() {
  const theme = useTheme();

  return (
    <Box sx={{ 
      color: theme.palette.primary.main,
      padding: theme.spacing(2)
    }}>
      <Typography variant="h5">
        使用主题样式
      </Typography>
    </Box>
  );
}
```

## 主题配置

### 调色板配置

位置：`themes/custom/palette.ts`

```typescript
// 自定义主色调
const primary = {
  main: '#0073FA',
  light: '#4DA6FF',
  dark: '#0052CC',
  contrastText: '#FFFFFF',
};

// 使用示例
<Button color="primary">主要按钮</Button>
```

### 字体配置

位置：`themes/custom/typography.ts`

```typescript
// 自定义字体变体
typography: {
  h1: {
    fontSize: '2.5rem',
    fontWeight: 600,
    lineHeight: 1.2,
  },
  body1: {
    fontSize: '0.875rem',
    lineHeight: 1.5,
  },
}

// 使用示例
<Typography variant="h1">标题文本</Typography>
<Typography variant="body1">正文内容</Typography>
```

### 响应式断点

位置：`themes/custom/breakpoints.ts`

```typescript
// 自定义断点
breakpoints: {
  values: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536,
  },
}

// 使用示例
<Box sx={{
  width: { xs: '100%', md: '50%' },
  padding: { xs: 1, sm: 2, md: 3 }
}}>
  响应式内容
</Box>
```

## 组件样式自定义

### 1. 全局组件样式覆盖

每个组件都有独立的样式配置文件，例如 `Button.ts`：

```typescript
export function createButtonConfig(theme: Theme): Components<Theme> {
  return {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '2px',
          textTransform: 'none',
          fontWeight: 500,
        },
        contained: {
          background: 'linear-gradient(135deg, rgba(0,115,250,0.9) 0%, rgba(1,45,97,0.8) 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, rgba(0,115,250,1) 0%, rgba(1,45,97,0.9) 100%)',
          },
        },
      },
    },
  };
}
```

### 2. 使用 sx 属性进行局部样式覆盖

```tsx
<Button 
  variant="contained" 
  sx={{
    borderRadius: '8px',           // 覆盖全局的 2px
    padding: theme.spacing(1, 3),   // 自定义内边距
    '&:hover': {
      transform: 'translateY(-2px)', // 悬停动画
    },
  }}
>
  自定义样式按钮
</Button>
```

### 3. 现有组件样式说明

#### Button 组件 (`Button.ts`)
- **contained**: 渐变背景，蓝色调
- **outlined**: 透明背景，蓝色边框
- **text**: 纯文本样式
- **自定义 variant**: `link` - 链接样式

```tsx
<Button variant="contained">填充按钮</Button>
<Button variant="outlined">边框按钮</Button>
<Button variant="text">文本按钮</Button>
<Button variant="link">链接按钮</Button>
```

#### Card 组件 (`Card.ts`)
- 深色渐变背景
- 蓝色边框和阴影
- CardHeader、CardContent、CardActions 完整样式

```tsx
<Card>
  <CardHeader title="标题" subheader="副标题" />
  <CardContent>
    <Typography>卡片内容</Typography>
  </CardContent>
  <CardActions>
    <Button>操作</Button>
  </CardActions>
</Card>
```

#### OutlinedInput 组件 (`OutlinedInput.ts`)
- 深色渐变背景
- 蓝色边框，聚焦时高亮
- 支持 placeholder、disabled、error 状态

```tsx
<OutlinedInput
  placeholder="请输入内容"
  startAdornment={<Icon />}
  endAdornment={<Icon />}
/>
```

#### Chip 组件 (`Chip.ts`)
- filled 和 outlined 两种样式
- 支持所有颜色主题
- 删除图标和头像样式

```tsx
<Chip label="标签" />
<Chip label="可删除" onDelete={() => {}} />
<Chip label="头像" avatar={<Avatar>A</Avatar>} />
<Chip variant="outlined" label="边框样式" />
```

## 添加新组件样式

### 1. 创建组件配置文件

创建 `components/Select.ts`：

```typescript
/**
 * Select 选择器组件配置
 */

import type { Theme, Components } from "@mui/material/styles";

export function createSelectConfig(theme: Theme): Components<Theme> {
  const { palette, spacing } = theme;

  return {
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: '2px',
          background: 'linear-gradient(322deg, rgba(0,33,130,0.18) 0%, rgba(0,20,71,0.09) 100%)',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(0,103,250,0.4)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(0,103,250,0.6)',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: palette.primary.main,
          },
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          color: 'rgba(255,255,255,0.8)',
          '&:hover': {
            backgroundColor: 'rgba(0,103,250,0.1)',
          },
          '&.Mui-selected': {
            backgroundColor: 'rgba(0,103,250,0.2)',
            '&:hover': {
              backgroundColor: 'rgba(0,103,250,0.3)',
            },
          },
        },
      },
    },
  };
}
```

### 2. 在主配置中引入

更新 `components/index.ts`：

```typescript
import { createSelectConfig } from "./Select";

export function createComponentsConfig(theme: Theme) {
  // ... 其他配置
  const selectConfig = createSelectConfig(theme);

  return {
    // ... 其他组件
    ...selectConfig,
  };
}

export { createSelectConfig } from "./Select";
```

## 创建自定义 Variants

### 1. 声明新的 Variant 类型

在组件配置文件中添加类型声明：

```typescript
declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    gradient: true;  // 添加自定义 variant
    ghost: true;     // 添加另一个 variant
  }
}
```

### 2. 定义 Variant 样式

```typescript
export function createButtonConfig(theme: Theme): Components<Theme> {
  return {
    MuiButton: {
      styleOverrides: {
        root: {
          // 基础样式
        },
      },
      variants: [
        {
          props: { variant: 'gradient' },
          style: {
            background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
            border: 0,
            borderRadius: 3,
            boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
            color: 'white',
            height: 48,
            padding: '0 30px',
          },
        },
        {
          props: { variant: 'ghost' },
          style: {
            backgroundColor: 'transparent',
            border: `1px solid ${theme.palette.primary.main}`,
            color: theme.palette.primary.main,
            '&:hover': {
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
            },
          },
        },
      ],
    },
  };
}
```

### 3. 使用自定义 Variant

```tsx
<Button variant="gradient">渐变按钮</Button>
<Button variant="ghost">幽灵按钮</Button>
```

### 4. 现有自定义 Variants

#### Paper 的 panel variant (`Paper.ts`)
```tsx
<Paper variant="panel">
  面板样式的 Paper，带有深色渐变背景和蓝色边框
</Paper>
```

## 最佳实践

### 1. 样式优先级原则

```
1. MUI Theme 配置优先 → 全局颜色、间距、排版
2. 组件级 sx 局部覆盖 → 当前组件特殊需求  
3. Tailwind 辅助工具类 → 仅用于快速布局
```

### 2. 颜色和间距规范

```typescript
// ✅ 推荐：使用主题变量
sx={{ 
  color: 'primary.main',           // theme.palette.primary.main
  padding: theme.spacing(2),       // theme.spacing(2) 
  borderRadius: theme.shape.borderRadius,
}}

// ❌ 避免：硬编码数值
sx={{ 
  color: '#0073FA', 
  padding: '16px',
  borderRadius: '4px',
}}
```

### 3. 响应式设计

```typescript
// 响应式间距
sx={{
  padding: { xs: 1, sm: 2, md: 3 },  // xs: 8px, sm: 16px, md: 24px
  fontSize: { xs: '0.875rem', md: '1rem' },
}}

// 响应式显示/隐藏
sx={{
  display: { xs: 'none', md: 'block' },  // 小屏隐藏，大屏显示
}}
```

### 4. 组件拆分原则

- **一个组件一个文件**: 如 `Button.ts`、`Card.ts`
- **功能分组**: 如 `datePickers/` 目录
- **统一导出**: 通过 `index.ts` 统一管理

### 5. 自定义 Hook 使用主题

```typescript
import { useTheme } from '@mui/material/styles';

function useCustomStyles() {
  const theme = useTheme();
  
  return {
    cardStyle: {
      background: theme.palette.background.paper,
      borderRadius: theme.shape.borderRadius,
      padding: theme.spacing(2),
      boxShadow: theme.shadows[2],
    },
    buttonStyle: {
      color: theme.palette.primary.main,
      border: `1px solid ${theme.palette.primary.main}`,
    },
  };
}
```

## 日期选择器主题

### MUI X Date Pickers 样式定制

项目中对 `@mui/x-date-pickers` 进行了完整的主题定制：

#### 输入框样式 (`TextField.ts`)
```tsx
import { DatePicker } from '@mui/x-date-pickers/DatePicker';

<DatePicker
  label="选择日期"
  value={date}
  onChange={setDate}
  // 自动应用深色主题样式
/>
```

#### 弹窗和日历样式 (`datePickers/`)
- **PickersCalendarHeader**: 日历头部导航
- **PickersDay**: 日期按钮，支持选中和今天状态
- **Clock**: 时间选择器表盘
- **ClockNumber**: 时间数字

所有日期选择器组件都会自动应用深色主题，包括：
- 深色背景
- 蓝色主题色
- 白色文字
- 悬停和选中效果

## 常见问题

### Q1: 如何覆盖第三方组件库的样式？

**A:** 使用 `!important` 或更高的 CSS 特异性：

```typescript
MuiButton: {
  styleOverrides: {
    root: {
      // 方法1: 使用 !important
      backgroundColor: '#custom-color !important',
      
      // 方法2: 提高特异性
      '&.MuiButton-contained': {
        backgroundColor: '#custom-color',
      },
    },
  },
},
```

### Q2: 如何在运行时动态切换主题？

**A:** 使用 Context 和 State 管理：

```typescript
function App() {
  const [isDark, setIsDark] = useState(false);
  
  const theme = createCustomTheme({ 
    mode: isDark ? 'dark' : 'light' 
  });
  
  return (
    <ThemeProvider theme={theme}>
      <Button onClick={() => setIsDark(!isDark)}>
        切换主题
      </Button>
      <YourAppContent />
    </ThemeProvider>
  );
}
```

### Q3: 如何处理 TypeScript 类型错误？

**A:** 添加模块声明扩展：

```typescript
declare module "@mui/material/styles" {
  interface Palette {
    tertiary: Palette['primary'];  // 添加自定义颜色
  }
  
  interface PaletteOptions {
    tertiary: PaletteOptions['primary'];
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsColorOverrides {
    tertiary: true;  // 允许 color="tertiary"
  }
}
```

### Q4: 如何调试主题样式？

**A:** 使用浏览器开发者工具：

```typescript
// 在组件中打印主题对象
const theme = useTheme();
console.log('Current theme:', theme);

// 检查特定样式
console.log('Primary color:', theme.palette.primary.main);
console.log('Spacing unit:', theme.spacing(1));
```

### Q5: 为什么组件样式没有生效？

**A:** 检查以下几点：

1. **导入是否正确**: 确保新组件配置已在 `components/index.ts` 中导入
2. **类型声明**: 检查 TypeScript 模块声明是否正确
3. **CSS 特异性**: 确保样式优先级足够高
4. **主题重新加载**: 开发环境下重启应用

### Q6: 性能优化建议

**A:** 以下几点可以提升性能：

```typescript
// ✅ 推荐：将样式对象提取到组件外部
const cardStyles = {
  root: {
    padding: 2,
    borderRadius: 1,
  },
};

function MyComponent() {
  return <Card sx={cardStyles.root} />;
}

// ❌ 避免：在渲染函数内创建样式对象
function MyComponent() {
  return (
    <Card sx={{
      padding: 2,      // 每次渲染都会创建新对象
      borderRadius: 1,
    }} />
  );
}
```

## 测试主题

### 使用测试组件

项目提供了 `ThemeTestButton.tsx` 组件用于测试主题效果：

```tsx
import { ThemeTestButton } from '@/components/ThemeProvider/ThemeTestButton';

function TestPage() {
  return (
    <div>
      <ThemeTestButton />
      {/* 显示所有组件的主题效果 */}
    </div>
  );
}
```

### 主题切换

使用 `ThemeToggle.tsx` 组件进行主题切换：

```tsx
import { ThemeToggle } from '@/components/ThemeProvider/ThemeToggle';

function Header() {
  return (
    <header>
      <ThemeToggle />
      {/* 其他头部内容 */}
    </header>
  );
}
```

## 总结

Material-UI 主题系统提供了强大而灵活的样式定制能力。通过合理使用主题配置、组件样式覆盖和自定义 variants，可以创建出既美观又一致的用户界面。

关键要点：
- **模块化管理**: 将样式配置按组件拆分，便于维护
- **类型安全**: 充分利用 TypeScript 类型检查
- **响应式设计**: 使用断点系统适配不同设备
- **性能优化**: 避免不必要的样式重复计算
- **一致性**: 使用主题变量保证设计系统的统一性
- **可扩展性**: 支持轻松添加新组件和自定义 variants

### 快速开始检查清单

- [ ] 确保应用已包裹 `ThemeProvider`
- [ ] 了解现有组件样式（Button, Card, Chip, OutlinedInput 等）
- [ ] 学会使用 `sx` 属性进行局部样式覆盖
- [ ] 掌握响应式设计的断点使用
- [ ] 了解如何添加新组件样式配置
- [ ] 学会创建和使用自定义 variants

更多详细信息，请参考 [Material-UI 官方文档](https://mui.com/material-ui/customization/theming/)。