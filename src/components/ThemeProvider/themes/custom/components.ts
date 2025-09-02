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
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: "12px",
          boxShadow: "0px 2px 8px rgba(0, 0, 0, 0.1)",
          padding: "16px 24px",
          transition: "box-shadow 0.3s ease-in-out",
          // backgroundColor: palette.background.paper,
          // background: "#fff",
          "&:hover": {
            boxShadow: "0px 4px 16px rgba(0, 0, 0, 0.15)",
          },
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          // backgroundColor: "transparent",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          height: "2rem",
          variants: [
            {
              props: { variant: "link" },
              style: {
                textTransform: "none",
                borderWidth: 0,
                padding: 0,
                minHeight: 0,
                minWidth: 0,
                color: palette.primary.main,
              },
            },
          ],
        },
        sizeSmall: {
          height: "1.25rem",
        },
      },
    },

    // 表格样式
    MuiTable: {
      styleOverrides: {
        root: {
          // backgroundColor: "rgb(0, 45, 111)",
        },
      },
    },

    MuiTableHead: {
      styleOverrides: {
        root: {
          backgroundColor: "rgb(47, 83, 150)",
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          backgroundColor: "rgb(0, 45, 111)", // 为奇数行添加背景色，防止固定列透明
          "&:nth-of-type(even)": {
            backgroundColor: "rgb(4, 55, 116) !important",
          },
          "&:hover": {
            backgroundColor: "rgb(0, 46, 111) !important",
          },
        },
      },
    },
    // MuiTableCell-root MuiTableCell-head MuiTableCell-stickyHeader
    MuiTableCell: {
      styleOverrides: {
        root: {
          paddingTop: ".0625rem",
          paddingBottom: ".0625rem",
          borderBottomWidth: "0px",
          height: "2.25rem",
        },
        head: {
          fontWeight: 600,
          borderLeft: "1px solid rgb(1, 36, 101)",
          background: "rgb(25, 65, 121)",
          "&:first-of-type": {
            borderLeft: "none",
          },
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          padding: 0,
          "&.Mui-disabled": {
            color: "red !important",
          },
        },
      },
    },

    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          height: "2rem",
          borderRadius: ".125rem",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(255,255,255,0.2)",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0, 118, 255, 1)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0, 118, 255, 1)",
          },
        },
        input: {
          // 输入框内部样式
          padding: "12px 14px",
        },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        root: {
          "& .MuiAutocomplete-popupIndicator": {
            color: "rgba(255,255,255,0.65)",
          },
        },
        paper: {
          backgroundColor: "rgba(26, 64, 153, 0.95)", // 匹配主题的深蓝色
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(77, 93, 255, 0.3)",
          // border: "1px solid #155084",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.4)",
        },
        listbox: {
          padding: 0,
          maxHeight: "200px",
          "& .MuiAutocomplete-option": {
            color: "#ffffff",
            padding: "10px 16px",
            fontSize: "14px",
            backgroundColor: "transparent",
            "&:last-child": {
              borderBottom: "none",
            },
            "&.Mui-focused": {
              backgroundColor: "rgba(77, 93, 255, 0.15)",
            },
            "&[aria-selected='true']": {
              backgroundColor: "rgba(77, 93, 255, 0.25)",
              "&.Mui-focused": {
                backgroundColor: "rgba(77, 93, 255, 0.35)",
              },
            },
            "&:hover": {
              backgroundColor: "rgba(77, 93, 255, 0.1)",
            },
          },
        },
        inputRoot: {
          color: "#ffffff",
        },
        input: {
          color: "#ffffff !important",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          // 通用样式覆盖
        },
      },
      variants: [
        {
          props: { variant: "panel" },
          style: {
            position: "relative",
            borderRadius: ".5rem",
            boxShadow:
              "0px 1px 2px 0px rgba(0,0,0,0.12), 0px 0px 1px 0px rgba(0,0,0,0.2)",
            background:
              "linear-gradient( 324deg, rgba(1,6,11,0.6) 0%, rgba(2,12,17,0.9) 100%)",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              height: "100%",
              width: "100%",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              padding: ".0625rem",
              borderRadius: ".5rem",
              background:
                "linear-gradient(135deg,#3B4BB9,#0F162C,#255398,#1F2E74,#1F2343)",
              maskImage:
                "linear-gradient(#000, #000), linear-gradient(#000, #000)",
              maskClip: "content-box, padding-box",
              WebkitMaskImage:
                "linear-gradient(#000, #000), linear-gradient(#000, #000)",
              WebkitMaskClip: "content-box, padding-box",
              maskComposite: "exclude",
              WebkitMaskComposite: "destination-out",
              pointerEvents: "none",
              zIndex: 1,
            },
          },
        },
      ],
    },
  };
}
