/**
 * Card 卡片组件配置
 */

import type { Theme, Components } from "@mui/material/styles";

export function createCardConfig(theme: Theme): Components<Theme> {
  const { palette, spacing } = theme;

  return {
    MuiCard: {
      styleOverrides: {
        root: {
          background:
            "linear-gradient(322deg, rgba(0,33,130,0.18) 0%, rgba(0,20,71,0.09) 100%), linear-gradient(180deg, rgba(0,115,250,0.2) 0%, rgba(1,45,97,0.08) 54%, rgba(2,13,25,0.02) 100%, rgba(2,6,6,0.01) 100%), rgba(12,5,21,0.8)",
          border: "1px solid rgba(0,103,250,0.4)",
          borderRadius: "2px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          "&:hover": {
            border: "1px solid rgba(0,103,250,0.6)",
            boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
          },
        },
      },
    },
    MuiCardHeader: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.9)",
          padding: spacing(2),
        },
        title: {
          color: "rgba(255,255,255,0.9)",
          fontSize: "1.1rem",
          fontWeight: 500,
        },
        subheader: {
          color: "rgba(255,255,255,0.7)",
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.8)",
          padding: spacing(2),
          "&:last-child": {
            paddingBottom: spacing(2),
          },
        },
      },
    },
    MuiCardActions: {
      styleOverrides: {
        root: {
          padding: spacing(1, 2),
          justifyContent: "flex-end",
        },
      },
    },
  };
}