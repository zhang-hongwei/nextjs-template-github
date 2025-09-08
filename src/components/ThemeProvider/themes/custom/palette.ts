/**
 * 主题调色板配置
 * 基于 UKO React Dashboard 的颜色系统
 */

import { alpha } from "@mui/material/styles";
import {
  neutral,
  primary,
  success,
  info,
  warning,
  error,
  ukoColors,
  withAlphas,
} from "./colors";

// 🎨 增强调色板创建器
export function createEnhancedPalette(mode: "light" | "dark" = "light") {
  const baseColors = {
    primary,
    secondary: withAlphas({
      lightest: neutral[300],
      light: neutral[600],
      main: neutral[800],
      dark: neutral[900],
      darkest: neutral[950],
      contrastText: "#FFFFFF",
    }),
    success,
    warning,
    error,
    info,
    neutral,
  };

  // 根据模式调整背景和文本
  const modeSpecific = {
    background: {
      default:
        mode === "light"
          ? ukoColors.mainBgColorLight
          : ukoColors.mainBgColorDark,
      paper: mode === "light" ? neutral[200] : neutral[950],
    },
    text: {
      primary:
        mode === "light" ? ukoColors.mainColorLight : ukoColors.mainColorDark,
      secondary: mode === "light" ? neutral[800] : neutral[700],
    },
    divider: mode === "light" ? neutral[400] : neutral[800],
    action: {
      hover:
        mode === "light"
          ? alpha(neutral[900], 0.04)
          : alpha(neutral[100], 0.04),
      selected:
        mode === "light"
          ? alpha(neutral[900], 0.08)
          : alpha(neutral[100], 0.08),
      disabled: mode === "light" ? neutral[500] : neutral[700],
      disabledBackground: mode === "light" ? neutral[300] : neutral[900],
    },
  };

  return {
    ...baseColors,
    ...modeSpecific,
  };
}

// 🎨 导出增强配置创建器
export function createEnhancedPaletteConfig(config?: any) {
  return {
    colorSchemes: {
      light: {
        palette: createEnhancedPalette("light"),
      },
      dark: {
        palette: createEnhancedPalette("dark"),
      },
    },
    defaultColorScheme: "light",
  };
}

// 创建调色板配置
export function createPaletteConfig(config?: any) {
  return createEnhancedPaletteConfig(config);
}
