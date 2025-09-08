/**
 * TextField 文本输入框组件配置
 * 包含常规文本框和 Date Picker 输入框的样式
 */

import type { Theme, Components } from "@mui/material/styles";

export function createTextFieldConfig(theme: Theme): Components<Theme> {
  const { palette } = theme;

  return {
    MuiTextField: {
      styleOverrides: {
        root: {
          "&.MuiPickersTextField-root": {
            "& .MuiOutlinedInput-root": {
              borderColor: "rgba(0,103,250,0.4)",
              background:
                "linear-gradient(322deg, rgba(0,33,130,0.18) 0%, rgba(0,20,71,0.09) 100%), linear-gradient(180deg, rgba(0,115,250,0.2) 0%, rgba(1,45,97,0.08) 54%, rgba(2,13,25,0.02) 100%, rgba(2,6,6,0.01) 100%), rgba(12,5,21,0.8)",
              "&:hover": {
                borderColor: "rgba(0,103,250,0.6)",
              },
              "&.Mui-focused": {
                borderColor: palette.primary.main,
              },
            },
          },
        },
      },
    },
  };
}