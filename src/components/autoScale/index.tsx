"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useDebounce } from "react-use";
import { Box } from "@mui/material";

interface AutoScaleProps {
  width?: number;
  height?: number;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  enableScale?: boolean; // 控制是否启用缩放功能，默认为 true
  onScaleChange?: (scale: ScaleState) => void;
}

interface ScaleState {
  x: number;
  y: number;
}

const AutoScale: React.FC<AutoScaleProps> = ({
  width = 1920,
  height = 1080,
  children,
  className,
  style,
  enableScale = true, // 默认启用缩放
  onScaleChange,
}) => {
  const [scale, setScale] = useState<ScaleState>({ x: 1, y: 1 });
  const [debounceScale, setDebounceScale] = useState<ScaleState>({
    x: 1,
    y: 1,
  });
  const isFullscreenRef = useRef<boolean>(false);

  // 优化：提取全屏检查逻辑
  const isFullscreen = useCallback((): boolean => {
    return !!(
      document.fullscreenElement ||
      (document as any).webkitFullscreenElement ||
      (document as any).mozFullScreenElement ||
      (document as any).msFullscreenElement
    );
  }, []);

  // 优化：使用useCallback避免重复计算
  const calculateScale = useCallback((): ScaleState => {
    const x = window.innerWidth / width;
    const y = window.innerHeight / height;
    const scale = Math.min(x, y);

    if (process.env.NODE_ENV === "development") {
      console.log("AutoScale calculation:", { x, y, scale });
    }

    return { x: scale, y: scale };
  }, [width, height]);

  // 优化：防抖更新缩放
  const [isReady, cancel] = useDebounce(
    () => {
      const finalScale = enableScale ? scale : { x: 1, y: 1 };
      setDebounceScale(finalScale);
      // 当缩放值变化时，通知外部组件
      if (onScaleChange) {
        onScaleChange(finalScale);
      }
    },
    100,
    [scale, onScaleChange, enableScale]
  );

  // 优化：处理窗口大小变化
  const handleResize = useCallback(() => {
    // 如果禁用缩放，则不进行计算
    if (!enableScale) {
      return;
    }

    // 检查是否处于全屏状态
    const currentFullscreen = isFullscreen();

    if (currentFullscreen) {
      console.log("处于全屏状态，跳过缩放计算");
      return;
    }

    const newScale = calculateScale();
    if (newScale.x !== scale.x || newScale.y !== scale.y) {
      setScale(newScale);
    }
  }, [isFullscreen, calculateScale, scale, enableScale]);

  // 优化：处理全屏状态变化
  const handleFullscreenChange = useCallback(() => {
    // 如果禁用缩放，则不进行计算
    if (!enableScale) {
      return;
    }

    const currentFullscreen = isFullscreen();

    if (process.env.NODE_ENV === "development") {
      console.log("全屏状态变化:", currentFullscreen);
    }

    // 从全屏退出时重新计算缩放
    if (isFullscreenRef.current && !currentFullscreen) {
      setTimeout(() => {
        const newScale = calculateScale();
        setScale(newScale);
        setDebounceScale(newScale);
      }, 150);
    }

    isFullscreenRef.current = currentFullscreen;
  }, [isFullscreen, calculateScale, enableScale]);

  // 优化：强制重置函数
  const forceReset = useCallback(() => {
    if (!enableScale) {
      return;
    }

    if (process.env.NODE_ENV === "development") {
      console.log("强制重置缩放");
    }
    const newScale = calculateScale();
    setScale(newScale);
    setDebounceScale(newScale);
  }, [calculateScale, enableScale]);

  // 优化：初始化计算
  useEffect(() => {
    const initialScale = enableScale ? calculateScale() : { x: 1, y: 1 };
    setScale(initialScale);
    setDebounceScale(initialScale);
    isFullscreenRef.current = isFullscreen();

    // 初始化时也要通知外部组件
    if (onScaleChange) {
      onScaleChange(initialScale);
    }
  }, [calculateScale, isFullscreen, onScaleChange, enableScale]);

  // 优化：暴露调试函数
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      (window as any).forceResetScale = forceReset;
      return () => {
        delete (window as any).forceResetScale;
      };
    }
  }, [forceReset]);

  // 优化：事件监听器
  useEffect(() => {
    window.addEventListener("resize", handleResize);

    // 统一处理全屏事件
    const fullscreenEvents = [
      "fullscreenchange",
      "webkitfullscreenchange",
      "mozfullscreenchange",
      "MSFullscreenChange",
    ] as const;

    fullscreenEvents.forEach((event) => {
      document.addEventListener(event, handleFullscreenChange);
    });

    return () => {
      window.removeEventListener("resize", handleResize);
      fullscreenEvents.forEach((event) => {
        document.removeEventListener(event, handleFullscreenChange);
      });
    };
  }, [handleResize, handleFullscreenChange]);

  return (
    <Box
      className={className}
      style={{
        transform: `scale(${debounceScale.x}, ${debounceScale.y}) translate(-50%, -50%)`,
        height,
        width,
        overflow: "hidden",
        position: "absolute",
        top: "50%",
        left: "50%",
        transformOrigin: "0 0",
        transition: "transform 0.3s ease-out",
        ...style,
      }}
    >
      {children}
    </Box>
  );
};

export default AutoScale;
