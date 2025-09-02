"use client";

import React, { forwardRef, ForwardedRef } from "react";
import Charts from "./base";
import * as echarts from "echarts";

interface DonutChartProps {
  data: Array<{
    name: string;
    value: number;
    color?: string;
  }>;
  title?: string;
  centerText?: string;
  centerSubText?: string;
  width?: string | number;
  height?: string | number;
  radius?: [string, string];
  colors?: string[];
  showLabel?: boolean;
  showLegend?: boolean;
  legendPosition?: "top" | "bottom" | "left" | "right";
  onEvents?: {
    [eventName: string]: (params: any) => void;
  };
  theme?: "light" | "dark" | "auto";
}

const DonutChart = forwardRef<any, DonutChartProps>(
  (
    {
      data = [],
      title,
      centerText,
      centerSubText,
      width = "100%",
      height = "100%",
      radius = ["40%", "65%"],
      colors,
      showLabel = true,
      showLegend = false,
      legendPosition = "bottom",
      onEvents,
      theme = "auto",
    }: DonutChartProps,
    ref: ForwardedRef<any>
  ) => {
    const defaultColors = [
      "#00D4FF",
      "#FF6B6B",
      "#4ECDC4",
      "#45B7D1",
      "#F9CA24",
      "#F0932B",
      "#EB4D4B",
      "#6C5CE7",
      "#A29BFE",
      "#FD79A8",
    ];

    const option: echarts.EChartsOption = {
      backgroundColor: "transparent", // 显式设置透明背景
      title: title
        ? {
            text: title,
            left: "center",
            top: 20,
            textStyle: {
              color: theme === "dark" ? "#ffffff" : "#333333",
              fontSize: 16,
              fontWeight: "bolder" as const,
            },
          }
        : undefined,
      tooltip: {
        show: false,
      },
      legend: {
        show: false,
      },
      series: [
        {
          name: title || "数据",
          type: "pie",
          radius: radius,
          center: ["50%", "50%"],
          avoidLabelOverlap: false,
          label: showLabel
            ? {
                show: true,
                position: "outside",
                formatter: "{b}: {c}",
                color: theme === "dark" ? "#ffffff" : "#333333",
              }
            : {
                show: false,
              },
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              fontWeight: "bolder" as const,
            },
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: "rgba(0, 0, 0, 0.5)",
            },
          },
          labelLine: showLabel
            ? {
                show: true,
              }
            : {
                show: false,
              },
          data: data.map((item, index) => ({
            ...item,
            itemStyle: {
              color:
                item.color ||
                colors?.[index] ||
                defaultColors[index % defaultColors.length],
            },
          })),
        },
      ],
      graphic: centerText
        ? [
            {
              type: "text",
              left: "center",
              top: "35%", // 数字稍微上移
              style: {
                text: centerText,
                fill: theme === "dark" ? "#ffffff" : "#333333",
                fontSize: 18,
                fontWeight: "bolder" as const,
                textAlign: "center",
              },
            } as any,
            ...(centerSubText
              ? [
                  {
                    type: "text",
                    left: "center",
                    top: "60%", // 标签稍微下移
                    style: {
                      text: centerSubText,
                      fill: theme === "dark" ? "#cccccc" : "#666666",
                      fontSize: 12,
                      textAlign: "center",
                    },
                  } as any,
                ]
              : []),
          ]
        : undefined,
    };

    return (
      <Charts
        ref={ref}
        width={width}
        height={height}
        option={option}
        onEvents={onEvents}
        theme={theme}
      />
    );
  }
);

DonutChart.displayName = "DonutChart";

export default DonutChart;
