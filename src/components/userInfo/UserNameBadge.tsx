import React from "react";
import { Stack, Typography } from "@mui/material";
import { BASE_PATH } from "@/const";
type Props = {
  initial?: string;
  size?: string; // css size like '5.125rem'
};

const UserNameBadge: React.FC<Props> = ({
  initial = "住",
  size = "5.125rem",
}) => {
  return (
    <Stack
      justifyContent={"center"}
      alignItems={"center"}
      sx={{
        width: size,
        height: size,
        fontSize: "1rem",
        fontWeight: "bold",
        position: "absolute",
        top: "0",
        left: "50%",
        transform: "translate(-50%,-50%)",
        backgroundImage: `url(${BASE_PATH}/userInfoNameBg.png)`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <Typography
        sx={{
          fontFamily: "MicrosoftYaHei, MicrosoftYaHei",
          fontWeight: "bold",
          fontSize: "1.625rem",
          color: "#FFFFFF",
          lineHeight: "2.1875rem",
          textShadow: "0px 0px 6px rgba(30,172,255,0.4)",
          textAlign: "center",
          fontStyle: "normal",
        }}
      >
        {initial}
      </Typography>
    </Stack>
  );
};

export default UserNameBadge;
