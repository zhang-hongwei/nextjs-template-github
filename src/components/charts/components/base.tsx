"use client";

import {
  useCallback,
  useEffect,
  useRef,
  forwardRef,
  useImperativeHandle,
  ForwardedRef,
  useMemo,
} from "react";

import * as echarts from "echarts";

// 定义主题类型
type EChartsTheme = string | object;

// 定义组件 Props 接口
interface ChartsProps {
  width?: string | number;
  height?: string | number;
  option?: echarts.EChartsOption;
  autoTooltip?: boolean; // 是否自动切换 tooltip
  autoTooltipMs?: number;
  autoHighlight?: boolean; // 是否自动切换 高亮
  autoHighlightMs?: number;
  autoRender?: boolean; // 间隔初始化
  autoRenderMs?: number; // 自动渲染间隔时间
  notMerge?: boolean; // 是否不合并选项
  replaceMerge?: string | string[]; // 合并策略
  loading?: boolean; // 加载状态
  loadingOption?: object; // 加载配置
  onEvents?: {
    [eventName: string]: (params: any) => void;
  }; // 事件回调
  theme?: EChartsTheme | "light" | "dark" | "auto"; // 主题模式 - 支持完整主题对象
}

// 定义 ref 暴露的方法接口
interface ChartsRef {
  getChartInstance: () => React.MutableRefObject<echarts.ECharts | null>;
}

const Charts = (props: ChartsProps | any, ref: ForwardedRef<ChartsRef>) => {
  const {
    width = "100%",
    height = "100%",
    option = {},
    autoTooltip = false,
    autoTooltipMs = 2000,
    autoHighlight = false,
    autoHighlightMs = 2000,
    autoRender = false,
    autoRenderMs = 8000,
    notMerge = false,
    replaceMerge,
    loading = false,
    loadingOption = {},
    onEvents = {},
    theme = "auto",
  } = props;
  const main = useRef<HTMLDivElement>(null);
  const indexRef = useRef(0);
  const autoTooltipTime = useRef<NodeJS.Timeout | null>(null);
  const autoRenderTime = useRef<NodeJS.Timeout | null>(null);
  const autoHighlightTime = useRef<NodeJS.Timeout | null>(null);
  const chartInstanceRef = useRef<echarts.ECharts | null>(null);

  // 获取当前主题
  const getCurrentTheme = useCallback((): EChartsTheme | undefined => {
    // 如果是对象类型，直接返回主题对象
    if (typeof theme === "object") {
      return theme;
    }

    // 如果是字符串类型
    if (typeof theme === "string") {
      if (theme === "auto") {
        // 检测系统暗黑模式或 HTML class
        return document.documentElement.classList.contains("dark") ||
          document.documentElement.getAttribute("data-color-scheme") ===
            "dark" ||
          window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : undefined;
      }
      return theme === "dark" ? "dark" : theme === "light" ? undefined : theme;
    }

    return undefined;
  }, [theme]);

  // 注册事件监听器
  const registerEvents = useCallback(() => {
    if (!chartInstanceRef.current || !onEvents) return;

    Object.entries(onEvents).forEach(([eventName, handler]: any) => {
      chartInstanceRef.current?.on(eventName, handler);
    });
  }, [onEvents]);

  // 清除事件监听器
  const unregisterEvents = useCallback(() => {
    if (!chartInstanceRef.current || !onEvents) return;

    Object.entries(onEvents).forEach(([eventName, handler]: any) => {
      chartInstanceRef.current?.off(eventName, handler);
    });
  }, [onEvents]);

  // 销毁echarts
  const destroyEchart = useCallback(() => {
    if (chartInstanceRef.current) {
      try {
        unregisterEvents();
        chartInstanceRef.current.dispose();
      } catch (error) {
        console.warn("Error disposing chart:", error);
      } finally {
        chartInstanceRef.current = null;
      }
    }
  }, [unregisterEvents]);

  // 清理所有定时器
  const clearAllTimers = useCallback(() => {
    if (autoTooltipTime.current) {
      clearInterval(autoTooltipTime.current);
      autoTooltipTime.current = null;
    }
    if (autoRenderTime.current) {
      clearInterval(autoRenderTime.current);
      autoRenderTime.current = null;
    }
    if (autoHighlightTime.current) {
      clearInterval(autoHighlightTime.current);
      autoHighlightTime.current = null;
    }
  }, []);

  const renderChart = useCallback(() => {
    if (!main.current) return;

    try {
      if (!chartInstanceRef.current) {
        // 使用主题和svg绘制
        const currentTheme = getCurrentTheme();
        chartInstanceRef.current = echarts.init(main.current, currentTheme, {
          renderer: "svg",
          devicePixelRatio: window.devicePixelRatio || 1,
        });
      }

      if (chartInstanceRef.current) {
        // 默认设置透明背景，适合数据大屏显示背景图片
        const finalOption = {
          backgroundColor: "transparent",
          ...option,
        };

        // 设置选项，支持合并策略
        chartInstanceRef.current.setOption(finalOption, {
          notMerge,
          replaceMerge,
        });

        // 注册事件
        registerEvents();
      }
    } catch (error) {
      console.error("Error rendering chart:", error);
    }
  }, [option, getCurrentTheme, notMerge, replaceMerge, registerEvents]);

  // 获取数据长度的安全方法 - 支持多系列
  const getDataInfo = useMemo(() => {
    const series = option.series;
    if (!Array.isArray(series) || series.length === 0) {
      return { maxLength: 0, seriesCount: 0 };
    }

    // 获取所有系列中最长的数据长度
    const maxLength = Math.max(
      ...series.map((s) => (Array.isArray(s.data) ? s.data.length : 0))
    );

    return { maxLength, seriesCount: series.length };
  }, [option.series]);

  // tooltip出现 - 支持多系列
  const dispatchTooltipAction = useCallback(() => {
    const { maxLength, seriesCount } = getDataInfo;
    if (maxLength === 0 || !chartInstanceRef.current) return;

    try {
      // 对所有系列显示 tooltip
      for (let seriesIndex = 0; seriesIndex < seriesCount; seriesIndex++) {
        chartInstanceRef.current.dispatchAction({
          type: "showTip",
          seriesIndex,
          dataIndex: indexRef.current,
        });
      }

      if (indexRef.current < maxLength - 1) {
        indexRef.current += 1;
      } else {
        indexRef.current = 0;
      }
    } catch (error) {
      console.warn("Error dispatching tooltip action:", error);
    }
  }, [getDataInfo]);

  // 清除高亮 - 支持多系列
  const clearHighlight = useCallback(() => {
    const { maxLength, seriesCount } = getDataInfo;
    if (maxLength === 0 || !chartInstanceRef.current) return;

    try {
      const targetIndex =
        indexRef.current - 1 >= 0 ? indexRef.current - 1 : maxLength - 1;

      // 对所有系列清除高亮
      for (let seriesIndex = 0; seriesIndex < seriesCount; seriesIndex++) {
        chartInstanceRef.current.dispatchAction({
          type: "downplay",
          seriesIndex,
          dataIndex: targetIndex,
        });
      }
    } catch (error) {
      console.warn("Error clearing highlight:", error);
    }
  }, [getDataInfo]);

  // 高亮下一个数据点 - 支持多系列
  const highlightNext = useCallback(() => {
    const { maxLength, seriesCount } = getDataInfo;
    if (maxLength === 0 || !chartInstanceRef.current) return;

    try {
      clearHighlight();

      // 对所有系列进行高亮
      for (let seriesIndex = 0; seriesIndex < seriesCount; seriesIndex++) {
        chartInstanceRef.current.dispatchAction({
          type: "highlight",
          seriesIndex,
          dataIndex: indexRef.current,
        });
      }

      if (indexRef.current < maxLength - 1) {
        indexRef.current += 1;
      } else {
        indexRef.current = 0;
      }
    } catch (error) {
      console.warn("Error highlighting next:", error);
    }
  }, [clearHighlight, getDataInfo]);

  const setAutoRenderTime = useCallback(() => {
    if (autoRenderTime.current) {
      clearInterval(autoRenderTime.current);
      autoRenderTime.current = null;
    }
    // 每隔 x 秒，重新加载 Echarts 组件
    autoRenderTime.current = setInterval(() => {
      clearAllTimers();
      renderChart();
    }, autoRenderMs);
  }, [autoRenderMs, renderChart, clearAllTimers]);

  const setAutoTooltipTime = useCallback(() => {
    if (autoTooltipTime.current) {
      clearInterval(autoTooltipTime.current);
      autoTooltipTime.current = null;
    }
    clearHighlight();
    dispatchTooltipAction();

    autoTooltipTime.current = setInterval(() => {
      dispatchTooltipAction();
    }, autoTooltipMs);
  }, [autoTooltipMs, clearHighlight, dispatchTooltipAction]);

  const setAutoHighlightTime = useCallback(() => {
    if (autoHighlightTime.current) {
      clearInterval(autoHighlightTime.current);
      autoHighlightTime.current = null;
    }
    highlightNext();
    autoHighlightTime.current = setInterval(() => {
      highlightNext();
    }, autoHighlightMs);
  }, [autoHighlightMs, highlightNext]);

  // 移入移出加载动画
  const onMouseOver = useCallback(() => {
    clearAllTimers();
    clearHighlight();
  }, [clearAllTimers, clearHighlight]);

  const onMouseLeave = useCallback(() => {
    if (autoRender) {
      setAutoRenderTime();
    }
    if (autoTooltip) {
      setAutoTooltipTime();
    }
    if (autoHighlight) {
      setAutoHighlightTime();
    }
  }, [
    autoRender,
    autoTooltip,
    autoHighlight,
    setAutoRenderTime,
    setAutoTooltipTime,
    setAutoHighlightTime,
  ]);

  // 初始化和清理效果
  useEffect(() => {
    renderChart();
    return () => {
      clearAllTimers();
      destroyEchart();
    };
  }, [renderChart, clearAllTimers, destroyEchart]);

  // 自动功能初始化
  useEffect(() => {
    if (autoRender) {
      setAutoRenderTime();
    }
    if (autoHighlight) {
      setAutoHighlightTime();
    }
    if (autoTooltip) {
      setAutoTooltipTime();
    }

    return () => {
      clearAllTimers();
    };
  }, [
    autoRender,
    autoHighlight,
    autoTooltip,
    setAutoRenderTime,
    setAutoHighlightTime,
    setAutoTooltipTime,
    clearAllTimers,
  ]);

  const resize = useCallback(() => {
    chartInstanceRef.current?.resize();
  }, []);

  // 使用 ResizeObserver 替代 window.resize 以监听容器尺寸变化
  useEffect(() => {
    if (!main.current) return;

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });

    resizeObserver.observe(main.current);

    // 也保留 window resize 监听作为备用
    window.addEventListener("resize", resize);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [resize]);

  // 主题变化时重新渲染图表
  useEffect(() => {
    if (chartInstanceRef.current) {
      // 主题变化时重新初始化图表以应用新主题
      destroyEchart();
      renderChart();
    }
  }, [theme]);

  // 独立处理 loading 状态变化
  useEffect(() => {
    if (!chartInstanceRef.current) return;

    try {
      if (loading) {
        chartInstanceRef.current.showLoading("default", loadingOption);
      } else {
        chartInstanceRef.current.hideLoading();
      }
    } catch (error) {
      console.warn("Error handling loading state:", error);
    }
  }, [loading, loadingOption]);

  useImperativeHandle(ref, () => {
    return {
      getChartInstance: () => {
        return chartInstanceRef;
      },
    };
  }, []);

  return (
    <div
      style={{ height, width, backgroundColor: "transparent" }}
      ref={main}
      onMouseEnter={onMouseOver}
      onMouseLeave={onMouseLeave}
    />
  );
};

export default forwardRef<ChartsRef | any, ChartsProps | any>(Charts);
