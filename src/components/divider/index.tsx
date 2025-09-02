import { Box } from "@mui/material";

const Divider = () => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: ".0625rem",
        backgroundColor: "rgba(255,255,255,0.1)",
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: 0,
          width: "3px",
          height: "100%",
          backgroundColor: "rgba(255,255,255,0.5)",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          right: 0,
          top: 0,
          width: "3px",
          height: "100%",
          backgroundColor: "rgba(255,255,255,0.5)",
        },
      }}
    />
  );
};

export default Divider;
