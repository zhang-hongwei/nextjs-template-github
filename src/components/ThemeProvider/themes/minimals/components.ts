/**
 * Minimals Dashboard 组件样式配置（简化版）
 * 定义各个 MUI 组件的样式覆盖，使用主题令牌而不是硬编码颜色
 */

import type { Components, Theme } from "@mui/material/styles";
import { minimalsShadows, minimalsRadius, minimalsSpacing, minimalsTypography } from "./theme";

export function createMinimalsComponents(): Components<Theme> {
  return {
    // 按钮组件
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: minimalsTypography.fontFamily.primary,
          fontWeight: minimalsTypography.fontWeight.semibold,
          textTransform: 'none',
          borderRadius: minimalsRadius.md,
          padding: `${minimalsSpacing.sm} ${minimalsSpacing.lg}`,
          fontSize: minimalsTypography.fontSize.sm,
          lineHeight: minimalsTypography.lineHeight.normal,
          minHeight: '36px',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: minimalsShadows.md,
          },
        },
        contained: {
          boxShadow: minimalsShadows.xs,
          '&:hover': {
            boxShadow: minimalsShadows.lg,
          },
        },
        outlined: {
          borderWidth: '1.5px',
          '&:hover': {
            borderWidth: '1.5px',
          },
        },
        sizeSmall: {
          padding: `${minimalsSpacing.xs} ${minimalsSpacing.md}`,
          fontSize: minimalsTypography.fontSize.xs,
          minHeight: '28px',
        },
        sizeLarge: {
          padding: `${minimalsSpacing.md} ${minimalsSpacing.xl}`,
          fontSize: minimalsTypography.fontSize.base,
          minHeight: '44px',
        },
      },
    },

    // 卡片组件
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: minimalsRadius.lg,
          boxShadow: minimalsShadows.card,
          border: 'none',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: minimalsShadows.xl,
            transform: 'translateY(-4px)',
          },
        },
      },
    },

    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: minimalsSpacing['3xl'],
          '&:last-child': {
            paddingBottom: minimalsSpacing['3xl'],
          },
        },
      },
    },

    MuiCardHeader: {
      styleOverrides: {
        root: {
          padding: `${minimalsSpacing['3xl']} ${minimalsSpacing['3xl']} ${minimalsSpacing.lg}`,
        },
        title: {
          fontFamily: minimalsTypography.fontFamily.primary,
          fontSize: minimalsTypography.fontSize.xl,
          fontWeight: minimalsTypography.fontWeight.semibold,
        },
        subheader: {
          fontSize: minimalsTypography.fontSize.sm,
          marginTop: minimalsSpacing.xs,
        },
      },
    },

    // 纸张组件
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: minimalsRadius.lg,
        },
        elevation1: {
          boxShadow: minimalsShadows.xs,
        },
        elevation2: {
          boxShadow: minimalsShadows.sm,
        },
        elevation3: {
          boxShadow: minimalsShadows.md,
        },
        elevation4: {
          boxShadow: minimalsShadows.lg,
        },
      },
    },

    // 输入框组件
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: minimalsRadius.md,
            fontSize: minimalsTypography.fontSize.sm,
            '& fieldset': {
              borderWidth: '1.5px',
            },
            '&.Mui-focused fieldset': {
              borderWidth: '2px',
            },
          },
          '& .MuiInputLabel-root': {
            fontSize: minimalsTypography.fontSize.sm,
            fontWeight: minimalsTypography.fontWeight.medium,
          },
        },
      },
    },

    // 表格组件
    MuiTable: {
      styleOverrides: {
        root: {
          borderCollapse: 'separate',
          borderSpacing: 0,
        },
      },
    },

    MuiTableContainer: {
      styleOverrides: {
        root: {
          borderRadius: minimalsRadius.lg,
          overflow: 'hidden',
          boxShadow: minimalsShadows.card,
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          fontFamily: minimalsTypography.fontFamily.primary,
          fontSize: minimalsTypography.fontSize.sm,
          padding: `${minimalsSpacing.lg} ${minimalsSpacing.lg}`,
        },
        head: {
          fontWeight: minimalsTypography.fontWeight.semibold,
          fontSize: minimalsTypography.fontSize.xs,
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
        },
      },
    },

    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:last-child td': {
            borderBottom: 'none',
          },
        },
      },
    },

    // 芯片组件
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: minimalsTypography.fontFamily.primary,
          fontSize: minimalsTypography.fontSize.xs,
          fontWeight: minimalsTypography.fontWeight.semibold,
          borderRadius: minimalsRadius.md,
          height: '28px',
        },
        outlined: {
          borderWidth: '1.5px',
        },
      },
    },

    // 菜单组件
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: minimalsRadius.lg,
          boxShadow: minimalsShadows.dropdown,
          border: 'none',
          marginTop: minimalsSpacing.sm,
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: minimalsTypography.fontFamily.primary,
          fontSize: minimalsTypography.fontSize.sm,
          padding: `${minimalsSpacing.md} ${minimalsSpacing.lg}`,
          borderRadius: minimalsRadius.sm,
          margin: `0 ${minimalsSpacing.xs}`,
        },
      },
    },

    // 对话框组件
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: minimalsRadius.xl,
          boxShadow: minimalsShadows.modal,
        },
      },
    },

    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: minimalsTypography.fontFamily.primary,
          fontSize: minimalsTypography.fontSize['2xl'],
          fontWeight: minimalsTypography.fontWeight.semibold,
          padding: `${minimalsSpacing['4xl']} ${minimalsSpacing['4xl']} ${minimalsSpacing.lg}`,
        },
      },
    },

    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: `0 ${minimalsSpacing['4xl']}`,
        },
      },
    },

    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: `${minimalsSpacing.lg} ${minimalsSpacing['4xl']} ${minimalsSpacing['4xl']}`,
          gap: minimalsSpacing.md,
        },
      },
    },

    // 工具栏组件
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '72px !important',
          padding: `0 ${minimalsSpacing['3xl']} !important`,
        },
      },
    },

    // 抽屉组件
    MuiDrawer: {
      styleOverrides: {
        paper: {
          boxShadow: minimalsShadows.lg,
        },
      },
    },

    // 线性进度条
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: minimalsRadius.full,
          height: '6px',
        },
      },
    },

    // 头像组件
    MuiAvatar: {
      styleOverrides: {
        root: {
          fontWeight: minimalsTypography.fontWeight.semibold,
        },
      },
    },
  };
}
