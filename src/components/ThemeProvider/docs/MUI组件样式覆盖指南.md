# MUI 组件样式覆盖指南

## 概述

本文档提供了 MUI Material 和 MUI X Date Pickers 所有可自定义组件的完整列表，以及如何在主题中覆盖其样式的说明。

## 主题配置结构

每个 MUI 组件都可以通过以下三个属性进行自定义：

```typescript
{
  MuiComponentName: {
    defaultProps?: {},     // 默认属性配置
    styleOverrides?: {},   // 样式覆盖
    variants?: []          // 自定义变体
  }
}
```

## 配置方式

### 1. 基础配置示例

```typescript
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButton: {
      // 默认属性
      defaultProps: {
        variant: 'contained',
        size: 'medium'
      },
      // 样式覆盖
      styleOverrides: {
        root: {
          borderRadius: '2px',
          textTransform: 'none'
        },
        contained: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
        }
      },
      // 自定义变体
      variants: [
        {
          props: { variant: 'gradient' },
          style: {
            background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)'
          }
        }
      ]
    }
  }
});
```

### 2. 添加自定义变体

需要先声明类型扩展：

```typescript
// 声明新的变体类型
declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    gradient: true;  // 添加新变体
  }
}

// 然后在主题中配置
{
  MuiButton: {
    variants: [
      {
        props: { variant: 'gradient' },
        style: {
          // 自定义样式
        }
      }
    ]
  }
}
```

## MUI Material 组件列表

### 表面组件 (Surfaces)
- **MuiAccordion** - 折叠面板
- **MuiAppBar** - 应用栏
- **MuiCard** - 卡片
- **MuiPaper** - 纸张容器

### 输入组件 (Inputs)
- **MuiAutocomplete** - 自动完成
- **MuiButton** - 按钮
- **MuiButtonGroup** - 按钮组
- **MuiCheckbox** - 复选框
- **MuiFab** - 浮动操作按钮
- **MuiRadio** - 单选按钮
- **MuiRating** - 评分
- **MuiSelect** - 选择器
- **MuiSlider** - 滑块
- **MuiSwitch** - 开关
- **MuiTextField** - 文本框（禁用，使用 OutlinedInput）
- **MuiToggleButton** - 切换按钮
- **MuiToggleButtonGroup** - 切换按钮组

### 输入基础组件
- **MuiFilledInput** - 填充输入框
- **MuiFormControl** - 表单控件
- **MuiFormControlLabel** - 表单控件标签
- **MuiFormGroup** - 表单组
- **MuiFormHelperText** - 表单帮助文本
- **MuiFormLabel** - 表单标签
- **MuiInput** - 基础输入框
- **MuiInputAdornment** - 输入装饰
- **MuiInputBase** - 输入基础
- **MuiInputLabel** - 输入标签
- **MuiOutlinedInput** - 轮廓输入框（推荐使用）

### 数据展示 (Data Display)
- **MuiAvatar** - 头像
- **MuiAvatarGroup** - 头像组
- **MuiBadge** - 徽章
- **MuiChip** - 芯片
- **MuiDivider** - 分割线
- **MuiIcon** - 图标
- **MuiIconButton** - 图标按钮
- **MuiList** - 列表
- **MuiListItem** - 列表项
- **MuiListItemAvatar** - 列表项头像
- **MuiListItemButton** - 列表项按钮
- **MuiListItemIcon** - 列表项图标
- **MuiListItemSecondaryAction** - 列表项次要操作
- **MuiListItemText** - 列表项文本
- **MuiListSubheader** - 列表副标题
- **MuiTable** - 表格
- **MuiTableBody** - 表格主体
- **MuiTableCell** - 表格单元格
- **MuiTableContainer** - 表格容器
- **MuiTableFooter** - 表格页脚
- **MuiTableHead** - 表格头部
- **MuiTablePagination** - 表格分页
- **MuiTableRow** - 表格行
- **MuiTableSortLabel** - 表格排序标签
- **MuiTooltip** - 工具提示
- **MuiTypography** - 排版

### 反馈组件 (Feedback)
- **MuiAlert** - 警告提示
- **MuiAlertTitle** - 警告标题
- **MuiBackdrop** - 背景遮罩
- **MuiCircularProgress** - 环形进度
- **MuiDialog** - 对话框
- **MuiDialogActions** - 对话框操作
- **MuiDialogContent** - 对话框内容
- **MuiDialogContentText** - 对话框内容文本
- **MuiDialogTitle** - 对话框标题
- **MuiLinearProgress** - 线性进度
- **MuiSkeleton** - 骨架屏
- **MuiSnackbar** - 消息条
- **MuiSnackbarContent** - 消息条内容

### 导航组件 (Navigation)
- **MuiBottomNavigation** - 底部导航
- **MuiBottomNavigationAction** - 底部导航操作
- **MuiBreadcrumbs** - 面包屑
- **MuiDrawer** - 抽屉
- **MuiLink** - 链接
- **MuiMenu** - 菜单
- **MuiMenuItem** - 菜单项
- **MuiMenuList** - 菜单列表
- **MuiMobileStepper** - 移动端步进器
- **MuiPagination** - 分页
- **MuiPaginationItem** - 分页项
- **MuiSpeedDial** - 快速拨号
- **MuiSpeedDialAction** - 快速拨号操作
- **MuiSpeedDialIcon** - 快速拨号图标
- **MuiStep** - 步骤
- **MuiStepButton** - 步骤按钮
- **MuiStepConnector** - 步骤连接器
- **MuiStepContent** - 步骤内容
- **MuiStepIcon** - 步骤图标
- **MuiStepLabel** - 步骤标签
- **MuiStepper** - 步进器
- **MuiTab** - 标签页
- **MuiTabs** - 标签页组

### 布局组件 (Layout)
- **MuiContainer** - 容器
- **MuiGrid** - 网格（新版使用 size 属性）
- **MuiGridLegacy** - 旧版网格
- **MuiImageList** - 图片列表
- **MuiImageListItem** - 图片列表项
- **MuiImageListItemBar** - 图片列表项栏
- **MuiStack** - 堆栈布局

### 工具组件 (Utils)
- **MuiClickAwayListener** - 点击外部监听
- **MuiCollapse** - 折叠
- **MuiCssBaseline** - CSS 基线
- **MuiFade** - 淡入淡出
- **MuiGrow** - 增长动画
- **MuiModal** - 模态框
- **MuiNoSsr** - 无服务端渲染
- **MuiPopover** - 弹出层
- **MuiPopper** - 弹出定位器
- **MuiPortal** - 传送门
- **MuiScopedCssBaseline** - 作用域 CSS 基线
- **MuiSlide** - 滑动
- **MuiSwipeableDrawer** - 可滑动抽屉
- **MuiToolbar** - 工具栏
- **MuiTouchRipple** - 触摸涟漪
- **MuiUseMediaQuery** - 媒体查询钩子
- **MuiZoom** - 缩放动画

### 过渡动画组件
- **MuiAccordionActions** - 折叠面板操作
- **MuiAccordionDetails** - 折叠面板详情
- **MuiAccordionSummary** - 折叠面板摘要
- **MuiCardActionArea** - 卡片操作区域
- **MuiCardActions** - 卡片操作
- **MuiCardContent** - 卡片内容
- **MuiCardHeader** - 卡片头部
- **MuiCardMedia** - 卡片媒体
- **MuiPickersFadeTransitionGroup** - 选择器淡入淡出过渡组
- **MuiPickersSlideTransition** - 选择器滑动过渡

## MUI X Date Pickers 组件列表

### 时钟组件
- **MuiClock** - 时钟
- **MuiClockNumber** - 时钟数字
- **MuiClockPointer** - 时钟指针
- **MuiTimeClock** - 时间时钟

### 日历组件
- **MuiDateCalendar** - 日期日历
- **MuiDayCalendar** - 日期日历
- **MuiDayCalendarSkeleton** - 日期日历骨架
- **MuiMonthCalendar** - 月份日历
- **MuiYearCalendar** - 年份日历
- **MuiPickersCalendarHeader** - 日历头部
- **MuiPickersDay** - 日期选择器日期
- **MuiPickerDay2** - 日期选择器日期 v2

### 数字时钟组件
- **MuiDigitalClock** - 数字时钟
- **MuiMultiSectionDigitalClock** - 多段数字时钟
- **MuiMultiSectionDigitalClockSection** - 多段数字时钟段

### 选择器组件
- **MuiDatePicker** - 日期选择器
- **MuiDesktopDatePicker** - 桌面日期选择器
- **MuiMobileDatePicker** - 移动日期选择器
- **MuiStaticDatePicker** - 静态日期选择器
- **MuiTimePicker** - 时间选择器
- **MuiDesktopTimePicker** - 桌面时间选择器
- **MuiMobileTimePicker** - 移动时间选择器
- **MuiStaticTimePicker** - 静态时间选择器
- **MuiDateTimePicker** - 日期时间选择器
- **MuiDesktopDateTimePicker** - 桌面日期时间选择器
- **MuiMobileDateTimePicker** - 移动日期时间选择器
- **MuiStaticDateTimePicker** - 静态日期时间选择器

### 输入字段组件
- **MuiDateField** - 日期字段
- **MuiTimeField** - 时间字段
- **MuiDateTimeField** - 日期时间字段
- **MuiPickersTextField** - 选择器文本框
- **MuiPickersInputBase** - 选择器输入基础
- **MuiPickersInput** - 选择器输入
- **MuiPickersFilledInput** - 选择器填充输入
- **MuiPickersOutlinedInput** - 选择器轮廓输入

### 工具栏组件
- **MuiDatePickerToolbar** - 日期选择器工具栏
- **MuiTimePickerToolbar** - 时间选择器工具栏
- **MuiDateTimePickerToolbar** - 日期时间选择器工具栏
- **MuiDateTimePickerTabs** - 日期时间选择器标签
- **MuiPickersToolbar** - 选择器工具栏
- **MuiPickersToolbarButton** - 选择器工具栏按钮
- **MuiPickersToolbarText** - 选择器工具栏文本

### 其他组件
- **MuiLocalizationProvider** - 本地化提供者
- **MuiPickersArrowSwitcher** - 选择器箭头切换器
- **MuiPickersLayout** - 选择器布局
- **MuiPickerPopper** - 选择器弹出层
- **MuiPickersSectionList** - 选择器段列表

## 样式覆盖最佳实践

### 1. 使用主题统一管理

```typescript
// src/components/ThemeProvider/themes/custom/components/Button.ts
export function createButtonConfig(theme: Theme): Components<Theme> {
  return {
    MuiButton: {
      styleOverrides: {
        root: {
          // 使用主题变量而非硬编码值
          borderRadius: theme.shape.borderRadius,
          color: theme.palette.primary.main,
          padding: theme.spacing(1, 2)
        }
      }
    }
  };
}
```

### 2. 响应式样式

```typescript
{
  MuiContainer: {
    styleOverrides: {
      root: {
        [theme.breakpoints.up('sm')]: {
          paddingLeft: theme.spacing(3),
          paddingRight: theme.spacing(3)
        }
      }
    }
  }
}
```

### 3. 条件样式

```typescript
{
  MuiButton: {
    styleOverrides: {
      root: ({ theme, ownerState }) => ({
        ...(ownerState.variant === 'contained' && {
          backgroundColor: theme.palette.primary.main
        }),
        ...(ownerState.size === 'small' && {
          padding: theme.spacing(0.5, 1)
        })
      })
    }
  }
}
```

### 4. 伪类和伪元素

```typescript
{
  MuiButton: {
    styleOverrides: {
      root: {
        '&:hover': {
          backgroundColor: 'rgba(0, 0, 0, 0.04)'
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          // ...
        }
      }
    }
  }
}
```

## 注意事项

1. **避免使用 TextField**：项目规范要求使用 `OutlinedInput` 替代 `TextField`
2. **优先使用主题变量**：避免硬编码颜色、间距等值
3. **类型安全**：添加新变体时必须先声明类型扩展
4. **模块化管理**：将每个组件的配置单独管理，便于维护
5. **性能考虑**：避免在 styleOverrides 中使用复杂的计算逻辑

## 参考链接

- [MUI Theme Customization](https://mui.com/material-ui/customization/theme-components/)
- [MUI Component API](https://mui.com/material-ui/api/)
- [MUI X Date Pickers](https://mui.com/x/react-date-pickers/)