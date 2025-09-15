import React from 'react';
import { Box } from '@mui/material';

interface CountProps {
  /** 当前字符数 */
  current: number;
  /** 最大字符数限制 */
  max: number;
  /** 自定义位置样式 */
  position?: {
    right?: string | number;
    bottom?: string | number;
    left?: string | number;
    top?: string | number;
  };
  /** 字体大小 */
  fontSize?: string | number;
  /** 正常状态颜色 */
  normalColor?: string;
  /** 超出限制时的颜色 */
  errorColor?: string;
  /** 警告阈值（百分比），超过此阈值显示警告颜色 */
  warningThreshold?: number;
  /** 警告颜色 */
  warningColor?: string;
  /** 额外的样式 */
  sx?: any;
}

const Count: React.FC<CountProps> = ({
  current,
  max,
  position = { right: "12px", bottom: "8px" },
  fontSize = "12px",
  normalColor = "rgba(255, 255, 255, 0.5)",
  errorColor = "#f44336",
  warningThreshold = 0.8, // 80%时显示警告
  warningColor = "#ff9800",
  sx,
}) => {
  // 计算显示颜色
  const getColor = () => {
    if (current > max) {
      return errorColor;
    }
    if (current / max >= warningThreshold) {
      return warningColor;
    }
    return normalColor;
  };

  return (
    <Box
      position="absolute"
      sx={{
        fontSize,
        color: getColor(),
        ...position,
        ...sx,
      }}
    >
      {current}/{max}
    </Box>
  );
};

export default Count;
