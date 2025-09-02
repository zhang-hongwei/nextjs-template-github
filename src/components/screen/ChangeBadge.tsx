"use client";
import { Stack, Typography } from "@mui/material";
import Img from "@/components/Img";

type ChangeBadgeProps = {
  label?: string;
  iconSrc?: string;
  value?: string;
  valueColor?: string;
  sx?: any;
};

const ChangeBadge: React.FC<ChangeBadgeProps> = ({
  label = "同比:",
  iconSrc = "/arrowDobuleDown.png",
  value = "0%",
  valueColor = "#999999",
  sx = {},
}) => {
  return (
    <Stack
      direction={"row"}
      justifyContent={"space-between"}
      alignItems={"center"}
      sx={{
        width: "auto",
        height: "1.25rem",
        background: "rgba(255,255,255,0.08)",
        borderRadius: ".625rem",
        px: 1,
        ...sx,
      }}
    >
      <Typography
        sx={{
          fontSize: "12px",
        }}
      >
        {label}
      </Typography>
      <Img src={iconSrc} width={18} height={18} alt="" />
      <Typography
        sx={{
          color: valueColor,
          fontSize: "12px",
        }}
      >
        {value}
      </Typography>
    </Stack>
  );
};

export default ChangeBadge;
