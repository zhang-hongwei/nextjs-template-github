import { Box, Stack } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";

const Loading = ({ children, loading }: any) => {
  return (
    <Stack
      justifyContent="center"
      alignItems="center"
      width="100%"
      height="100%"
      position={"relative"}
      top={"0"}
      left={"0"}
    >
      {loading && <CircularProgress />}
      {children}
    </Stack>
  );
};

export default Loading;
