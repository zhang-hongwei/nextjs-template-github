/**
 * Minimals Dashboard 主题配置
 * 基于极简主义设计的配色方案和样式规范
 */

// Minimals 主题配色方案
export const minimalsColorPalette = {
  // 主色调 - 现代绿色系
  primary: {
    lighter: '#C8FAD6',
    light: '#5BE49B', 
    main: '#00A76F',
    dark: '#007867',
    darker: '#004B50',
    contrastText: '#FFFFFF',
  },

  // 辅助色调 - 深蓝色系
  secondary: {
    lighter: '#D6E4FF',
    light: '#84A9FF',
    main: '#3366FF', 
    dark: '#1939B7',
    darker: '#091A7A',
    contrastText: '#FFFFFF',
  },

  // 成功色 - 绿色系
  success: {
    lighter: '#D3FCD2',
    light: '#77ED8B',
    main: '#22C55E',
    dark: '#118D57', 
    darker: '#065F46',
    contrastText: '#FFFFFF',
  },

  // 警告色 - 橙色系
  warning: {
    lighter: '#FFF5CC',
    light: '#FFD666',
    main: '#FFAB00',
    dark: '#B76E00',
    darker: '#7A4100',
    contrastText: '#212B36',
  },

  // 错误色 - 红色系
  error: {
    lighter: '#FFE9D5',
    light: '#FFAC82',
    main: '#FF5630',
    dark: '#B71D18',
    darker: '#7A0916',
    contrastText: '#FFFFFF',
  },

  // 信息色 - 青色系
  info: {
    lighter: '#CAFDF5',
    light: '#61F3F3',
    main: '#00B8D9',
    dark: '#006C9C',
    darker: '#003768',
    contrastText: '#FFFFFF',
  },

  // 中性色系 - Minimals 灰色调
  grey: {
    50: '#F9FAFB',
    100: '#F4F6F8',
    200: '#DFE3E8', 
    300: '#C4CDD5',
    400: '#919EAB',
    500: '#637381',
    600: '#454F5B',
    700: '#212B36',
    800: '#161C24',
    900: '#0C1419',
  },

  // 背景色系
  background: {
    light: {
      default: '#FFFFFF',
      paper: '#FFFFFF',
      neutral: '#F4F6F8',
      hover: 'rgba(0, 167, 111, 0.04)',
      selected: 'rgba(0, 167, 111, 0.08)',
      disabled: 'rgba(145, 158, 171, 0.08)',
    },
    dark: {
      default: '#161C24',
      paper: '#212B36',
      neutral: '#454F5B',
      hover: 'rgba(0, 167, 111, 0.08)',
      selected: 'rgba(0, 167, 111, 0.12)',
      disabled: 'rgba(145, 158, 171, 0.12)',
    },
  },

  // 文本色系
  text: {
    light: {
      primary: '#212B36',
      secondary: '#637381',
      disabled: '#919EAB',
      caption: '#454F5B',
    },
    dark: {
      primary: '#FFFFFF',
      secondary: '#919EAB',
      disabled: '#637381',
      caption: '#919EAB',
    },
  },

  // 边框色系
  border: {
    light: {
      default: 'rgba(145, 158, 171, 0.2)',
      hover: 'rgba(0, 167, 111, 0.32)',
      divider: 'rgba(145, 158, 171, 0.2)',
      focus: 'rgba(0, 167, 111, 0.24)',
    },
    dark: {
      default: 'rgba(145, 158, 171, 0.2)',
      hover: 'rgba(0, 167, 111, 0.32)',
      divider: 'rgba(145, 158, 171, 0.2)',
      focus: 'rgba(0, 167, 111, 0.24)',
    },
  },
} as const;

// Minimals 主题阴影系统
export const minimalsShadows = {
  none: 'none',
  xs: '0 1px 2px 0 rgba(145, 158, 171, 0.08)',
  sm: '0 1px 3px 0 rgba(145, 158, 171, 0.12), 0 1px 2px 0 rgba(145, 158, 171, 0.24)',
  md: '0 4px 6px -1px rgba(145, 158, 171, 0.12), 0 2px 4px -1px rgba(145, 158, 171, 0.12)',
  lg: '0 10px 15px -3px rgba(145, 158, 171, 0.12), 0 4px 6px -2px rgba(145, 158, 171, 0.12)',
  xl: '0 20px 25px -5px rgba(145, 158, 171, 0.12), 0 10px 10px -5px rgba(145, 158, 171, 0.12)',
  card: '0 0 2px 0 rgba(145, 158, 171, 0.08), 0 12px 24px -4px rgba(145, 158, 171, 0.08)',
  dropdown: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 20px 40px -4px rgba(145, 158, 171, 0.24)',
  modal: '0 8px 16px 0 rgba(145, 158, 171, 0.24)',
} as const;

// Minimals 主题圆角系统
export const minimalsRadius = {
  none: '0px',
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  '2xl': '24px',
  '3xl': '32px',
  full: '50%',
} as const;

// Minimals 主题间距系统
export const minimalsSpacing = {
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

// Minimals 主题字体系统
export const minimalsTypography = {
  fontFamily: {
    primary: '"Public Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    secondary: '"Barlow", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"Fira Code", "Monaco", "Consolas", monospace',
  },
  fontSize: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '18px',
    xl: '20px',
    '2xl': '24px',
    '3xl': '32px',
    '4xl': '40px',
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
export type MinimalsColorPalette = typeof minimalsColorPalette;
export type MinimalsShadows = typeof minimalsShadows;
export type MinimalsRadius = typeof minimalsRadius;
export type MinimalsSpacing = typeof minimalsSpacing;
export type MinimalsTypography = typeof minimalsTypography;
