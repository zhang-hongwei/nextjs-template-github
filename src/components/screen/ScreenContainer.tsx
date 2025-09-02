"use client";
import { Stack } from "@mui/material";
import React from "react";

const ScreenContainer = ({
  children,
  justifyContent,
}: {
  children: React.ReactNode;
  justifyContent?: string;
}) => {
  return (
    <Stack
      sx={{
        padding: "16px",
        width: "100%",
        height: "60px",
        background:
          "linear-gradient( 270deg, rgba(1,30,66,0.5) 0%, rgba(49,136,254,0.03) 100%)",
        borderRadius: "4px",
        position: "relative",
        transition: "all 0.3s ease",
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          right: 0,
          width: "4px",
          height: "4px",
          borderRight: "1px solid rgba(10, 114, 199, 1)",
          borderBottom: "1px solid rgba(10, 114, 199, 1)",
          transition: "all 0.3s ease, border-color 0.3s ease",
        },
        "&:hover::after": {
          borderRadius: "4px",
          width: "100%",
          height: "100%",
          transition: "all 0.3s ease, border-color 0.3s ease",
          borderRight: "2px solid rgba(10, 114, 199, 0.9)",
          borderBottom: "2px solid rgba(10, 114, 199, 0.9)",
        },
      }}
      direction={"row"}
      alignItems={"center"}
      justifyContent={justifyContent || "flex-start"}
    >
      {children}
    </Stack>
  );
};

export default ScreenContainer;
