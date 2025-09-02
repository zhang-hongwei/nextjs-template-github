# ResizeablePanels 组件

一个基于 `react-resizable-panels` 的可调整大小的面板组件。

## 类型定义

### PanelConfig
```typescript
interface PanelConfig {
    defaultSize?: number;  // 面板的默认大小（百分比）
    minSize?: number;      // 面板的最小大小（百分比）
    maxSize?: number;      // 面板的最大大小（百分比）
}
```

### SlotProps
```typescript
interface SlotProps {
    left?: PanelConfig;    // 左侧面板配置
    center?: PanelConfig;  // 中间面板配置
    right?: PanelConfig;   // 右侧面板配置
}
```

### ResizeablePanelsProps
```typescript
interface ResizeablePanelsProps {
    left: React.ReactNode;     // 左侧面板内容
    right: React.ReactNode;    // 右侧面板内容
    center: React.ReactNode;   // 中间面板内容
    slotProps?: SlotProps;     // 各面板的配置选项
}
```

## 使用示例

### 基本用法
```tsx
import ResizeablePanels from '@/components/resizeablePanels';

<ResizeablePanels
    left={<div>左侧内容</div>}
    center={<div>中间内容</div>}
    right={<div>右侧内容</div>}
/>
```

### 带配置的用法
```tsx
import ResizeablePanels from '@/components/resizeablePanels';

<ResizeablePanels
    left={<div>左侧内容</div>}
    center={<div>中间内容</div>}
    right={<div>右侧内容</div>}
    slotProps={{
        left: {
            defaultSize: 10,
            minSize: 5,
            maxSize: 20
        },
        center: {
            defaultSize: 70,
            minSize: 50
        },
        right: {
            defaultSize: 20,
            minSize: 15,
            maxSize: 30
        }
    }}
/>
```

### 动态配置
```tsx
import ResizeablePanels from '@/components/resizeablePanels';

const [showRightPanel, setShowRightPanel] = useState(false);

<ResizeablePanels
    left={<div>左侧内容</div>}
    center={<div>中间内容</div>}
    right={showRightPanel ? <div>右侧内容</div> : null}
    slotProps={{
        right: {
            defaultSize: showRightPanel ? 20 : 0,
            minSize: showRightPanel ? 15 : 0,
            maxSize: showRightPanel ? 30 : 0,
        }
    }}
/>
```

## 默认值

- **左侧面板**: `defaultSize: 5`, `minSize: 5`, `maxSize: 5`
- **中间面板**: `defaultSize: 75`
- **右侧面板**: 无默认值，需要手动配置

## 注意事项

1. 所有大小值都是百分比（0-100）
2. 三个面板的大小总和应该接近 100%
3. 当面板内容为 `null` 时，建议将对应的 `defaultSize` 设置为 0
4. 组件会自动处理面板之间的分隔线样式 