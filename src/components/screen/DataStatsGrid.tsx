"use client";
import { Box, Stack, Typography } from "@mui/material";

interface StatsItem {
  label: string;
  value: string | number;
  percentage: string;
  variant?: "body1" | "body2";
}

interface DataStatsGridProps {
  items: [StatsItem, StatsItem];
  marginTop: string | number;
}

const DataStatsGrid = ({ items, marginTop = "0px" }: DataStatsGridProps) => {
  return (
    <Box
      sx={{
        background: "rgba(50, 122, 255, 0.08)",
        height: "30px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        px: "16px",
        marginTop: marginTop,
      }}
    >
      {items.map((item, index) => (
        <Stack
          key={index}
          direction={"row"}
          alignItems={"center"}
          sx={{
            paddingLeft: index === 1 ? "8px" : 0,
            position: "relative",
            // border: "1px solid red",
            "&::before": {
              content: '""',
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              width: "3px",
              height: "12px",
              background: "#FF7B23",
            },
          }}
        >
          <Typography variant={item.variant || "body1"}>
            {item.label}
          </Typography>
          <Typography variant={item.variant || "body1"}>
            {item.value}
          </Typography>
          <Typography variant={item.variant || "body1"}>
            {item.percentage}
          </Typography>
        </Stack>
      ))}
    </Box>
  );
};

export default DataStatsGrid;
