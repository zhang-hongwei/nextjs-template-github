import { Stack } from "@mui/material";

const Container = ({
  children,
  justifyContent = "space-between",
  top = true,
}: any) => {
  return (
    <Stack
      direction={"row"}
      alignItems={"center"}
      justifyContent={justifyContent}
      left={0}
      width={"100%"}
      height={"36px"}
      position="absolute"
      borderTop={"1px solid #eee"}
      bgcolor={"rgba(0,0,0,0.51)"}
      sx={{
        backdropFilter: "blur(10px)",
        top: top ? 0 : "auto",
        bottom: !top ? 0 : "auto",
      }}
    >
      {children}
    </Stack>
  );
};

export default Container;
