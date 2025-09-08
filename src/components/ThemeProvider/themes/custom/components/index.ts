/**
 * 组件配置统一导出
 */

import type { Theme, Components } from "@mui/material/styles";
import type { PickerComponents } from "@mui/x-date-pickers/themeAugmentation";
import { createCssBaselineConfig } from "./CssBaseline";
import { createTextFieldConfig } from "./TextField";
import { createPaperConfig } from "./Paper";
import { createCardConfig } from "./Card";
import { createButtonConfig } from "./Button";
import { createChipConfig } from "./Chip";
import { createOutlinedInputConfig } from "./OutlinedInput";
import { createDatePickerComponents } from "./datePickers";

// 动态组件配置：完全依赖主题参数
export function createComponentsConfig(
  theme: Theme
): Components<Theme> & PickerComponents<Theme> {
  console.log("log===palette>>>", theme.palette);

  // 合并所有组件配置
  const cssBaselineConfig = createCssBaselineConfig();
  const textFieldConfig = createTextFieldConfig(theme);
  const paperConfig = createPaperConfig();
  const cardConfig = createCardConfig(theme);
  const buttonConfig = createButtonConfig(theme);
  const chipConfig = createChipConfig(theme);
  const outlinedInputConfig = createOutlinedInputConfig(theme);
  const datePickerComponents = createDatePickerComponents(theme);

  return {
    ...cssBaselineConfig,
    ...textFieldConfig,
    ...paperConfig,
    ...cardConfig,
    ...buttonConfig,
    ...chipConfig,
    ...outlinedInputConfig,
    ...datePickerComponents,
  };
}

// 重新导出各个组件配置函数
export { createCssBaselineConfig } from "./CssBaseline";
export { createTextFieldConfig } from "./TextField";
export { createPaperConfig } from "./Paper";
export { createCardConfig } from "./Card";
export { createButtonConfig } from "./Button";
export { createChipConfig } from "./Chip";
export { createOutlinedInputConfig } from "./OutlinedInput";
export { createDatePickerComponents } from "./datePickers";
