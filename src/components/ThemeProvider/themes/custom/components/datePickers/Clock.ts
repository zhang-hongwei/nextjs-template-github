/**
 * Clock 时钟组件配置
 */

import type { Theme } from "@mui/material/styles";
import type { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";

export function createClockConfig(theme: Theme): PickerComponents<Theme> {
  const { palette } = theme;

  return {
    MuiClock: {
      styleOverrides: {
        root: {
          backgroundColor: "rgb(4, 20, 30)",
          "& .MuiClock-pin": {
            backgroundColor: palette.primary.main,
          },
          "& .MuiClockPointer-root": {
            backgroundColor: palette.primary.main,
          },
          "& .MuiClockPointer-thumb": {
            borderColor: palette.primary.main,
            backgroundColor: "#ffffff",
          },
        },
      },
    },
  };
}