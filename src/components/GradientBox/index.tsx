import { Stack } from "@mui/material";

const GradientBox = ({ children, height, sx }: any) => {
  return (
    <Stack
      height={height || "100%"}
      sx={{
        background:
          "linear-gradient( 155deg, rgba(0,47,120,0.9) 0%, rgba(0,37,105,0.7) 100%)",
        borderRadius: "2px",
        border: "1px solid",
        borderImage:
          "linear-gradient(175deg, rgba(0, 106, 158, 1), rgba(7, 59, 98, 0)) 1 1",
        ...sx,
      }}
    >
      {children}
    </Stack>
  );
};

export default GradientBox;
