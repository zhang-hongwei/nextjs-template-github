/**
 * 颜色系统 - 基于 UKO 设计的颜色值定义
 */

import { alpha } from "@mui/material/styles";

// 🎨 Alpha 透明度增强器
export const withAlphas = (color: any) => {
  return {
    ...color,
    alpha4: alpha(color.main, 0.04),
    alpha8: alpha(color.main, 0.08),
    alpha12: alpha(color.main, 0.12),
    alpha30: alpha(color.main, 0.3),
    alpha50: alpha(color.main, 0.5),
    alpha70: alpha(color.main, 0.7),
  };
};

// 🎨 中性色系（标准化 50-900）
export const neutral = {
  50: "#FFF", // --grayscale-gs-white
  100: "#FDFDFD", // --grayscale-gs-quarterly-2
  200: "#FAFAFA", // --grayscale-gs-background
  300: "#F3F4F7", // --grayscale-gs-background-darker
  400: "#DFDFE4", // --grayscale-gs-quarterly-1
  500: "#D0D0D7", // --grayscale-gs-tetriary-2
  600: "#B0B0BC", // --grayscale-gs-tetriary-1
  700: "#A1A1AF", // --grayscale-gs-secondary-2
  800: "#68687B", // --grayscale-gs-secondary-1
  900: "#43434E", // --primary-2
  950: "#232329", // --grayscale-gs-primary
};

// 🎨 主色系（基于 UKO 主色）
export const primary = withAlphas({
  lightest: "#DBDFFF", // --primary-light
  light: "#CBD0FF", // --primary-light-hover
  main: "#0076FF", // --primary
  dark: "#424ED2", // --primary-hover
  darkest: "#3742A9", // --primary-pressed
  contrastText: "#FFFFFF",
});

// 🎨 成功色系（基于 UKO 绿色）
export const success = withAlphas({
  lightest: "#CEEFD7", // --green-light
  light: "#3FC79A",
  main: "#0CAD39", // --green
  dark: "#0B815A",
  darkest: "#134E48",
  contrastText: "#FFFFFF",
});

// 🎨 信息色系（基于 UKO 强调色）
export const info = withAlphas({
  lightest: "#ECFDFF",
  light: "#CFF9FE",
  main: "#2263a4", // --accent-color
  dark: "#0E7090",
  darkest: "#164C63",
  contrastText: "#FFFFFF",
});

// 🎨 警告色系（基于 UKO 强调色1）
export const warning = withAlphas({
  lightest: "#FFFAEB",
  light: "#FEF0C7",
  main: "#f1f0ab", // --accent-color-1 (调整为更合适的警告色)
  dark: "#B54708",
  darkest: "#7A2E0E",
  contrastText: "#202124", // --main-color-light
});

// 🎨 错误色系（基于 UKO 红色）
export const error = withAlphas({
  lightest: "#FECDCD", // --red-light
  light: "#FD5D5D", // --red-pressed
  main: "#FC0404", // --red
  dark: "#E40505", // --red-hover2
  darkest: "#CD0707", // --red-pressed2
  contrastText: "#FFFFFF",
});

// 🎨 UKO 背景和文本颜色
export const ukoColors = {
  // 主要背景和文字颜色
  mainBgColorDark: "#202124",
  mainColorDark: "#e8eaed",
  mainBgColorLight: "#f5f5f5",
  mainColorLight: "#202124",
};
