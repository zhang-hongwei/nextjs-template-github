"use client";
import { Box, Typography } from "@mui/material";
import { BASE_PATH } from "@/const";

interface Num4Props {
  value: string | number;
  label: string;
  backgroundImage?: string;
  width?: string | number;
  height?: string | number;
  fontSize?: string | number;
}

const Num4 = ({
  value,
  label,
  backgroundImage = "/numBg1.png",
  width = "99px",
  height = "31px",
  fontSize = "24px",
}: Num4Props) => {
  return (
    <Box>
      <Box
        sx={{
          textAlign: "left",
          width: width,
          height: height,
          lineHeight: height,
          // border: "1px solid red",
          backgroundImage: `url(${BASE_PATH}${backgroundImage})`,
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
          fontSize: fontSize,

          color: "white",
          fontWeight: "bold",
        }}
      >
        {value}
      </Box>
      <Typography>{label}</Typography>
    </Box>
  );
};

export default Num4;
