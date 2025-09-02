import { Box, Typography } from "@mui/material";
import Img from "@/components/Img";
import React, { memo, useMemo } from "react";

const pseudoBase = {
  content: '""',
  position: "absolute",
  left: 0,
  height: ".0625rem",
  background: "rgba(0,103,255,0.6)",
} as const;

const contentDecorators = {
  "&::before": {
    ...pseudoBase,
    top: 0,
    width: "100%",
  },
  "&::after": {
    ...pseudoBase,
    bottom: 0,
    width: "45%",
  },
};

type SectionTitleProps = {
  children: React.ReactNode;
  /** 可以传入类似 "9.375rem" 或数字（将被视为像素） */
  width?: string | number;
  /** 图标地址，默认 /titleIcon.png */
  iconSrc?: string;
  /** 图标的 alt 文本 */
  iconAlt?: string;
  /** 图标尺寸，支持字符串如 "0.8rem" 或数字（视为 px） */
  iconSize?: string | number;
  /** 右侧扩展内容 */
  extension?: React.ReactNode;
};

const SectionTitle: React.FC<SectionTitleProps> = ({
  children,
  width = "9.375rem",
  iconSrc = "/titleIcon.png",
  iconAlt = "",
  iconSize = ".8125rem",
  extension,
}) => {
  const resolvedWidth = useMemo(
    () => (typeof width === "number" ? `${width}px` : width),
    [width]
  );

  const leftSectionSx = useMemo(
    () => ({
      display: "grid",
      gridTemplateRows: "auto 1fr",
      gridTemplateColumns: "auto 1fr",
      columnGap: ".1875rem",
      rowGap: ".25rem",
      width: resolvedWidth,
      gridTemplateAreas: `
          "icon title"
          "content content"
        `,
    }),
    [resolvedWidth]
  );

  const iconStyle = useMemo(() => {
    const size = typeof iconSize === "number" ? `${iconSize}px` : iconSize;
    return {
      gridArea: "icon",
      width: size,
      height: size,
      alignSelf: "center",
    } as React.CSSProperties;
  }, [iconSize]);

  const iconDimensions = useMemo(() => {
    const numericSize =
      typeof iconSize === "number" ? iconSize : parseFloat(iconSize);
    return isNaN(numericSize) ? 13 : numericSize;
  }, [iconSize]);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "1rem", // 两个区域之间的间距
        width: "100%",
        justifyContent: "space-between",
      }}
    >
      {/* 左侧主要区域 */}
      <Box sx={leftSectionSx}>
        {/* 左上角小方块 */}
        <Img
          src={iconSrc}
          width={iconDimensions}
          height={iconDimensions}
          alt={iconAlt}
          style={iconStyle}
        />

        {/* 右上角标题区域 */}
        <Typography
          variant="h6"
          sx={{
            gridArea: "title",
            alignSelf: "center", // 垂直居中
          }}
        >
          {children}
        </Typography>

        {/* 下方大矩形区域 */}
        <Box
          sx={{
            gridArea: "content",
            background: "rgba(0,129,255,0.1)",
            height: ".25rem",
            position: "relative",
            ...contentDecorators,
          }}
        />
      </Box>

      {/* 右侧扩展区域 */}
      {extension && extension}
    </Box>
  );
};

SectionTitle.displayName = "SectionTitle";

export default memo(SectionTitle);
