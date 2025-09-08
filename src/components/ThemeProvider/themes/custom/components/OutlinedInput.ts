/**
 * OutlinedInput 输入框组件配置
 */

import type { Theme, Components } from "@mui/material/styles";

export function createOutlinedInputConfig(theme: Theme): Components<Theme> {
  const { palette, spacing, transitions } = theme;

  return {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "2px",
          background:
            "linear-gradient(322deg, rgba(0,33,130,0.18) 0%, rgba(0,20,71,0.09) 100%), linear-gradient(180deg, rgba(0,115,250,0.2) 0%, rgba(1,45,97,0.08) 54%, rgba(2,13,25,0.02) 100%, rgba(2,6,6,0.01) 100%), rgba(12,5,21,0.8)",
          color: "rgba(255,255,255,0.8)",
          fontSize: "0.875rem",
          transition: transitions.create([
            "border-color",
            "background-color",
            "box-shadow",
          ]),
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0,103,250,0.4)",
            borderWidth: "1px",
          },
          "&:hover": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(0,103,250,0.6)",
            },
          },
          "&.Mui-focused": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: palette.primary.main,
              borderWidth: "2px",
            },
          },
          "&.Mui-error": {
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: palette.error.main,
            },
          },
          "&.Mui-disabled": {
            background: "rgba(255,255,255,0.05)",
            color: "rgba(255,255,255,0.4)",
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(255,255,255,0.2)",
            },
          },
        },
        input: {
          padding: spacing(1.5, 1.75),
          "&::placeholder": {
            color: "rgba(255,255,255,0.5)",
            opacity: 1,
          },
          "&:-webkit-autofill": {
            WebkitBoxShadow: "0 0 0 1000px rgba(12,5,21,0.8) inset",
            WebkitTextFillColor: "rgba(255,255,255,0.8)",
            borderRadius: "2px",
          },
        },
        inputSizeSmall: {
          padding: spacing(1, 1.5),
          fontSize: "0.8125rem",
        },
        inputMultiline: {
          padding: 0,
        },
        adornedStart: {
          paddingLeft: spacing(1),
        },
        adornedEnd: {
          paddingRight: spacing(1),
        },
      },
    },
    MuiInputAdornment: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.6)",
        },
        positionStart: {
          marginRight: spacing(1),
        },
        positionEnd: {
          marginLeft: spacing(1),
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.7)",
          fontSize: "0.875rem",
          fontWeight: 500,
          "&.Mui-focused": {
            color: palette.primary.main,
          },
          "&.Mui-error": {
            color: palette.error.main,
          },
          "&.Mui-disabled": {
            color: "rgba(255,255,255,0.4)",
          },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.6)",
          fontSize: "0.75rem",
          marginTop: spacing(0.5),
          "&.Mui-error": {
            color: palette.error.main,
          },
          "&.Mui-disabled": {
            color: "rgba(255,255,255,0.4)",
          },
        },
      },
    },
  };
}