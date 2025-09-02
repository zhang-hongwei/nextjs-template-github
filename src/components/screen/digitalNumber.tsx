import React, { memo } from "react";
import { Box, Typography } from "@mui/material";
import { BASE_PATH } from "@/const";

type DigitalNumberProps = {
  /** 显示的数字 */
  value: string | number;
  /** 组件宽度 */
  width?: string | number;
  /** 组件高度 */
  height?: string | number;
  /** 边框样式类型 */
  borderType?: "solid" | "dashed";
  /** 边框颜色 */
  borderColor?: string;
  /** 背景颜色 */
  backgroundColor?: string;
  /** 文字颜色 */
  textColor?: string;
  /** 字体大小 */
  fontSize?: string | number;
  /** 是否使用背景图片 */
  useBackgroundImage?: boolean;
};

const DigitalNumber: React.FC<DigitalNumberProps> = memo((props) => {
  const {
    value,
    width = "64px",
    height = "80px",
    borderType = "solid",
    borderColor = "#0A72C7",
    backgroundColor = "rgba(10, 114, 199, 0.1)",
    textColor = "#58E3FF",
    fontSize = "32px",
    useBackgroundImage = true,
  } = props;

  return (
    <Box
      sx={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        border: `1px ${borderType} ${borderColor}`,
        backgroundColor: useBackgroundImage ? "transparent" : backgroundColor,
        backgroundImage: useBackgroundImage
          ? `url(${BASE_PATH}/bg@2x.png)`
          : "none",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        borderRadius: "4px",
      }}
    >
      <Typography
        sx={{
          fontSize,
          fontWeight: "bold",
          color: textColor,
          textAlign: "center",
          fontFamily: "monospace",
          lineHeight: 1,
        }}
      >
        {value}
      </Typography>
    </Box>
  );
});

DigitalNumber.displayName = "DigitalNumber";

export default DigitalNumber;
