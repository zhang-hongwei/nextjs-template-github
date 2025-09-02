"use client";
import { Box, Typography, Stack } from "@mui/material";
import ChangeBadge from "./ChangeBadge";

type GasCardProps = {
  name: string;
  value: string;
  unit: string;
  change: string;
  changeType: "up" | "down";
};

const Num3: React.FC<GasCardProps> = ({
  name,
  value,
  unit,
  change,
  changeType,
}) => {
  return (
    <Box>
      <Typography
        variant="body1"
        sx={{
          color: "rgba(81, 194, 255, 1)",
          mb: 1,
        }}
      >
        {name}
      </Typography>

      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Stack direction={"row"} alignItems={"baseline"} spacing={1}>
          <Typography sx={{ fontSize: "36px", lineHeight: 1 }}>
            {value}
          </Typography>
          <Typography variant="body1">{unit}</Typography>
        </Stack>

        <Box>
          <ChangeBadge
            label="同比"
            iconSrc={
              changeType === "down" ? "/arrowUp.png" : "/arrowDobuleDown.png"
            }
            value={change}
          />
          <Box sx={{ mt: 0.5 }}>
            <ChangeBadge
              label="环比"
              iconSrc={
                changeType === "down" ? "/arrowUp.png" : "/arrowDobuleDown.png"
              }
              value={change}
            />
          </Box>
        </Box>
      </Stack>
    </Box>
  );
};

export default Num3;
