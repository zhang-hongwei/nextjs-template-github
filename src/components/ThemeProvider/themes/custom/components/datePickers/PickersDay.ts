/**
 * PickersDay 日期按钮组件配置
 */

import type { Theme } from "@mui/material/styles";
import type { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";

export function createPickersDayConfig(theme: Theme): PickerComponents<Theme> {
  const { palette } = theme;

  return {
    MuiPickersDay: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.8)",
          "&:hover": {
            backgroundColor: "rgba(0,103,250,0.2)",
          },
          "&.Mui-selected": {
            backgroundColor: palette.primary.main,
            color: "#ffffff",
            "&:hover": {
              backgroundColor: palette.primary.dark,
            },
          },
          "&.MuiPickersDay-today": {
            border: `1px solid ${palette.primary.main}`,
            "&:not(.Mui-selected)": {
              borderColor: "rgba(0,103,250,0.6)",
            },
          },
        },
      },
    },
  };
}