# Loading 组件

一个功能丰富、高度可定制的Loading组件，支持多种加载动画、样式和配置选项。

## 特性

- 🎨 **多种动画效果**: spinner、dots、pulse、bars、ripple
- 📏 **灵活的尺寸**: 预设尺寸（small/medium/large）或自定义数值
- 🎯 **多种定位**: 居中、顶部、底部
- 🌈 **自定义样式**: 颜色、背景模式、文本位置
- ⏱️ **延迟显示**: 避免短时间加载闪烁
- 🖥️ **全屏模式**: 支持全屏遮罩
- 🎛️ **高度可定制**: 支持自定义加载器组件

## 基础用法

```tsx
import Loading from '@/shared-ui/loading';

// 基础用法
<Loading loading={isLoading}>
  <div>内容区域</div>
</Loading>

// 带文本
<Loading loading={isLoading} text="正在加载...">
  <div>内容区域</div>
</Loading>
```

## 动画类型

```tsx
// 圆形旋转器（默认）
<Loading loading={true} variant="spinner" />

// 三点动画
<Loading loading={true} variant="dots" />

// 脉冲动画
<Loading loading={true} variant="pulse" />

// 柱状动画
<Loading loading={true} variant="bars" />

// 波纹动画
<Loading loading={true} variant="ripple" />
```

## 尺寸和颜色

```tsx
// 预设尺寸
<Loading loading={true} size="small" />
<Loading loading={true} size="medium" />
<Loading loading={true} size="large" />

// 自定义尺寸
<Loading loading={true} size={60} />

// 自定义颜色
<Loading loading={true} color="#ff5722" />
```

## 背景模式

```tsx
// 半透明遮罩（默认）
<Loading loading={true} backgroundMode="overlay" />

// 透明背景
<Loading loading={true} backgroundMode="transparent" />

// 模糊背景
<Loading loading={true} backgroundMode="blur" />

// 无背景
<Loading loading={true} backgroundMode="none" />
```

## 文本配置

```tsx
// 文本在下方（默认）
<Loading loading={true} text="加载中..." textPosition="bottom" />

// 文本在上方
<Loading loading={true} text="加载中..." textPosition="top" />

// 文本在右侧
<Loading loading={true} text="加载中..." textPosition="right" />

// 文本在左侧
<Loading loading={true} text="加载中..." textPosition="left" />
```

## 定位

```tsx
// 居中（默认）
<Loading loading={true} position="center" />

// 顶部
<Loading loading={true} position="top" />

// 底部
<Loading loading={true} position="bottom" />
```

## 全屏模式

```tsx
<Loading 
  loading={true} 
  fullscreen={true}
  text="正在处理，请稍候..."
  variant="spinner"
  size="large"
/>
```

## 延迟显示

```tsx
// 300ms后才显示，避免快速加载的闪烁
<Loading 
  loading={true} 
  delay={300}
  text="加载中..."
/>
```

## 自定义样式

```tsx
<Loading 
  loading={true}
  sx={{ borderRadius: 2, padding: 2 }}
  loaderSx={{ backgroundColor: 'rgba(0,0,0,0.1)', padding: 2, borderRadius: 1 }}
  backgroundSx={{ backgroundColor: 'rgba(255,0,0,0.1)' }}
/>
```

## 自定义加载器

```tsx
<Loading 
  loading={true}
  customLoader={
    <div className="my-custom-loader">
      <img src="/custom-spinner.gif" alt="loading" />
    </div>
  }
  text="自定义加载中..."
/>
```

## 完整示例

```tsx
import React, { useState } from 'react';
import { Button, Card, CardContent } from '@mui/material';
import Loading from '@/shared-ui/loading';

const Example = () => {
  const [loading, setLoading] = useState(false);

  const handleLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };

  return (
    <Card>
      <CardContent>
        <Loading
          loading={loading}
          variant="dots"
          size="medium"
          color="#1976d2"
          text="正在获取数据..."
          textPosition="bottom"
          backgroundMode="blur"
          delay={200}
          minHeight={200}
        >
          <div>
            <h3>数据内容</h3>
            <p>这里是实际的内容区域</p>
            <Button onClick={handleLoad} disabled={loading}>
              开始加载
            </Button>
          </div>
        </Loading>
      </CardContent>
    </Card>
  );
};
```

## API 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| loading | boolean | false | 是否显示加载状态 |
| children | ReactNode | - | 子组件 |
| variant | 'spinner' \| 'dots' \| 'pulse' \| 'bars' \| 'ripple' | 'spinner' | 加载动画类型 |
| size | 'small' \| 'medium' \| 'large' \| number | 'medium' | 加载器大小 |
| color | string | '#1976d2' | 加载器颜色 |
| text | string | - | 加载文本 |
| textPosition | 'bottom' \| 'top' \| 'right' \| 'left' | 'bottom' | 文本位置 |
| position | 'center' \| 'top' \| 'bottom' | 'center' | 加载器位置 |
| backgroundMode | 'overlay' \| 'transparent' \| 'blur' \| 'none' | 'overlay' | 背景模式 |
| fullscreen | boolean | false | 是否全屏加载 |
| minHeight | number \| string | 100 | 最小高度 |
| delay | number | 0 | 延迟显示时间(ms) |
| sx | SxProps | - | 自定义样式 |
| loaderSx | SxProps | - | 加载器容器样式 |
| backgroundSx | SxProps | - | 背景样式 |
| customLoader | ReactNode | - | 自定义加载器组件 |

## 迁移指南

如果你正在从旧版本迁移，主要变化如下：

```tsx
// 旧版本
<Loading loading={true} sx={{ height: 200 }}>
  <div>内容</div>
</Loading>

// 新版本（向后兼容）
<Loading loading={true} minHeight={200}>
  <div>内容</div>
</Loading>

// 或使用新特性
<Loading 
  loading={true} 
  variant="dots" 
  text="加载中..."
  backgroundMode="blur"
>
  <div>内容</div>
</Loading>
```
