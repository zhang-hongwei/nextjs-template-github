import { Box } from "@mui/material";
import { BASE_PATH } from "@/const";
import { Typography } from "antd";

interface ModalPanelProps {
  children?: React.ReactNode;
  size?: "large" | "medium" | "small";
}

const ModalPanel = ({ children, size = "large" }: ModalPanelProps) => {
  const getBackgroundImage = () => {
    if (size === "small") {
      return `url(${BASE_PATH}/modalPanelBgSmall.png)`;
    }
    // large 和 medium 使用相同的背景图
    return `url(${BASE_PATH}/modalPanelBgLarge.png)`;
  };

  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: ".5rem",
        overflow: "hidden",
        height: "100%",
        backgroundImage: getBackgroundImage(),
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        boxShadow: "0px 2px 8px 8px rgba(34,3,204,0.08)",
      }}
    >
      {/* 这里放置模态框的内容 */}
      {children}
    </Box>
  );
};

export default ModalPanel;
