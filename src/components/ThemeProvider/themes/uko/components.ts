/**
 * Uko Dashboard 组件样式配置（简化版）
 * 定义各个 MUI 组件的样式覆盖，使用主题令牌而不是硬编码颜色
 */

import type { Components, Theme } from "@mui/material/styles";
import { ukoShadows, ukoRadius, ukoSpacing, ukoTypography } from "./theme";

export function createUkoComponents(isDark: boolean = false): Components<Theme> {
  return {
    // 按钮组件
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: ukoTypography.fontFamily.primary,
          fontWeight: ukoTypography.fontWeight.medium,
          textTransform: 'none',
          borderRadius: ukoRadius.md,
          padding: `${ukoSpacing.sm} ${ukoSpacing.lg}`,
          fontSize: ukoTypography.fontSize.sm,
          lineHeight: ukoTypography.lineHeight.normal,
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: ukoShadows.md,
          },
        },
        contained: {
          boxShadow: ukoShadows.sm,
          '&:hover': {
            boxShadow: ukoShadows.lg,
          },
        },
        sizeSmall: {
          padding: `${ukoSpacing.xs} ${ukoSpacing.md}`,
          fontSize: ukoTypography.fontSize.xs,
        },
        sizeLarge: {
          padding: `${ukoSpacing.md} ${ukoSpacing.xl}`,
          fontSize: ukoTypography.fontSize.base,
        },
      },
    },

    // 卡片组件
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: ukoRadius.lg,
          boxShadow: ukoShadows.card,
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: ukoShadows.lg,
            transform: 'translateY(-2px)',
          },
        },
      },
    },

    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: ukoSpacing['2xl'],
          '&:last-child': {
            paddingBottom: ukoSpacing['2xl'],
          },
        },
      },
    },

    MuiCardHeader: {
      styleOverrides: {
        root: {
          padding: `${ukoSpacing['2xl']} ${ukoSpacing['2xl']} ${ukoSpacing.lg}`,
        },
        title: {
          fontFamily: ukoTypography.fontFamily.primary,
          fontSize: ukoTypography.fontSize.lg,
          fontWeight: ukoTypography.fontWeight.semibold,
        },
        subheader: {
          fontSize: ukoTypography.fontSize.sm,
          marginTop: ukoSpacing.xs,
        },
      },
    },

    // 纸张组件
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: ukoRadius.lg,
        },
        elevation1: {
          boxShadow: ukoShadows.sm,
        },
        elevation2: {
          boxShadow: ukoShadows.md,
        },
        elevation3: {
          boxShadow: ukoShadows.lg,
        },
      },
    },

    // 输入框组件
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: ukoRadius.md,
            fontSize: ukoTypography.fontSize.sm,
            '&.Mui-focused fieldset': {
              borderWidth: '2px',
            },
          },
          '& .MuiInputLabel-root': {
            fontSize: ukoTypography.fontSize.sm,
            fontWeight: ukoTypography.fontWeight.medium,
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
          borderRadius: ukoRadius.lg,
          overflow: 'hidden',
          boxShadow: ukoShadows.card,
        },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: {
          fontFamily: ukoTypography.fontFamily.primary,
          fontSize: ukoTypography.fontSize.sm,
          padding: `${ukoSpacing.lg} ${ukoSpacing.lg}`,
        },
        head: {
          fontWeight: ukoTypography.fontWeight.semibold,
          fontSize: ukoTypography.fontSize.xs,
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
          fontFamily: ukoTypography.fontFamily.primary,
          fontSize: ukoTypography.fontSize.xs,
          fontWeight: ukoTypography.fontWeight.semibold,
          borderRadius: ukoRadius.md,
          height: '28px',
        },
      },
    },

    // 菜单组件
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: ukoRadius.lg,
          boxShadow: ukoShadows.dropdown,
          border: 'none',
          marginTop: ukoSpacing.sm,
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: ukoTypography.fontFamily.primary,
          fontSize: ukoTypography.fontSize.sm,
          padding: `${ukoSpacing.md} ${ukoSpacing.lg}`,
          borderRadius: ukoRadius.sm,
          margin: `0 ${ukoSpacing.xs}`,
        },
      },
    },

    // 对话框组件
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: ukoRadius.xl,
          boxShadow: ukoShadows.modal,
        },
      },
    },

    MuiDialogTitle: {
      styleOverrides: {
        root: {
          fontFamily: ukoTypography.fontFamily.primary,
          fontSize: ukoTypography.fontSize['2xl'],
          fontWeight: ukoTypography.fontWeight.semibold,
          padding: `${ukoSpacing['3xl']} ${ukoSpacing['3xl']} ${ukoSpacing.lg}`,
        },
      },
    },

    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: `0 ${ukoSpacing['3xl']}`,
        },
      },
    },

    MuiDialogActions: {
      styleOverrides: {
        root: {
          padding: `${ukoSpacing.lg} ${ukoSpacing['3xl']} ${ukoSpacing['3xl']}`,
          gap: ukoSpacing.md,
        },
      },
    },

    // 工具栏组件
    MuiToolbar: {
      styleOverrides: {
        root: {
          minHeight: '64px !important',
          padding: `0 ${ukoSpacing['2xl']} !important`,
        },
      },
    },

    // 抽屉组件
    MuiDrawer: {
      styleOverrides: {
        paper: {
          boxShadow: ukoShadows.lg,
        },
      },
    },

    // 线性进度条
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: ukoRadius.full,
          height: '6px',
        },
      },
    },

    // 头像组件
    MuiAvatar: {
      styleOverrides: {
        root: {
          fontWeight: ukoTypography.fontWeight.semibold,
        },
      },
    },
  };
}
