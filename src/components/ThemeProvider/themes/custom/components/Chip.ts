/**
 * Chip 芯片组件配置
 */

import type { Theme, Components } from "@mui/material/styles";

export function createChipConfig(theme: Theme): Components<Theme> {
  const { palette, spacing, transitions } = theme;

  return {
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: "2px",
          height: "28px",
          fontSize: "0.75rem",
          fontWeight: 500,
          transition: transitions.create([
            "background-color",
            "box-shadow",
            "border-color",
          ]),
        },
        filled: {
          background:
            "linear-gradient(135deg, rgba(0,115,250,0.2) 0%, rgba(1,45,97,0.1) 100%)",
          color: "rgba(255,255,255,0.8)",
          border: "1px solid rgba(0,103,250,0.3)",
          "&:hover": {
            background:
              "linear-gradient(135deg, rgba(0,115,250,0.3) 0%, rgba(1,45,97,0.2) 100%)",
            border: "1px solid rgba(0,103,250,0.5)",
          },
          "&:focus": {
            background:
              "linear-gradient(135deg, rgba(0,115,250,0.3) 0%, rgba(1,45,97,0.2) 100%)",
          },
        },
        outlined: {
          background: "transparent",
          color: "rgba(255,255,255,0.8)",
          border: "1px solid rgba(0,103,250,0.4)",
          "&:hover": {
            background: "rgba(0,103,250,0.1)",
            border: "1px solid rgba(0,103,250,0.6)",
          },
          "&:focus": {
            background: "rgba(0,103,250,0.1)",
          },
        },
        colorPrimary: {
          background: palette.primary.main,
          color: "#ffffff",
          "&:hover": {
            background: palette.primary.dark,
          },
        },
        colorSecondary: {
          background: palette.secondary.main,
          color: "#ffffff",
          "&:hover": {
            background: palette.secondary.dark,
          },
        },
        colorSuccess: {
          background: palette.success.main,
          color: "#ffffff",
          "&:hover": {
            background: palette.success.dark,
          },
        },
        colorError: {
          background: palette.error.main,
          color: "#ffffff",
          "&:hover": {
            background: palette.error.dark,
          },
        },
        colorWarning: {
          background: palette.warning.main,
          color: "#ffffff",
          "&:hover": {
            background: palette.warning.dark,
          },
        },
        colorInfo: {
          background: palette.info.main,
          color: "#ffffff",
          "&:hover": {
            background: palette.info.dark,
          },
        },
        deleteIcon: {
          color: "rgba(255,255,255,0.7)",
          fontSize: "16px",
          "&:hover": {
            color: "rgba(255,255,255,0.9)",
          },
        },
        avatar: {
          width: "20px",
          height: "20px",
          fontSize: "0.6rem",
        },
      },
    },
  };
}