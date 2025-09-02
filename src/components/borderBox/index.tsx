import { Box } from "@mui/material";

const BorderBox = ({ children }: any) => {
  return (
    <Box
      sx={{
        border: "1px solid rgba(63, 81, 179, 0.94)",
        padding: "16px",
        height: "100%",
        overflow: "hidden",
        background:
          "linear-gradient( 324deg, rgba(1,6,11,0.5) 0%, rgba(2,12,17,0.9) 100%)",
        borderRadius: "8px",
      }}
    >
      {children}
    </Box>
  );
};

export default BorderBox;
