import { Box, Stack } from "@mui/material";
import UserHeader from "./UserHeader";
import PlatformInfo from "./PlatformInfo";
import { UserInfoProps } from "./types";
import Divider from "@/components/divider";
// 导出所有类型，方便外部使用
export { default as UserHeader } from "./UserHeader";
export { default as PlatformInfo } from "./PlatformInfo";
export { default as InfoItem } from "./InfoItem";
import { useState } from "react";
import PlatformModal from "./PlatformModal";
import AccountModal from "./AccountModal";

const UserInfo: React.FC<UserInfoProps> = ({
  className,
  username,
  userRole,
  platformTitle,
  platformData,
  onLogout,
}) => {
  const [open, setOpen] = useState(false);
  const [openUser, setOpenUser] = useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleClickEditUserInfo = () => {
    setOpenUser(true);
  };

  const handleCloseEditUserInfo = () => {
    setOpenUser(false);
  };

  return (
    <Box
      className={className}
      sx={{
        width: "100%",
        height: "auto",
        backdropFilter: "blur(3px)",
      }}
      boxShadow="0 10px 10px rgba(0,0,0,0.3)"
    >
      {/* 用户头部信息 */}
      <UserHeader
        username={username}
        userRole={userRole}
        onLogout={onLogout}
        onClickEdit={handleClickEditUserInfo}
      />
      <Divider />
      {/* 平台基本信息 */}
      <PlatformInfo
        title={platformTitle}
        data={platformData}
        onSettingsClick={handleClick}
      />

      <PlatformModal
        open={open}
        onClose={handleClose}
        platformName={String(platformTitle || "")}
        platformData={platformData ? JSON.stringify(platformData) : ""}
      />

      <AccountModal open={openUser} onClose={handleCloseEditUserInfo} />
    </Box>
  );
};

export default UserInfo;
