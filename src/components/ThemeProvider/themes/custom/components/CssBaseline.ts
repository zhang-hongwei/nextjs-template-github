/**
 * CssBaseline 全局样式配置
 * 包含滚动条样式、HTML/Body 样式等全局重置样式
 */

import type { Theme, Components } from "@mui/material/styles";

export function createCssBaselineConfig(): Components<Theme> {
  return {
    MuiCssBaseline: {
      styleOverrides: {
        "*": {
          "&::-webkit-scrollbar": {
            width: "6px",
            height: "6px",
          },
          "&::-webkit-scrollbar-track": {
            backgroundColor: "transparent", // 隐藏轨道
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(77, 93, 255, 0.4)",
            borderRadius: "3px",
            "&:hover": {
              backgroundColor: "rgba(77, 93, 255, 0.6)",
            },
          },
          "&::-webkit-scrollbar-corner": {
            backgroundColor: "transparent",
          },
        },
        // Firefox 滚动条样式
        html: {
          scrollbarWidth: "thin",
          scrollbarColor: "rgba(77, 93, 255, 0.4) transparent", // 轨道设为透明
          height: "100%",
        },
        body: {
          height: "100%",
          backgroundColor: "rgb(0, 0, 0)",
        },
        a: {
          textDecoration: "none" /* 移除下划线 */,
        },
      },
    },
  };
}