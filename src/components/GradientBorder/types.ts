import { SxProps, Theme } from "@mui/material";
import { ReactNode } from "react";

/**
 * 渐变方向类型
 */
export type GradientDirection = "horizontal" | "vertical" | "diagonal";

/**
 * 渐变边框组件属性
 */
export interface GradientBorderProps {
  /**
   * 子元素内容
   */
  children?: ReactNode;
  
  /**
   * 容器宽度
   * @default "100%"
   */
  width?: number | string;
  
  /**
   * 容器高度
   * @default "auto"
   */
  height?: number | string;
  
  /**
   * 边框宽度（像素）
   * @default 2
   */
  borderWidth?: number;
  
  /**
   * 圆角大小（像素）
   * @default 8
   */
  borderRadius?: number;
  
  /**
   * 渐变颜色数组
   * @default ["#ff0000", "#0000ff"]
   */
  colors?: string[];
  
  /**
   * 渐变方向
   * @default "horizontal"
   */
  direction?: GradientDirection;
  
  /**
   * 内部背景色
   * @default "transparent"
   */
  background?: string;
  
  /**
   * CSS 类名
   */
  className?: string;
  
  /**
   * MUI sx 样式对象
   */
  sx?: SxProps<Theme>;
  
  /**
   * 是否开启动画
   * @default false
   */
  animated?: boolean;
  
  /**
   * 动画持续时间
   * @default "3s"
   */
  animationDuration?: string;
}

/**
 * 渐变坐标配置
 */
export interface GradientCoords {
  x1: string;
  y1: string;
  x2: string;
  y2: string;
}

/**
 * 预设主题配置
 */
export interface GradientTheme {
  name: string;
  colors: string[];
  direction: GradientDirection;
  borderWidth: number;
  borderRadius: number;
  animated?: boolean;
}

/**
 * 常用预设主题
 */
export const GRADIENT_THEMES: Record<string, GradientTheme> = {
  // 科技蓝
  tech: {
    name: "科技蓝",
    colors: ["#00d4ff", "#0066ff", "#6600ff"],
    direction: "horizontal",
    borderWidth: 2,
    borderRadius: 12,
    animated: true,
  },
  
  // 彩虹
  rainbow: {
    name: "彩虹",
    colors: ["#ff0000", "#ff8000", "#ffff00", "#00ff00", "#0080ff", "#8000ff"],
    direction: "horizontal",
    borderWidth: 3,
    borderRadius: 16,
  },
  
  // 渐变紫
  purple: {
    name: "渐变紫",
    colors: ["#667eea", "#764ba2"],
    direction: "diagonal",
    borderWidth: 2,
    borderRadius: 8,
  },
  
  // 日落
  sunset: {
    name: "日落",
    colors: ["#ff9a9e", "#fecfef"],
    direction: "vertical",
    borderWidth: 2,
    borderRadius: 12,
  },
  
  // 海���
  ocean: {
    name: "海洋",
    colors: ["#a8edea", "#fed6e3"],
    direction: "diagonal",
    borderWidth: 2,
    borderRadius: 10,
  },
  
  // 炫彩
  neon: {
    name: "炫彩",
    colors: ["#f093fb", "#f5576c"],
    direction: "horizontal",
    borderWidth: 3,
    borderRadius: 20,
    animated: true,
  },
};