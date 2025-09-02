import { Box, Stack, Typography, Avatar, Button } from "@mui/material";
import Divider from "@/components/divider";
import { UserHeaderProps } from "./types";
import UserNameBadge from "./UserNameBadge";
import { Edit } from "@/components/icons";
import { BASE_PATH } from "@/const";

const UserHeader: React.FC<UserHeaderProps | any> = ({
  username = "用户名称",
  userRole = "admin",
  onLogout,
  onClickEdit,
}) => {
  return (
    <>
      <Box
        height={"6.4375rem"}
        sx={{
          border: ".0625rem solid transparent",
          backgroundImage: `url(${BASE_PATH}/userInfoBg.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
      <Divider />
      <Stack
        alignItems="center"
        justifyContent={"center"}
        position={"relative"}
      >
        <Edit
          onClick={onClickEdit}
          sx={{
            position: "absolute",
            top: "12px",
            right: "12px",
            color: "rgba(62, 146, 255, 0.70)",
            cursor: "pointer",
            "&:hover": {
              color: "rgba(62, 146, 255, 1)",
            },
          }}
        ></Edit>
        <UserNameBadge />
        <Typography
          variant="body1"
          sx={{
            fontWeight: "bold",
            color: "white",
            marginTop: "51px",
          }}
        >
          {username}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            fontWeight: "bold",
            marginTop: ".5rem",
            color: "rgba(88, 170, 255, 0.69)",
          }}
        >
          {userRole}
        </Typography>
        <Typography
          onClick={onLogout}
          sx={{
            color: "rgba(250, 50, 57, 1)",
            fontSize: "14px",
            "&:hover": {
              color: "rgba(255, 255, 255, 0.9)",
            },
          }}
        >
          退出登录
        </Typography>
      </Stack>
    </>
  );
};

export default UserHeader;
