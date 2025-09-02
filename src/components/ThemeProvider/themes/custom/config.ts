/**
 * 主题通用配置项 - 动态配置
 */

export function createThemeConfig(config?: any) {
  return {
    name: config?.name || "Custom Theme",
    version: config?.version || "1.0.0",
    description: config?.description || "Modern clean theme",
    
    defaultMode: 'dark', // 设置默认模式为暗色

    cssVariables: {
      colorSchemeSelector: "data-mui-color-scheme",
      // 注入 UKO 设计系统的 CSS 变量
      cssVarPrefix: config?.cssVarPrefix || 'mui',
    },
  };
}
