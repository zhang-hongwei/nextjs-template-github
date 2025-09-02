"use client";

import React, { useRef, useEffect, useCallback, useState, useId } from "react";

// ====== 类型定义 ======
interface ScaleState {
  x: number;
  y: number;
}

interface MagneticConfig {
  magnetDistance?: number;
  cornerSize?: number;
  cornerColor?: string;
  activeCornerColor?: string;
  easeSpeed?: number;
}

interface CornerPosition {
  x: number;
  y: number;
}

type CornerType = "tl" | "tr" | "bl" | "br";

export interface MagneticProps extends MagneticConfig {
  children: React.ReactElement;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  scale?: ScaleState;
}

// ====== 全局磁性管理器 ======
interface MagneticElement {
  id: string;
  element: HTMLElement;
  magnetDistance: number;
  priority: number;
}

class MagneticManager {
  private elements: Map<string, MagneticElement> = new Map();
  private activeElementId: string | null = null;
  private mousePosition = { x: 0, y: 0 };
  private subscribers: Map<string, (isActive: boolean) => void> = new Map();

  constructor() {
    if (typeof window !== "undefined") {
      this.setupMouseListener();
    }
  }

  private setupMouseListener() {
    const handleMouseMove = (e: MouseEvent) => {
      this.mousePosition = { x: e.clientX, y: e.clientY };
      this.updateActiveElement();
    };
    document.addEventListener("mousemove", handleMouseMove);
  }

  register(
    id: string,
    element: HTMLElement,
    magnetDistance: number,
    onActiveChange: (isActive: boolean) => void
  ) {
    const priority = this.calculatePriority(element);
    this.elements.set(id, { id, element, magnetDistance, priority });
    this.subscribers.set(id, onActiveChange);
    this.updateActiveElement();
  }

  unregister(id: string) {
    this.elements.delete(id);
    this.subscribers.delete(id);
    if (this.activeElementId === id) {
      this.activeElementId = null;
      this.updateActiveElement();
    }
  }

  private getDistanceToElement(
    element: HTMLElement,
    mouseX: number,
    mouseY: number
  ): number {
    const rect = element.getBoundingClientRect();
    if (
      mouseX >= rect.left &&
      mouseX <= rect.right &&
      mouseY >= rect.top &&
      mouseY <= rect.bottom
    ) {
      return 0;
    }
    const dx = Math.max(rect.left - mouseX, 0, mouseX - rect.right);
    const dy = Math.max(rect.top - mouseY, 0, mouseY - rect.bottom);
    return Math.hypot(dx, dy);
  }

  private calculatePriority(element: HTMLElement): number {
    const distance = this.getDistanceToElement(
      element,
      this.mousePosition.x,
      this.mousePosition.y
    );
    return 10000 - distance;
  }

  private updateActiveElement() {
    let newActiveElementId: string | null = null;
    let highestPriority = -1;

    for (const [id, magneticElement] of this.elements.entries()) {
      const distance = this.getDistanceToElement(
        magneticElement.element,
        this.mousePosition.x,
        this.mousePosition.y
      );

      if (distance <= magneticElement.magnetDistance) {
        const currentPriority = this.calculatePriority(magneticElement.element);
        if (currentPriority > highestPriority) {
          highestPriority = currentPriority;
          newActiveElementId = id;
        }
      }
    }

    if (newActiveElementId !== this.activeElementId) {
      if (this.activeElementId) {
        const oldCallback = this.subscribers.get(this.activeElementId);
        if (oldCallback) oldCallback(false);
      }

      this.activeElementId = newActiveElementId;

      if (this.activeElementId) {
        const newCallback = this.subscribers.get(this.activeElementId);
        if (newCallback) newCallback(true);
      }
    }
  }
}

let globalMagneticManager: MagneticManager | null = null;
const getMagneticManager = (): MagneticManager => {
  if (!globalMagneticManager) {
    globalMagneticManager = new MagneticManager();
  }
  return globalMagneticManager;
};

// ====== Corner 组件 ======
const Corner: React.FC<{
  position: CornerPosition;
  isActive: boolean;
  size: number;
  color: string;
  activeColor: string;
}> = ({ position, isActive, size, color, activeColor }) => {
  return (
    <div
      style={{
        position: "fixed",
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: `${size}px`,
        height: `${size}px`,
        background: isActive ? activeColor : color,
        pointerEvents: "none",
        transform: "translate(-50%, -50%)",
        borderRadius: "1px",
        transition: "background 0.2s ease",
        zIndex: 9999,
      }}
    />
  );
};

// ====== Magnetic Hook ======
const useMagneticCorners = ({
  target,
  disabled = false,
  magnetDistance = 80,
  easeSpeed = 0.15,
  scale,
}: {
  target?: HTMLElement | null;
  disabled?: boolean;
  magnetDistance?: number;
  easeSpeed?: number;
  scale?: ScaleState;
}) => {
  const elementId = useId();
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number | undefined>(undefined);
  const magneticManager = getMagneticManager();

  const [isGloballyActive, setIsGloballyActive] = useState(false);

  const [cornerPositions, setCornerPositions] = useState<
    Record<CornerType, CornerPosition>
  >({
    tl: { x: 0, y: 0 },
    tr: { x: 0, y: 0 },
    bl: { x: 0, y: 0 },
    br: { x: 0, y: 0 },
  });

  const [activeCorners, setActiveCorners] = useState<
    Record<CornerType, boolean>
  >({
    tl: false,
    tr: false,
    bl: false,
    br: false,
  });

  const posRef = useRef(cornerPositions);
  posRef.current = cornerPositions;

  const getTargetCorners = useCallback((element: HTMLElement) => {
    const rect = element.getBoundingClientRect();
    return {
      tl: { x: rect.left, y: rect.top },
      tr: { x: rect.right, y: rect.top },
      bl: { x: rect.left, y: rect.bottom },
      br: { x: rect.right, y: rect.bottom },
    };
  }, []);

  const isMouseInside = useCallback(
    (element: HTMLElement, mouseX: number, mouseY: number) => {
      const rect = element.getBoundingClientRect();
      return (
        mouseX >= rect.left &&
        mouseX <= rect.right &&
        mouseY >= rect.top &&
        mouseY <= rect.bottom
      );
    },
    []
  );

  const animate = useCallback(() => {
    if (disabled || !target) {
      animationRef.current = requestAnimationFrame(animate);
      return;
    }

    const { x: mouseX, y: mouseY } = mouseRef.current;
    const targetCorners = getTargetCorners(target);
    const isInside = isMouseInside(target, mouseX, mouseY);

    const newPositions = { ...posRef.current };
    const newActiveStates = {
      tl: false,
      tr: false,
      bl: false,
      br: false,
    };

    if (isGloballyActive) {
      (Object.keys(targetCorners) as CornerType[]).forEach((cornerKey) => {
        let targetX = mouseX;
        let targetY = mouseY;

        if (isInside) {
          targetX = targetCorners[cornerKey].x;
          targetY = targetCorners[cornerKey].y;
          newActiveStates[cornerKey] = true;
        } else {
          const dx = mouseX - targetCorners[cornerKey].x;
          const dy = mouseY - targetCorners[cornerKey].y;
          const dist = Math.hypot(dx, dy);

          if (dist < magnetDistance) {
            targetX = targetCorners[cornerKey].x;
            targetY = targetCorners[cornerKey].y;
            newActiveStates[cornerKey] = true;
          }
        }

        newPositions[cornerKey] = {
          x:
            newPositions[cornerKey].x +
            (targetX - newPositions[cornerKey].x) * easeSpeed,
          y:
            newPositions[cornerKey].y +
            (targetY - newPositions[cornerKey].y) * easeSpeed,
        };
      });
    } else {
      (Object.keys(targetCorners) as CornerType[]).forEach((cornerKey) => {
        newPositions[cornerKey] = {
          x:
            newPositions[cornerKey].x +
            (mouseX - newPositions[cornerKey].x) * easeSpeed,
          y:
            newPositions[cornerKey].y +
            (mouseY - newPositions[cornerKey].y) * easeSpeed,
        };
      });
    }

    setCornerPositions(newPositions);
    setActiveCorners(newActiveStates);

    animationRef.current = requestAnimationFrame(animate);
  }, [
    disabled,
    target,
    magnetDistance,
    easeSpeed,
    getTargetCorners,
    isMouseInside,
    isGloballyActive,
  ]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    document.addEventListener("mousemove", handleMouseMove);
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate]);

  useEffect(() => {
    if (disabled || !target) {
      return;
    }

    magneticManager.register(
      elementId,
      target,
      magnetDistance,
      (isActive: boolean) => {
        setIsGloballyActive(isActive);
      }
    );

    return () => {
      magneticManager.unregister(elementId);
    };
  }, [elementId, target, magnetDistance, disabled, magneticManager]);

  return {
    cornerPositions,
    activeCorners,
  };
};

// ====== 白色圆点光标 ======
const createWhiteDotCursor = () => {
  const cursor = document.createElement("div");
  cursor.style.cssText = `
    position: fixed;
    width: 8px;
    height: 8px;
    background: white;
    border-radius: 50%;
    pointer-events: none;
    z-index: 10000;
    transform: translate(-50%, -50%);
    transition: opacity 0.2s ease;
    opacity: 0;
  `;
  cursor.id = "magnetic-white-dot-cursor";
  return cursor;
};

// ====== 默认配置 ======
const defaultConfig: Required<MagneticConfig> = {
  magnetDistance: 80,
  cornerSize: 4,
  cornerColor: "rgba(49, 139, 219, 1)",
  activeCornerColor: "rgba(49, 139, 219, 1)",
  easeSpeed: 0.15,
};

// ====== 主组件 ======
/**
 * 简化的磁性组件 - 单个组件即可使用，无需 Provider
 *
 * 特性:
 * - 可独立使用，内置默认配置
 * - 不添加额外 DOM 层，直接在子元素上应用磁性效果
 * - 鼠标悬停时显示白色圆点光标
 * - 全局管理，同一时间只有一个元素的角点被激活
 * - 完全向后兼容
 */
export const Magnetic: React.FC<MagneticProps> = ({
  children,
  disabled = false,
  className,
  style,
  magnetDistance,
  cornerSize,
  cornerColor,
  activeCornerColor,
  easeSpeed,
  scale,
}) => {
  const targetRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // 配置合并
  const config = {
    magnetDistance: magnetDistance ?? defaultConfig.magnetDistance,
    cornerSize: cornerSize ?? defaultConfig.cornerSize,
    cornerColor: cornerColor ?? defaultConfig.cornerColor,
    activeCornerColor: activeCornerColor ?? defaultConfig.activeCornerColor,
    easeSpeed: easeSpeed ?? defaultConfig.easeSpeed,
  };

  // 调试输出
  useEffect(() => {
    if (process.env.NODE_ENV === "development" && scale) {
      console.log("Magnetic 组件接收到的 scale:", scale);
    }
  }, [scale]);

  const { cornerPositions, activeCorners } = useMagneticCorners({
    target: targetRef.current,
    disabled,
    ...config,
  });

  // 创建和管理白色圆点光标
  useEffect(() => {
    if (disabled) return;

    const cursor = createWhiteDotCursor();
    document.body.appendChild(cursor);
    cursorRef.current = cursor;

    const handleMouseMove = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      if (cursor && cursor.parentNode) {
        cursor.parentNode.removeChild(cursor);
      }
    };
  }, [disabled]);

  // 更新光标显示状态
  useEffect(() => {
    if (cursorRef.current) {
      cursorRef.current.style.opacity = isHovered && !disabled ? "1" : "0";
    }
  }, [isHovered, disabled]);

  // 处理鼠标进入和离开
  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  // 合并多个 ref 的 Hook
  const useMergedRef = useCallback((originalRef?: React.Ref<HTMLElement>) => {
    return useCallback(
      (element: HTMLElement | null) => {
        // 设置我们的 targetRef
        if (targetRef.current !== element) {
          (targetRef as React.MutableRefObject<HTMLElement | null>).current =
            element;
        }

        // 设置原有的 ref
        if (originalRef) {
          if (typeof originalRef === "function") {
            originalRef(element);
          } else if (
            originalRef &&
            typeof originalRef === "object" &&
            "current" in originalRef
          ) {
            (
              originalRef as React.MutableRefObject<HTMLElement | null>
            ).current = element;
          }
        }
      },
      [originalRef]
    );
  }, []);

  // 合并我们的 targetRef 和子元素原有的 ref
  const mergedRef = useMergedRef((children as any)?.ref);

  // 克隆子元素并添加 ref，合并 className 和 style
  const clonedChild = React.cloneElement(children, {
    ref: mergedRef,
    className:
      [(children.props as any)?.className, className].filter(Boolean).join(" ") ||
      undefined,
    style: {
      ...(children.props as any)?.style,
      ...style,
      // 添加隐藏默认光标的样式
      cursor:
        isHovered && !disabled
          ? "none"
          : (children.props as any)?.style?.cursor || "default",
    },
    onMouseEnter: (e: React.MouseEvent) => {
      handleMouseEnter();
      // 调用原有的 onMouseEnter
      if ((children.props as any)?.onMouseEnter) {
        (children.props as any).onMouseEnter(e);
      }
    },
    onMouseLeave: (e: React.MouseEvent) => {
      handleMouseLeave();
      // 调用原有的 onMouseLeave
      if ((children.props as any)?.onMouseLeave) {
        (children.props as any).onMouseLeave(e);
      }
    },
    // 完全保留原有的 onMouseMove，不做任何修改
    ...((children.props as any)?.onMouseMove && {
      onMouseMove: (children.props as any).onMouseMove,
    }),
  });

  return (
    <>
      {clonedChild}
      {!disabled && (
        <>
          {(Object.keys(cornerPositions) as CornerType[]).map((cornerKey) => (
            <Corner
              key={cornerKey}
              position={cornerPositions[cornerKey]}
              isActive={activeCorners[cornerKey]}
              size={config.cornerSize}
              color={config.cornerColor}
              activeColor={config.activeCornerColor}
            />
          ))}
        </>
      )}
    </>
  );
};
