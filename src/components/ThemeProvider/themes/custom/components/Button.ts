/**
 * Button 按钮组件配置
 */

import type { Theme, Components } from "@mui/material/styles";

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    link: true;
  }
}

export function createButtonConfig(theme: Theme): Components<Theme> {
  const { palette, spacing, transitions } = theme;

  return {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: "2px",
          textTransform: "none",
          fontWeight: 500,
          padding: spacing(1, 2),
          transition: transitions.create([
            "background-color",
            "box-shadow",
            "border-color",
          ]),
        },
        contained: {
          background:
            "linear-gradient(135deg, rgba(0,115,250,0.9) 0%, rgba(1,45,97,0.8) 100%)",
          color: "#ffffff",
          border: "1px solid rgba(0,103,250,0.4)",
          boxShadow: "0 2px 8px rgba(0,115,250,0.3)",
          "&:hover": {
            background:
              "linear-gradient(135deg, rgba(0,115,250,1) 0%, rgba(1,45,97,0.9) 100%)",
            border: "1px solid rgba(0,103,250,0.6)",
            boxShadow: "0 4px 12px rgba(0,115,250,0.4)",
          },
          "&:disabled": {
            background: "rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.3)",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        },
        outlined: {
          color: "rgba(255,255,255,0.8)",
          border: "1px solid rgba(0,103,250,0.4)",
          background: "transparent",
          "&:hover": {
            background: "rgba(0,103,250,0.1)",
            border: "1px solid rgba(0,103,250,0.6)",
          },
          "&:disabled": {
            color: "rgba(255,255,255,0.3)",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        },
        text: {
          color: "rgba(255,255,255,0.8)",
          "&:hover": {
            background: "rgba(0,103,250,0.1)",
          },
          "&:disabled": {
            color: "rgba(255,255,255,0.3)",
          },
        },
      },
      variants: [
        {
          props: { variant: "link" },
          style: {
            color: palette.primary.main,
            textDecoration: "underline",
            background: "transparent",
            border: "none",
            boxShadow: "none",
            padding: 0,
            minWidth: "auto",
            "&:hover": {
              background: "transparent",
              textDecoration: "underline",
              color: palette.primary.light,
            },
          },
        },
      ],
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.7)",
          "&:hover": {
            background: "rgba(0,103,250,0.1)",
            color: "rgba(255,255,255,0.9)",
          },
          "&:disabled": {
            color: "rgba(255,255,255,0.3)",
          },
        },
      },
    },
  };
}