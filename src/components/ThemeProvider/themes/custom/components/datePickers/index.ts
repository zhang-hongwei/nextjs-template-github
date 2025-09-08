/**
 * Date Pickers 组件配置统一导出
 */

import type { Theme } from "@mui/material/styles";
import type { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import { createPickersCalendarHeaderConfig } from "./PickersCalendarHeader";
import { createPickersDayConfig } from "./PickersDay";
import { createClockConfig } from "./Clock";
import { createClockNumberConfig } from "./ClockNumber";

export function createDatePickerComponents(theme: Theme): PickerComponents<Theme> {
  // 合并所有日期选择器组件配置
  const calendarHeaderConfig = createPickersCalendarHeaderConfig(theme);
  const dayConfig = createPickersDayConfig(theme);
  const clockConfig = createClockConfig(theme);
  const clockNumberConfig = createClockNumberConfig(theme);

  return {
    ...calendarHeaderConfig,
    ...dayConfig,
    ...clockConfig,
    ...clockNumberConfig,
  };
}

// 重新导出各个组件配置函数
export { createPickersCalendarHeaderConfig } from "./PickersCalendarHeader";
export { createPickersDayConfig } from "./PickersDay";
export { createClockConfig } from "./Clock";
export { createClockNumberConfig } from "./ClockNumber";