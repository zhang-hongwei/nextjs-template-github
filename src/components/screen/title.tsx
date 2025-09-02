import { BASE_PATH } from "@/const";
import { Box, Typography, Stack } from "@mui/material";
import React, { memo, useMemo } from "react";

type TitleProps = {
  children?: React.ReactNode | string;
  /** 可以传入类似 "150px" 或数字（将被视为像素） */
  width?: string | number;
  /** 图标地址，默认 /titleIcon.png */
  secondary?: string;
  /** 背景图片类型：1-短，2-一般，3-长 */
  bgType?: 1 | 2 | 3;
};

const Title: React.FC<TitleProps | any> = ({
  children,
  secondary = "",
  width = "428px",
  extension,
  bgType = 1,
}) => {
  const resolvedWidth = useMemo(
    () => (typeof width === "number" ? `${width}px` : width),
    [width]
  );

  const backgroundImage = useMemo(() => {
    return `url(${BASE_PATH}/titleBg${bgType}.png)`;
  }, [bgType]);

  return (
    <Stack
      direction={"row"}
      justifyContent={"flex-start"}
      alignItems={"baseline"}
      width={"100%"}
      spacing={"1rem"}
    >
      <Stack
        direction={"row"}
        justifyContent={"flex-start"}
        alignItems={"baseline"}
        sx={{
          background: backgroundImage,
          backgroundSize: "100% 100%",
          backgroundPosition: "center",
          // border: "1px solid red",
          backgroundRepeat: "no-repeat",
          height: "1.875rem",
          flexGrow: 1,
        }}
      >
        {/* 右上角标题区域 */}
        <Typography
          variant="h5"
          sx={{
            gridArea: "title",
            alignSelf: "center", // 垂直居中
            paddingLeft: "30px",
            textShadow: "0rem 0rem 20px rgba(255,255,255,0.6)",
            marginRight: ".25rem",
          }}
        >
          {children}
        </Typography>
        {secondary ? (
          <Typography
            variant="body2"
            sx={{
              gridArea: "title",
              alignSelf: "center", // 垂直居中
              color: "#D6EBFE",
            }}
          >
            {secondary}
          </Typography>
        ) : null}
      </Stack>
      {extension && extension}
    </Stack>
  );
};

Title.displayName = "Title";

export default memo(Title);
