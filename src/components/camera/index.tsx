"use client";
import React, { useState } from "react";
import { Box } from "@mui/material";
import GridSwitcher from "./GridSwitcher";
import { videoSlots } from "./data";
import Video from "./video";

const Camera: React.FC = () => {
  const [grid, setGrid] = useState(4); // 默认 4 宫格

  // 根据 grid 选择布局
  const getGridTemplate = (count: number) => {
    switch (count) {
      case 1:
        return { columns: "1fr", rows: "1fr" };
      case 4:
        return { columns: "1fr 1fr", rows: "1fr 1fr" };
      case 9:
        return { columns: "1fr 1fr 1fr", rows: "1fr 1fr 1fr" };
      case 16:
        return {
          columns: "1fr 1fr 1fr 1fr",
          rows: "1fr 1fr 1fr 1fr",
        };
      default:
        return { columns: "1fr", rows: "1fr" };
    }
  };

  const { columns, rows } = getGridTemplate(grid);

  return (
    <Box sx={{ width: "100%", height: "100%" }}>
      {/* 切换按钮：一画面 / 四画面 / 九画面 / 十六画面 */}
      <GridSwitcher grid={grid} onChange={(n: any) => setGrid(n)} />

      {/* 视频宫格 */}
      <Box
        sx={{
          width: "900px",
          height: "500px",
          display: "grid",
          gridTemplateColumns: columns,
          gridTemplateRows: rows,
          gap: "4px",
        }}
      >
        {videoSlots.slice(0, grid).map((item, index) => (
          <Box
            key={index}
            sx={{
              border: "1px solid red",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
            }}
          >
            <Video></Video>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Camera;
