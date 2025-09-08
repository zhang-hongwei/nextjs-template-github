"use client";

import React from "react";
import {
  Box,
  Paper,
  Typography,
  Divider,
  Button,
  Stack,
  Grid,
} from "@mui/material";
import StatusDot from "../StatusDot";
import StatusTag from "../StatusTag";
import DonutChart from "../charts/components/donut";
import { DynamicForm, FieldConfig } from "../form";
import { z } from "zod";

interface FormData {
  name: string;
  email: string;
  status?: string;
  isVip: boolean;
}

interface ChartDataItem {
  name: string;
  value: number;
  color: string;
}

interface ExampleComponentProps {
  className?: string;
}

const ExampleComponent: React.FC<ExampleComponentProps> = ({ 
  className 
}) => {
  // 表单配置示例
  const basicFormConfig: FieldConfig[] = [
    {
      name: "name",
      label: "姓名",
      type: "text",
      colSpan: 1,
      required: true,
      placeholder: "请输入姓名",
    },
    {
      name: "email",
      label: "邮箱",
      type: "text",
      colSpan: 1,
      required: true,
      placeholder: "请输入邮箱",
    },
    {
      name: "status",
      label: "状态",
      type: "select",
      colSpan: 1,
      options: [
        { label: "激活", value: "active" },
        { label: "禁用", value: "inactive" },
      ],
    },
    {
      name: "isVip",
      label: "VIP用户",
      type: "switch",
      colSpan: 1,
      defaultValue: false,
    },
  ];

  // 表单验证规则
  const formSchema = z.object({
    name: z.string().min(1, "姓名不能为空"),
    email: z
      .string()
      .min(1, "邮箱不能为空")
      .refine((val) => /\S+@\S+\.\S+/.test(val), {
        message: "请输入有效邮箱",
      }),
    status: z.string().optional(),
    isVip: z.boolean().default(false),
  });

  // 图表数据
  const chartData: ChartDataItem[] = [
    { name: "直接访问", value: 335, color: "#00D4FF" },
    { name: "邮件营销", value: 310, color: "#FF6B6B" },
    { name: "联盟广告", value: 234, color: "#4ECDC4" },
    { name: "视频广告", value: 135, color: "#45B7D1" },
    { name: "搜索引擎", value: 1548, color: "#F9CA24" },
  ];

  const handleFormSubmit = (data: FormData) => {
    console.log("表单提交数据:", data);
    alert(`提交成功: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <Box 
      className={className}
      sx={{ p: 3, maxWidth: 1200, margin: "0 auto" }}
    >
      <Typography variant="h4" gutterBottom>
        常用组件示例展示
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
        这里展示了项目中常用组件的使用方法和效果
      </Typography>

      <Grid container spacing={3}>
        {/* StatusDot 状态点组件 */}
        <Grid size={{ xs: 12 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              StatusDot - 状态指示点
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              用于显示状态信息，支持自定义颜色和大小
            </Typography>
            <Stack direction="row" spacing={3} flexWrap="wrap" gap={2}>
              <StatusDot
                label="在线"
                colorToken="success.main"
                sizeToken="sm"
              />
              <StatusDot label="离线" colorToken="error.main" sizeToken="md" />
              <StatusDot label="忙碌" color="#ffb242" sizeToken="xs" />
              <StatusDot label="默认" />
            </Stack>
          </Paper>
        </Grid>

        {/* StatusTag 状态标签组件 */}
        <Grid size={{ xs: 12 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              StatusTag - 状态标签
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              用于显示状态标签，支持多种预定义样式和尺寸
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap" gap={2}>
              <StatusTag content="成功" variant="success" />
              <StatusTag content="警告" variant="warning" />
              <StatusTag content="危险" variant="danger" />
              <StatusTag content="信息" variant="info" />
              <StatusTag content="默认" variant="default" />
              <StatusTag content="小尺寸" variant="success" size="small" />
            </Stack>
          </Paper>
        </Grid>

        {/* DonutChart 环形图组件 */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              DonutChart - 环形图表
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              基于ECharts的环形图组件，支持自定义颜色和标签
            </Typography>
            <Box sx={{ height: 300 }}>
              <DonutChart
                data={chartData}
                centerText="2562"
                centerSubText="总访问量"
                showLabel={true}
                theme="auto"
              />
            </Box>
          </Paper>
        </Grid>

        {/* 简单展示图表 */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              DonutChart - 简洁模式
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              不显示标签的简洁模式
            </Typography>
            <Box sx={{ height: 300 }}>
              <DonutChart
                data={chartData.slice(0, 3)}
                centerText="42%"
                centerSubText="完成率"
                showLabel={false}
                radius={["50%", "70%"]}
              />
            </Box>
          </Paper>
        </Grid>

        {/* DynamicForm 动态表单组件 */}
        <Grid size={{ xs: 12 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              DynamicForm - 动态表单
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              支持多种表单控件类型，自动布局和验证
            </Typography>
            <Box sx={{ mt: 2 }}>
              <DynamicForm
                fields={basicFormConfig}
                schema={formSchema}
                onSubmit={handleFormSubmit}
                columns={2}
                spacing={3}
                defaultValues={{
                  status: "active",
                  isVip: false,
                }}
              />
            </Box>
          </Paper>
        </Grid>

        {/* 组合使用示例 */}
        <Grid size={{ xs: 12 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              组合使用示例
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              多个组件组合使用的实际场景
            </Typography>
            <Divider sx={{ my: 2 }} />

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, md: 4 }}>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    系统状态
                  </Typography>
                  <Stack spacing={1}>
                    <StatusDot label="服务器状态" colorToken="success.main" />
                    <StatusDot label="数据库连接" colorToken="success.main" />
                    <StatusDot label="缓存服务" colorToken="warning.main" />
                  </Stack>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    任务状态
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                    <StatusTag
                      content="已完成"
                      variant="success"
                      size="small"
                    />
                    <StatusTag
                      content="进行中"
                      variant="warning"
                      size="small"
                    />
                    <StatusTag content="已失败" variant="danger" size="small" />
                  </Stack>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    快速操作
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <Button variant="outlined" size="small">
                      刷新
                    </Button>
                    <Button variant="contained" size="small">
                      查看详情
                    </Button>
                  </Stack>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ExampleComponent;
