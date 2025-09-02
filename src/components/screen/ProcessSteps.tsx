import React from "react";
import { Box, Stack } from "@mui/material";
import { BASE_PATH } from "@/const";
import * as motion from "motion/react-client";

type ProcessStepsProps = {
  totalSteps?: number; // 方块总数
  filledCount?: number; // 已填写/高亮的方块数量
  gap?: string | number; // 方块间距
  filledImage?: string; // 相对于 public 的图片名
  emptyImage?: string; // 相对于 public 的图片名
};

const ProcessSteps: React.FC<ProcessStepsProps> = ({
  totalSteps = 20,
  filledCount = 0,
  gap = "0.25rem",
  filledImage = "processItem1.png",
  emptyImage = "processItem2.png",
}) => {
  const items = Array.from({ length: totalSteps }).map((_, i) => i);

  return (
    <Stack
      direction={"row"}
      justifyContent={"space-between"}
      alignItems="center"
      sx={{ gap }}
    >
      {items.map((idx) => {
        const filled = idx < filledCount;
        const img = filled ? filledImage : emptyImage;
        return (
          <Box
            key={idx}
            component={motion.div}
            sx={{
              width: "1rem",
              height: "1.25rem",
              backgroundImage: `url(${BASE_PATH}/${img})`,
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              flex: "0 0 auto",
            }}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
          />
        );
      })}
    </Stack>
  );
};

export default ProcessSteps;
