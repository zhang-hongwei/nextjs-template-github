/**
 * Material-UI 组件样式覆盖 - 完全动态配置
 */

import type { Theme, Components } from "@mui/material/styles";
import { Paper } from "@mui/material";

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    link: true;
  }
}

declare module "@mui/material/Paper" {
  interface PaperPropsVariantOverrides {
    panel: true;
  }
}

// 动态组件配置：完全依赖主题参数
export function createComponentsConfig(theme: Theme): Components {
  const { palette, spacing, transitions, shadows } = theme;
  console.log("log===palette>>>", palette);

  return {
    // 全局滚动条样式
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
