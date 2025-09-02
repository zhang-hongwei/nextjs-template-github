/**
 * Material-UI 响应式断点配置 - 动态配置
 */

export function createBreakpointsConfig(config?: any) {
  return {
    values: config?.breakpoints || {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536
    }
  };
}
