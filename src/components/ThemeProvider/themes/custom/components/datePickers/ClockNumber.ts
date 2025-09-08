/**
 * ClockNumber 时钟数字组件配置
 */

import type { Theme } from "@mui/material/styles";
import type { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";

export function createClockNumberConfig(theme: Theme): PickerComponents<Theme> {
  const { palette } = theme;

  return {
    MuiClockNumber: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.8)",
          "&.Mui-selected": {
            backgroundColor: palette.primary.main,
            color: "#ffffff",
          },
        },
      },
    },
  };
}