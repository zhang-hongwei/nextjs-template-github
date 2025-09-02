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

const Num2: React.FC<Number1Props> = (props) => {
  const { children, value = "112,213" } = props;

  return (
    <Box sx={{}}>
      <Typography sx={{ fontSize: "24px", color: "rgba(81, 194, 255, 1)" }}>
        {value}
      </Typography>

      {/* div4: full width bottom, starts at row 4 and spans 2 rows */}
      <Typography variant="body2">{children}</Typography>
    </Box>
  );
};

Num2.displayName = "Num2";

export default memo(Num2);
