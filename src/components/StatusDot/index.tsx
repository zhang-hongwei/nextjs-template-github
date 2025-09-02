"use client";
import React from "react";
import { Box, Typography, useTheme, SxProps, Theme } from "@mui/material";

type StatusDotProps = {
  label: string;
  color?: string; // fallback hex or css color
  colorToken?: string; // e.g. 'success.main' or 'error.main' or 'grey.400'
  size?: number; // px
  sizeToken?: "xs" | "sm" | "md"; // maps to theme spacing
  sx?: SxProps<Theme>;
};

const sizeTokenMap: Record<string, number> = {
  xs: 6,
  sm: 8,
  md: 10,
};

const StatusDot: React.FC<StatusDotProps> = ({
  label,
  color,
  colorToken,
  size,
  sizeToken = "sm",
  sx,
}) => {
  const theme = useTheme();

  // determine color from token or fallback
  let dotColor: string | undefined = color;
  if (colorToken) {
    const [key, shade] = colorToken.split(".");
    const paletteAny: any = (theme.palette as any)[key];
    if (paletteAny) {
      if (shade && !isNaN(Number(shade))) {
        dotColor = paletteAny[Number(shade)];
      } else if (shade) {
        dotColor = paletteAny[shade] || paletteAny.main || dotColor;
      } else {
        dotColor = paletteAny.main || dotColor;
      }
    }
  }
  if (!dotColor) dotColor = theme.palette.success.main;

  // determine size
  const dotSize = size ?? sizeTokenMap[sizeToken] ?? parseInt(theme.spacing(1));

  return (
    <Typography
      sx={{
        fontSize: ".75rem",
        color: "rgba(255,255,255,0.6)",
        "&:before": {
          content: '""',
          display: "inline-block",
          width: `${dotSize}px`,
          height: `${dotSize}px`,
          bgcolor: dotColor,
          borderRadius: "2px",
          mr: 1,
        },
      }}
    >
      {label}
    </Typography>
  );
};

export default StatusDot;
