import { Stack, Typography } from "@mui/material";
import AddToQueueIcon from "@mui/icons-material/AddToQueue";
import CloseIcon from "@mui/icons-material/Close";
import Container from "./container";

const Header = () => {
  return (
    <Container>
      <Stack direction={"row"} alignItems={"center"}>
        <AddToQueueIcon />
        <Typography>和仁5F-东侧</Typography>
      </Stack>

      <Stack direction={"row"} alignItems={"center"}>
        <Typography>正在预览...-东侧</Typography>
        <CloseIcon />
      </Stack>
    </Container>
  );
};

export default Header;
