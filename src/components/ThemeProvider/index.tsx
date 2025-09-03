"use client";
import * as React from "react";
// 🔥 导入 CSS 变量类型支持
import type {} from "@mui/material/themeCssVarsAugmentation";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { zhCN } from "@mui/material/locale";
import createCustomTheme from "./themes/custom";

// 🎨 动态主题注册器，支持不同主题配置
const ThemeRegistry = ({
  children,
  themeConfig,
}: {
  children: React.ReactNode;
  themeName?: string; // 可选的主题名称
  themeConfig?: any; // 可选的主题配置参数
}) => {
  // 🎨 创建自定义主题
  const customTheme = React.useMemo(() => {
    // 🎯 使用动态主题工厂创建主题
    const theme = createCustomTheme(themeConfig);

    return theme;
  }, [themeConfig]);

  return (
    <ThemeProvider
      theme={customTheme}
      defaultMode="light" // 🎯 与 InitColorSchemeScript 保持一致
      disableTransitionOnChange={false} // 🎨 允许过渡动画，提供更好的用户体验
    >
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default ThemeRegistry;

// 导出主题相关内容
export { default as createCustomTheme } from "./themes/custom";
