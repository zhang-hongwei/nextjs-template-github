// 方向类型定义
export type Direction = "up" | "down" | "left" | "right";

// 缩放类型定义
export type ZoomAction = "zoomIn" | "zoomOut";

// 控制操作类型（组合方向和缩放）
export type ControlAction = Direction | ZoomAction;

// 方向点击回调类型
export type OnDirectionClick = (direction: Direction) => void;

// 控制操作回调类型
export type OnControlAction = (action: ControlAction) => void;

// 通用 sx 属性类型
export interface SxProps {
  sx?: object;
}

// 控制面板组件属性
export interface ControlPanelProps extends SxProps {
  width?: string | number;
  height?: string | number;
  onDirectionClick?: OnControlAction;
}