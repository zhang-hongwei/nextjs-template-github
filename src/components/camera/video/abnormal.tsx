import { Box, Stack, Typography, Button, useTheme } from "@mui/material";

// 1. 定义 Props 接口，增强组件的复用性和类型安全
interface AbnormalProps {
  /**
   * 显示的异常信息
   */
  message: string;
  /**
   * 点击“重新连接”按钮时的回调函数
   */
  onReconnect: () => void;
  /**
   * 点击“关闭窗口”按钮时的回调函数
   */
  onClose: () => void;
  /**
   * 是否显示“重新连接”按钮
   */
  showReconnect?: boolean;
}

const Abnormal = ({
  message,
  onReconnect,
  onClose,
  showReconnect = true, // 默认显示
}: any) => {
  // 2. 使用 useTheme 钩子，使样式与主题保持一致
  const theme = useTheme();

  return (
    <Stack
      width="100%"
      height="100%"
      alignItems="center"
      justifyContent="center"
      sx={{
        position: "absolute",
        // 3. 使用主题中的颜色，而不是硬编码
        border: `2px solid ${theme.palette.divider}`,
        backgroundColor: "rgba(0, 0, 0, 0.5)", // 增加一个半透明背景，突出信息
        top: 0,
        left: 0,
        boxSizing: "border-box", // 确保边框不会导致布局问题
      }}
    >
      <Typography variant="body2" sx={{ color: theme.palette.common.white }}>
        {message}
      </Typography>

      <Stack direction={"row"} spacing={1} marginTop={1}>
        {showReconnect && (
          <Button
            size="small"
            variant="outlined"
            onClick={onReconnect} // 4. 绑定事件处理函数
            sx={{
              fontSize: ".75rem",
              color: theme.palette.text.secondary,
              borderColor: theme.palette.text.secondary,
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                borderColor: theme.palette.common.white,
              },
            }}
          >
            重新连接
          </Button>
        )}
        <Button
          size="small"
          variant="outlined"
          onClick={onClose} // 4. 绑定事件处理函数
          sx={{
            fontSize: ".75rem",
            color: theme.palette.common.white,
            borderColor: theme.palette.common.white,
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.2)",
            },
          }}
        >
          关闭窗口
        </Button>
      </Stack>
    </Stack>
  );
};

export default Abnormal;
