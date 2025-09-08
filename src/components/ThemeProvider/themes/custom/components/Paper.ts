/**
 * Paper 纸张容器组件配置
 * 包含常规 Paper 和 Date Picker 弹窗的样式
 */

import type { Theme, Components } from "@mui/material/styles";

declare module "@mui/material/Paper" {
  interface PaperPropsVariantOverrides {
    panel: true;
  }
}

export function createPaperConfig(): Components<Theme> {
  return {
    MuiPaper: {
      styleOverrides: {
        root: {
          "&.MuiPickersPopper-paper": {
            backgroundColor: "rgb(4, 20, 30)",
            border: "1px solid rgba(0,103,250,0.4)",
            borderRadius: "2px",
          },
        },
      },
      variants: [
        {
          props: { variant: "panel" },
          style: {
            background:
              "linear-gradient(322deg, rgba(0,33,130,0.18) 0%, rgba(0,20,71,0.09) 100%), linear-gradient(180deg, rgba(0,115,250,0.2) 0%, rgba(1,45,97,0.08) 54%, rgba(2,13,25,0.02) 100%, rgba(2,6,6,0.01) 100%), rgba(12,5,21,0.8)",
            borderRadius: "2px",
            border: "1px solid rgba(0,103,250,0.4)",
          },
        },
      ],
    },
  };
}