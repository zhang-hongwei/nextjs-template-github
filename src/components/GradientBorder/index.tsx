import React from "react";
import { Box } from "@mui/material";

interface GradientBorderProps {
  children?: React.ReactNode;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: React.CSSProperties;
  borderRadius?: number; // 新增圆角半径控制
}

const GradientBorder: React.FC<GradientBorderProps> = ({
  children,
  width = "100%",
  height = "auto",
  className,
  style,
  borderRadius = 8, // 默认圆角值
}) => {
  const gradientId = React.useId();

  const gradientColors = [
    "rgba(255, 0, 0, 0.50)",
    "rgba(220, 20, 60, 1)",
    "rgba(255, 69, 0, 0.55)",
    "rgba(178, 34, 34, 0.97)",
    "rgba(139, 0, 0, 0.88)",
    "rgba(205, 92, 92, 1)",
    "rgba(255, 99, 71, 0.93)",
    "rgba(255, 160, 122, 0.94)",
    "rgba(128, 0, 0, 0.96)",
    "rgba(165, 42, 42, 1)",
  ];

  return (
    <Box
      className={className}
      sx={{
        position: "relative",
        width,
        height,
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          pointerEvents: "none",
          zIndex: 0,
        }}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            {gradientColors.map((color, index) => (
              <stop
                key={index}
                offset={`${(index / (gradientColors.length - 1)) * 100}%`}
                stopColor={color}
              />
            ))}
          </linearGradient>
        </defs>

        <rect
          x="5"
          y="5"
          width="990"
          height="990"
          rx={borderRadius * 5}
          ry={borderRadius * 5}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="10"
        />
      </svg>

      <Box
        sx={{
          position: "relative",
          zIndex: 1, // 确保内容在边框之上
          width: "100%",
          height: "100%",
          padding: "2px", // 给边框留出空间
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default GradientBorder;
