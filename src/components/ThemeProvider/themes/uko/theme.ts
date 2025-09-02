/**
 * Uko Dashboard 主题配置
 * 基于现代 Dashboard 设计的配色方案和样式规范
 */

import { ThemeColorPresets } from "@/types/enum";

// Uko 主题配色方案
export const ukoColorPalette = {
  // 主色调 - 现代蓝色系
  primary: {
    lighter: '#E3F2FD',
    light: '#90CAF9', 
    main: '#2196F3',
    dark: '#1976D2',
    darker: '#0D47A1',
    contrastText: '#FFFFFF',
  },

  // 辅助色调 - 紫色系
  secondary: {
    lighter: '#F3E5F5',
    light: '#CE93D8',
    main: '#9C27B0', 
    dark: '#7B1FA2',
    darker: '#4A148C',
    contrastText: '#FFFFFF',
  },

  // 成功色 - 绿色系
  success: {
    lighter: '#E8F5E8',
    light: '#81C784',
    main: '#4CAF50',
    dark: '#388E3C', 
    darker: '#1B5E20',
    contrastText: '#FFFFFF',
  },

  // 警告色 - 橙色系
  warning: {
    lighter: '#FFF3E0',
    light: '#FFB74D',
    main: '#FF9800',
    dark: '#F57C00',
    darker: '#E65100',
    contrastText: '#FFFFFF',
  },

  // 错误色 - 红色系
  error: {
    lighter: '#FFEBEE',
    light: '#EF5350',
    main: '#F44336',
    dark: '#D32F2F',
    darker: '#B71C1C',
    contrastText: '#FFFFFF',
  },

  // 信息色 - 青色系
  info: {
    lighter: '#E0F2F1',
    light: '#4DB6AC',
    main: '#009688',
    dark: '#00695C',
    darker: '#004D40',
    contrastText: '#FFFFFF',
  },

  // 中性色系 - 现代灰色调
  grey: {
    50: '#FAFAFA',
    100: '#F5F5F5',
    200: '#EEEEEE', 
    300: '#E0E0E0',
    400: '#BDBDBD',
    500: '#9E9E9E',
    600: '#757575',
    700: '#616161',
    800: '#424242',
    900: '#212121',
  },

  // 背景色系
  background: {
    light: {
      default: '#FAFBFC',
      paper: '#FFFFFF',
      neutral: '#F8F9FA',
      hover: 'rgba(33, 150, 243, 0.04)',
      selected: 'rgba(33, 150, 243, 0.08)',
      disabled: 'rgba(0, 0, 0, 0.02)',
    },
    dark: {
      default: '#0A0E27',
      paper: '#161B2D',
      neutral: '#1C2536',
      hover: 'rgba(33, 150, 243, 0.08)',
      selected: 'rgba(33, 150, 243, 0.12)',
      disabled: 'rgba(255, 255, 255, 0.02)',
    },
  },

  // 文本色系
  text: {
    light: {
      primary: 'rgba(17, 25, 39, 0.87)',
      secondary: 'rgba(17, 25, 39, 0.6)',
      disabled: 'rgba(17, 25, 39, 0.38)',
      caption: 'rgba(17, 25, 39, 0.5)',
    },
    dark: {
      primary: 'rgba(255, 255, 255, 0.87)',
      secondary: 'rgba(255, 255, 255, 0.6)',
      disabled: 'rgba(255, 255, 255, 0.38)',
      caption: 'rgba(255, 255, 255, 0.5)',
    },
  },

  // 边框色系
  border: {
    light: {
      default: 'rgba(17, 25, 39, 0.12)',
      hover: 'rgba(33, 150, 243, 0.5)',
      divider: 'rgba(17, 25, 39, 0.08)',
      focus: 'rgba(33, 150, 243, 0.25)',
    },
    dark: {
      default: 'rgba(255, 255, 255, 0.12)',
      hover: 'rgba(33, 150, 243, 0.5)',
      divider: 'rgba(255, 255, 255, 0.08)',
      focus: 'rgba(33, 150, 243, 0.25)',
    },
  },
} as const;

// Uko 主题阴影系统
export const ukoShadows = {
  none: 'none',
  xs: '0px 1px 2px rgba(17, 25, 39, 0.05)',
  sm: '0px 1px 3px rgba(17, 25, 39, 0.1), 0px 1px 2px rgba(17, 25, 39, 0.06)',
  md: '0px 4px 6px -1px rgba(17, 25, 39, 0.1), 0px 2px 4px -1px rgba(17, 25, 39, 0.06)',
  lg: '0px 10px 15px -3px rgba(17, 25, 39, 0.1), 0px 4px 6px -2px rgba(17, 25, 39, 0.05)',
  xl: '0px 20px 25px -5px rgba(17, 25, 39, 0.1), 0px 10px 10px -5px rgba(17, 25, 39, 0.04)',
  card: '0px 1px 3px rgba(17, 25, 39, 0.12), 0px 1px 2px rgba(17, 25, 39, 0.24)',
  dropdown: '0px 4px 16px rgba(17, 25, 39, 0.12)',
  modal: '0px 25px 50px -12px rgba(17, 25, 39, 0.25)',
} as const;

// Uko 主题圆角系统
export const ukoRadius = {
  none: '0px',
  xs: '2px',
  sm: '4px',
  md: '6px',
  lg: '8px',
  xl: '12px',
  '2xl': '16px',
  '3xl': '24px',
  full: '50%',
} as const;

// Uko 主题间距系统
export const ukoSpacing = {
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  '4xl': '40px',
  '5xl': '48px',
  '6xl': '64px',
} as const;

// Uko 主题字体系统
export const ukoTypography = {
  fontFamily: {
    primary: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    secondary: '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"Fira Code", "Monaco", "Consolas", monospace',
  },
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '30px',
    '4xl': '36px',
    '5xl': '48px',
  },
  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
  lineHeight: {
    tight: 1.25,
    normal: 1.5,
    relaxed: 1.75,
  },
} as const;

// 导出类型
export type UkoColorPalette = typeof ukoColorPalette;
export type UkoShadows = typeof ukoShadows;
export type UkoRadius = typeof ukoRadius;
export type UkoSpacing = typeof ukoSpacing;
export type UkoTypography = typeof ukoTypography;
