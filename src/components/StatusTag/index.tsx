import React from "react";
import { Box } from "@mui/material";

export interface StatusTagProps {
  content: string;
  variant: "success" | "warning" | "danger" | "info" | "default";
  size?: "small" | "default";
  style?: React.CSSProperties;
  className?: string;
}

// 预定义的颜色映射
const variantColors = {
  success: "#5a83fe", // 蓝色 - 审核通过/已完成
  warning: "#ffb242", // 橙色 - 审核中/进行中
  danger: "#ff636d", // 红色 - 审核失败/失败
  info: "#4096ff", // 信息蓝
  default: "#999999", // 灰色 - 默认/未知
};

// 尺寸配置
const sizeConfig = {
  small: {
    width: "52px",
    height: "20px",
    fontSize: "12px",
    padding: "0 4px",
    borderRadius: "2px",
    lineHeight: "20px",
  },
  default: {
    minWidth: "60px",
    fontSize: "12px",
    padding: "4px 8px",
    borderRadius: "4px",
  },
};

const StatusTag: React.FC<StatusTagProps> = ({
  content,
  variant = "default",
  size = "default",
  style = {},
  className = "",
}) => {
  const sizeStyle = sizeConfig[size];

  const baseStyle: React.CSSProperties = {
    backgroundColor: variantColors[variant],
    color: "#fff",
    textAlign: "center",
    display: "inline-block",
    border: "none",
    cursor: "default",
    ...sizeStyle,
    ...style,
  };

  return (
    <Box className={className} sx={baseStyle}>
      {content}
    </Box>
  );
};

export default StatusTag;
