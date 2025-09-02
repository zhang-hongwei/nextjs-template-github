import { Box, Stack, Typography } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import Img from "@/components/Img";
import DescriptionItem from "@/components/descriptionItem";
import { BASE_PATH } from "@/const";

const PersonCard = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  // 确保组件完全挂载后再启用动画
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // 处理鼠标移动事件
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    // 获取元素边界和鼠标坐标
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // 计算相对位置百分比
    const x = ((mouseX - rect.left) / rect.width) * 100;
    const y = ((mouseY - rect.top) / rect.height) * 100;

    // 确保坐标在合理范围内
    const clampedX = Math.max(0, Math.min(100, x));
    const clampedY = Math.max(0, Math.min(100, y));

    setMousePosition({ x: clampedX, y: clampedY });
  };

  return (
    <Box
      ref={cardRef}
      component={motion.div}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
      sx={{
        display: "grid",
        padding: "16px",
        width: "100%",
        height: "100%",
        minHeight: "100px",
        position: "relative",
        overflow: "hidden",
        cursor: "pointer",
        gridTemplateRows: "auto 1fr",

        backgroundImage:
          isReady && isHovered
            ? `url(${BASE_PATH}/gridBgEffect.png)`
            : `url(${BASE_PATH}/gridBg.png)`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }}
      whileHover={{
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.8)",
        // borderColor: "rgba(255, 0, 0, 0.6)",
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
    >
      {/* 基础信息 - hover时向上移动 */}
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={{
          y: isReady && isHovered ? -139 : 0,
          opacity: isReady && isHovered ? 0 : 1,
        }}
        transition={{
          duration: 0.5,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          padding: "16px",
        }}
      >
        <Box>
          <Stack direction={"row"} spacing={2} alignItems="center" mb={2}>
            <Img src="/bg1.jpg" width={50} height={50} alt="人员头像" />

            <Stack spacing={0.5} direction={"row"} alignItems={"baseline"}>
              <Typography variant="body1" fontWeight="bold">
                蒋某某
              </Typography>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  color: "#9AA6BA",
                  fontSize: "10px",
                }}
              >
                (42岁)
              </Typography>
            </Stack>
          </Stack>

          <Stack spacing={0.5}>
            <Typography
              variant="body2"
              sx={{
                color: "#9AA6BA",
              }}
            >
              首次打卡时间：
            </Typography>
            <Typography variant="body2">20:21:23 2025/06/21</Typography>
          </Stack>
        </Box>
      </motion.div>

      {/* 详细信息 - hover时从下方滑上来 */}
      <motion.div
        initial={{ y: 139, opacity: 0 }}
        animate={{
          y: isReady && isHovered ? 0 : 139,
          opacity: isReady && isHovered ? 1 : 0,
        }}
        transition={{
          duration: 0.5,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          padding: "16px",
        }}
      >
        <Stack justifyContent={"space-between"} spacing={".3125rem"}>
          <DescriptionItem label="身份">28岁</DescriptionItem>
          <DescriptionItem label="角色">zhangsan@company.com</DescriptionItem>
          <DescriptionItem label="岗位/职务">13800138000</DescriptionItem>
          <DescriptionItem label="参建单位">软件工程</DescriptionItem>
          <DescriptionItem label="参与施工计划">
            React, TypeScript
          </DescriptionItem>
        </Stack>
      </motion.div>

      {/* 手电筒光晕效果 - 使用绝对定位方式 */}
      <motion.div
        style={{
          position: "absolute",
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          width: "17.5rem", // 光晕直径
          height: "17.5rem", // 光晕直径
          background: `radial-gradient(circle, 
              rgba(59, 130, 246, 0.35) 0%, 
              rgba(59, 130, 246, 0.28) 15%,
              rgba(59, 130, 246, 0.22) 25%,
              rgba(59, 130, 246, 0.16) 35%,
              rgba(59, 130, 246, 0.12) 45%, 
              rgba(59, 130, 246, 0.08) 55%,
              rgba(59, 130, 246, 0.05) 65%,
              rgba(59, 130, 246, 0.03) 75%,
              rgba(59, 130, 246, 0.015) 85%,
              rgba(59, 130, 246, 0.005) 95%,
              transparent 100%)`,
          transform: "translate(-50%, -50%)",
          borderRadius: "50%",
          filter: "blur(3px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: isReady && isHovered ? 1 : 0,
        }}
        transition={{
          opacity: { duration: 0.3 },
        }}
      />

      {/* 增强的边框光晕 */}
      <motion.div
        style={{
          position: "absolute",
          top: "-3px",
          left: "-3px",
          right: "-3px",
          bottom: "-3px",
          background: `linear-gradient(135deg, 
            rgba(59, 130, 246, 0.8) 0%, 
            rgba(59, 130, 246, 0.4) 50%, 
            rgba(59, 130, 246, 0.8) 100%)`,
          borderRadius: "6px",
          filter: "blur(3px)",
          pointerEvents: "none",
          zIndex: -1,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isReady && isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* 背景动画效果 */}
      <motion.div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(45deg, rgba(255,0,0,0.05), rgba(0,255,255,0.05))",
          zIndex: -2,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </Box>
  );
};

export default PersonCard;
