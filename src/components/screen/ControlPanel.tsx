import { Box } from "@mui/material";
import { motion } from "framer-motion";
import { BASE_PATH } from "@/const";
import {
  ArrowDown,
  ArrowUp,
  ArrowLeft,
  ArrowRight,
  ZoomIn,
  ZoomOut,
} from "@/components/icons";
import type { ControlPanelProps, ControlAction } from "./types";

// 公共箭头样式
const arrowBaseStyle = {
  fontSize: "16px",
  position: "absolute",
  cursor: "pointer",
  color: "rgba(88, 170, 255, 0.25)", // 更透明，朦胧效果
  transition: "all 0.3s ease",
  filter: "blur(0.5px)", // 轻微模糊
} as const;

const ControlPanel = ({ onDirectionClick, sx = {} }: ControlPanelProps) => {
  const handleControlAction = (action: ControlAction) => {
    onDirectionClick?.(action);
  };

  // Motion Arrow 组件
  const MotionArrow = ({
    action,
    Icon,
    className,
    positionStyle,
  }: {
    action: ControlAction;
    Icon: any;
    className: string;
    positionStyle: object;
  }) => {
    // 提取 transform 属性
    const { transform, ...restPositionStyle } = positionStyle as any;

    // 为每个箭头创建专用的变体
    const arrowVariantsWithTransform = {
      initial: {
        scale: 1,
        color: "rgba(88, 170, 255, 0.80)",
        ...(transform && { transform }),
      },
      hover: {
        scale: 1.2,
        color: "rgba(255, 255, 255, 1)",
        filter: "drop-shadow(0 0 8px rgba(88, 170, 255, 0.8))",
        ...(transform && { transform: `${transform} scale(1.2)` }),
        transition: { duration: 0.2 },
      },
      tap: {
        scale: 0.95,
        ...(transform && { transform: `${transform} scale(0.95)` }),
        transition: { duration: 0.1 },
      },
    };

    return (
      <motion.div
        initial="initial"
        whileHover="hover"
        whileTap="tap"
        variants={arrowVariantsWithTransform}
        onClick={() => handleControlAction(action)}
        style={{
          ...arrowBaseStyle,
          ...restPositionStyle,
          width: "20px",
          height: "20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        className={className}
      >
        {/* 光晕背景 - 使用相同的 hover 状态 */}
        <motion.div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(88, 170, 255, 0.4) 0%, rgba(88, 170, 255, 0.2) 30%, transparent 70%)",
            pointerEvents: "none",
            zIndex: 0,
          }}
          variants={{
            initial: { opacity: 0, scale: 1 },
            hover: {
              opacity: 1,
              scale: 2.0,
              boxShadow: [
                "0 0 20px rgba(88, 170, 255, 0.3)",
                "0 0 40px rgba(88, 170, 255, 0.2)",
                "0 0 60px rgba(88, 170, 255, 0.1)",
              ],
              transition: { duration: 0.2 },
            },
          }}
        />
        <Icon
          sx={{
            fontSize: "inherit",
            color: "inherit",
            zIndex: 1,
            position: "relative",
          }}
        />
      </motion.div>
    );
  };

  return (
    <Box
      sx={{
        backgroundImage: `url(${BASE_PATH}/controlBg.png)`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        width: "313px",
        height: "271px",
        position: "relative",
        cursor: "pointer",
        border: "1px solid red",
        ...sx,
      }}
    >
      <MotionArrow
        action="up"
        Icon={ArrowUp}
        className="up"
        positionStyle={{
          top: "60px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <MotionArrow
        action="right"
        Icon={ArrowRight}
        className="right"
        positionStyle={{
          top: "50%",
          right: "80px",
          transform: "translateY(-50%)",
        }}
      />

      <MotionArrow
        action="down"
        Icon={ArrowDown}
        className="down"
        positionStyle={{
          bottom: "60px",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <MotionArrow
        action="left"
        Icon={ArrowLeft}
        className="left"
        positionStyle={{
          top: "50%",
          left: "80px",
          transform: "translateY(-50%)",
        }}
      />

      <MotionArrow
        action="zoomOut"
        Icon={ZoomOut}
        className="zoomOut"
        positionStyle={{
          top: "50%",
          left: "30px",
          transform: "translateY(-50%)",
          fontSize: "18px",
        }}
      />

      <MotionArrow
        action="zoomIn"
        Icon={ZoomIn}
        className="zoomIn"
        positionStyle={{
          top: "50%",
          right: "30px",
          transform: "translateY(-50%)",
          fontSize: "18px",
        }}
      />
    </Box>
  );
};

export default ControlPanel;
