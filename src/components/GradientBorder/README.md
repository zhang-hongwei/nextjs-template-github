# GradientBorder 渐变边框组件

一个支持完美圆角的 SVG 渐变边框组件，适用于现代化 UI 设计。

## 特性

- ✅ **完美圆角支持** - 使用 SVG 实现，无 CSS borderImage 的圆角限制
- ✅ **多种渐变方向** - 支持水平、垂直、对角线渐变
- ✅ **多色渐变** - 支持任意数量的颜色
- ✅ **动画效果** - 可选的颜色动画和旋转效果
- ✅ **完全响应式** - 支持百分比和固定尺寸
- ✅ **高度可定制** - 边框宽度、圆角、背景色等
- ✅ **TypeScript 支持** - 完整的类型定义

## 基础用法

```tsx
import GradientBorder from '@/components/GradientBorder';

<GradientBorder
  width={300}
  height={200}
  colors={['#ff0000', '#0000ff']}
  borderRadius={12}
>
  <div>你的内容</div>
</GradientBorder>
```

## API 参数

| 参数 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `children` | `React.ReactNode` | - | 子元素内容 |
| `width` | `number \| string` | `'100%'` | 容器宽度 |
| `height` | `number \| string` | `'auto'` | 容器高度 |
| `borderWidth` | `number` | `2` | 边框宽度（像素） |
| `borderRadius` | `number` | `8` | 圆角大小（像素） |
| `colors` | `string[]` | `['#ff0000', '#0000ff']` | 渐变颜色数组 |
| `direction` | `'horizontal' \| 'vertical' \| 'diagonal'` | `'horizontal'` | 渐变方向 |
| `background` | `string` | `'transparent'` | 内部背景色 |
| `className` | `string` | - | CSS 类名 |
| `sx` | `SxProps<Theme>` | - | MUI sx 样式对象 |
| `animated` | `boolean` | `false` | 是否开启动画 |
| `animationDuration` | `string` | `'3s'` | 动画持续时间 |

## 使用示例

### 1. 基础渐变边框

```tsx
<GradientBorder
  width={300}
  height={150}
  colors={['#ff0000', '#0000ff']}
  borderRadius={12}
>
  <Typography>基础渐变边框</Typography>
</GradientBorder>
```

### 2. 多色渐变

```tsx
<GradientBorder
  colors={['#ff0000', '#00ff00', '#0000ff', '#ffff00']}
  borderRadius={12}
>
  <Typography>彩虹渐变边框</Typography>
</GradientBorder>
```

### 3. 垂直渐变

```tsx
<GradientBorder
  colors={['#ff6b6b', '#4ecdc4']}
  direction="vertical"
  borderRadius={12}
>
  <Typography>垂直渐变</Typography>
</GradientBorder>
```

### 4. 动画效果

```tsx
<GradientBorder
  colors={['#ff9a9e', '#fecfef', '#fecfef', '#ff9a9e']}
  animated
  animationDuration="2s"
  borderRadius={12}
>
  <Typography>动画渐变边框</Typography>
</GradientBorder>
```

### 5. 科技风格

```tsx
<GradientBorder
  width={400}
  height={200}
  colors={['#00d4ff', '#0066ff', '#6600ff', '#00d4ff']}
  borderWidth={3}
  borderRadius={16}
  background="rgba(0, 20, 40, 0.8)"
  animated
  animationDuration="4s"
>
  <Box p={2}>
    <Typography variant="h6">科技感界面</Typography>
    <Typography variant="body2">
      适用于大屏展示、科技产品等场景
    </Typography>
  </Box>
</GradientBorder>
```

### 6. 响应式布局

```tsx
<GradientBorder
  width="100%"
  height={120}
  colors={['#a8edea', '#fed6e3']}
  borderRadius={8}
>
  <Typography>自适应宽度容器</Typography>
</GradientBorder>
```

## 设计原理

### 为什么不用 CSS borderImage？

CSS `borderImage` 虽然可以实现渐变边框，但存在以下限制：

```css
/* CSS 方法的问题 */
.gradient-border {
  border: 2px solid;
  border-image: linear-gradient(45deg, red, blue) 1;
  border-radius: 10px; /* ❌ 圆角会被忽略 */
}
```

### SVG 方案的优势

1. **完美圆角支持** - SVG `<rect>` 的 `rx` 和 `ry` 属性
2. **精确控制** - 边框宽度、渐变方向完全可控
3. **动画友好** - 支持 SVG 动画
4. **跨浏览器兼容** - 现代浏览器全支持
5. **缩放友好** - 矢量图形，任意缩放不失真

## 最佳实践

### 1. 颜色选择

```tsx
// ✅ 推荐：使用相近色调
colors={['#667eea', '#764ba2']}

// ✅ 推荐：科技蓝色系
colors={['#00d4ff', '#0066ff', '#6600ff']}

// ⚠️ 注意：高对比度组合要谨慎使用
colors={['#ff0000', '#00ff00']} // 可能过于刺眼
```

### 2. 性能优化

```tsx
// ✅ 避免过于频繁的动画
animationDuration="3s" // 而不是 "0.1s"

// ✅ 合理使用动画
animated={isHighPerformanceMode ? false : true}
```

### 3. 响应式设计

```tsx
// ✅ 使用 sx 属性适配不同屏幕
<GradientBorder
  sx={{
    width: { xs: '100%', md: '300px' },
    height: { xs: '120px', md: '200px' }
  }}
>
```

## 与现有 GradientBox 的区别

| 特性 | GradientBox | GradientBorder |
|------|-------------|----------------|
| 圆角支持 | ❌ 有限制 | ✅ 完美支持 |
| 渐变方向 | 固定 | ✅ 可配置 |
| 动画效果 | ❌ 不支持 | ✅ 支持 |
| 多色渐变 | ❌ 仅双色 | ✅ 任意色数 |
| 边框宽度 | 固定 1px | ✅ 可配置 |
| 实现方式 | CSS borderImage | SVG |

## 常见问题

### Q: 为什么不直接升级 GradientBox？
A: 为了保持向后兼容，创建了新组件。如果你的项目对圆角有要求，建议使用 `GradientBorder`。

### Q: 动画会影响性能吗？
A: SVG 动画性能通常很好，但建议在页面中不要使用过多的动画边框。

### Q: 支持哪些浏览器？
A: 支持所有现代浏览器，IE11+ 也可以正常工作。

## 更新日志

- `v1.0.0` - 初始版本，完整功能实现