/**
 * PickersCalendarHeader 日历头部组件配置
 */

import type { Theme } from "@mui/material/styles";
import type { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";

export function createPickersCalendarHeaderConfig(theme: Theme): PickerComponents<Theme> {
  return {
    MuiPickersCalendarHeader: {
      styleOverrides: {
        root: {
          color: "rgba(255,255,255,0.8)",
          "& .MuiIconButton-root": {
            color: "rgba(255,255,255,0.8)",
            "&:hover": {
              backgroundColor: "rgba(0,103,250,0.1)",
            },
          },
        },
      },
    },
  };
}