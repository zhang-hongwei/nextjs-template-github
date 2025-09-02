import React, { useEffect } from "react";
import { Box, SxProps, Theme, Stack } from "@mui/material";
import { Magnetic } from "@/components/cursor";
import { BASE_PATH } from "@/const";
interface ButtonProps {
  children?: React.ReactNode;
  /** 是否启用背景特效（会在上层覆盖一张 effect 图） */
  effect?: string;
  width?: string | number;
  height?: string | number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  sx?: SxProps<Theme>;
  selected?: string;
  labelData?: Array<{ name: string; key: string; path?: string }>;
  onSelected?: (key: string, item: any) => void;
  selectedHeight?: string;
  lineHeight?: string;
}

const ToggleButton: React.FC<ButtonProps | any> = ({
  width = "107px",
  height = "26px",
  disabled = false,
  selected,
  labelData = [
    {
      name: "模拟操作仓",
      key: "simulation",
      path: "/simulation",
    },
    {
      name: "施工计划跟踪",
      key: "construction",
      path: "/construction",
    },
    {
      name: "汇总监管",
      key: "summary",
      path: "/summary",
    },
  ],

  onSelected,
  effect = "0",
  selectedHeight = "51px",
  lineHeight = "26px",
}) => {
  const resolvedWidth = typeof width === "number" ? `${width}px` : width;
  const resolvedHeight = typeof height === "number" ? `${height}px` : height;

  console.log("log==selected=>>>", selected);

  useEffect(() => {
    console.log("log==selected=>>>2", selected);
  }, [selected]);

  return (
    <Stack direction={"row"} alignItems={"center"}>
      {labelData.map((item: any) => {
        console.log("log==selected=>>>1", selected, selected === item.key);
        return (
          <Box
            key={item.key}
            component="button"
            disabled={disabled}
            sx={{
              width: resolvedWidth,
              height: selected === item.key ? selectedHeight : resolvedHeight,
              lineHeight: lineHeight || "26px",
              backgroundImage:
                selected === item.key
                  ? `url(${BASE_PATH}/buttonBgEffect${effect}.png)`
                  : effect === "0" || effect === "2"
                    ? `url(${BASE_PATH}/buttonBg${effect}.png)`
                    : "none",
              backgroundSize: "100% 100%",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
              cursor: disabled ? "not-allowed" : "pointer",
              border: "none",
              backgroundColor: "transparent",
              transition: "all 0.3s ease-in-out",
              "&:hover": {
                backgroundImage: `url(${BASE_PATH}/buttonBgEffect${effect}.png)`,
                height: selectedHeight,
              },
            }}
            onClick={() => onSelected?.(item.key, item)}
          >
            {item.name}
          </Box>
        );
      })}
    </Stack>
  );
};

export default ToggleButton;
