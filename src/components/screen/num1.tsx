import React, { memo, useMemo } from "react";
import { Box, Typography } from "@mui/material";

type Number1Props = {
  width?: string | number;
  height?: string | number;
  gap?: string | number;
  barWidth?: string | number;
  padding?: string | number;
  borderColor?: string;
  children: React.ReactNode;
  percent?: string | number;
  value?: string | number;
  marginRight?: string | number;
};

const Num1: React.FC<Number1Props> = (props) => {
  const {
    width = "9.375rem",
    children,
    percent = "70%",
    value = "112,213",
    marginRight = "0",
  } = props;

  return (
    <Box
      sx={{
        width,
        display: "grid",
        gridTemplateColumns: ".0625rem 1fr",
        gridTemplateRows: "1.25rem 1.125rem 2.5rem",
        columnGap: ".5rem",
        alignItems: "stretch",
        marginRight: marginRight,
      }}
    >
      {/* div1: left tall, spans 3 rows */}
      <Box
        sx={{
          gridColumn: "1 / 2",
          gridRow: "1 / 3",
          width: ".0625rem",
          backgroundColor: "#58E3FF",
        }}
      />

      {/* div2: top-right, spans 2 columns and 2 rows */}
      <Typography
        sx={{
          gridColumn: "2 / span 1",
          gridRow: "1 / 2",
        }}
      >
        {children}
      </Typography>

      {/* div3: starts at col 2 row 3, spans 2 columns */}
      <Typography
        sx={{
          gridColumn: "2 / span 1",
          gridRow: "2 / 3",
        }}
      >
        {percent}
      </Typography>

      {/* div4: full width bottom, starts at row 4 and spans 2 rows */}
      <Typography
        sx={{
          gridColumn: "1 / span 3",
          gridRow: "3 / span 1",
          paddingTop: "1rem",
          paddingLeft: ".0625rem",
        }}
      >
        {value}
      </Typography>
    </Box>
  );
};

Num1.displayName = "Num1";

export default memo(Num1);
