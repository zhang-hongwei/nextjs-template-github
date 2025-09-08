/**
 * Material-UI 主题配置主入口 - 完全动态配置
 * 基于 UKO React Dashboard 的现代化主题配置，支持亮色/暗色模式
 * 使用来自 https://uko-react.vercel.app/dashboard 的设计系统
 */

import { createThemeConfig } from "./config";
import { createPaletteConfig } from "./palette";
import { createTypographyConfig } from "./typography";
import { createBreakpointsConfig } from "./breakpoints";
import { createShadowsConfig } from "./shadows";
import { createComponentsConfig } from "./components";
import {
  createTheme,
  type Theme,
  type ThemeOptions,
} from "@mui/material/styles";

// 动态主题工厂函数
export function createCustomTheme(config?: any): Theme {
  const themeConfig = createThemeConfig(config);
  const paletteConfig = createPaletteConfig(config);

  // 首先创建基础主题以获取 palette 等信息
  const baseTheme = createTheme({
    ...themeConfig,
    ...paletteConfig,
    typography: createTypographyConfig(config),
    shape: {
      borderRadius: 12, // UKO风格圆角
    },
    spacing: 8, // 间距
    breakpoints: createBreakpointsConfig(config),
    shadows: createShadowsConfig(config),
  } as ThemeOptions);

  // 然后使用完整的主题信息创建组件配置
  const components = createComponentsConfig(baseTheme);

  // 最终返回完整主题
  return createTheme({
    ...baseTheme,
    components,
  });
}

// 🚀 导出动态主题工厂函数作为默认导出
export default createCustomTheme;

// 同时导出各个模块创建函数，方便单独使用
export { createThemeConfig } from "./config";
export { createPaletteConfig, createEnhancedPaletteConfig } from "./palette";
export { createTypographyConfig } from "./typography";
export { createBreakpointsConfig } from "./breakpoints";
export { createShadowsConfig } from "./shadows";
export { createComponentsConfig } from "./components";
export {
  neutral,
  primary,
  success,
  info,
  warning,
  error,
  ukoColors,
} from "./colors";
