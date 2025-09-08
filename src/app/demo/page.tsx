"use client";

import React, { useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Divider,
  Stack,
} from "@mui/material";
import StatusTag from "@/components/StatusTag";
import StatusDot from "@/components/StatusDot";
import DonutChart from "@/components/charts/components/donut";
import { FormExample } from "@/components/form/example";

export default function DemoPage() {
  const [taskData] = useState([
    { name: "已完成", value: 45, color: "#5a83fe" },
    { name: "进行中", value: 30, color: "#ffb242" },
    { name: "待开始", value: 15, color: "#4096ff" },
    { name: "已暂停", value: 10, color: "#999999" },
  ]);

  const [projectData] = useState([
    { name: "前端开发", value: 40 },
    { name: "后端开发", value: 35 },
    { name: "测试", value: 15 },
    { name: "部署", value: 10 },
  ]);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" component="h1" gutterBottom>
          组件展示中心
        </Typography>
        <Typography variant="h6" color="text.secondary">
          项目中各种UI组件的使用示例和最佳实践
        </Typography>
      </Box>

      {/* StatusTag 展示区域 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom color="primary">
            StatusTag 状态标签
          </Typography>
          <Typography variant="body2" color="text.secondary" >
            用于展示各种状态信息，支持多种颜色主题和尺寸设置
          </Typography>

          <Grid container spacing={4}>
            <Grid xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                状态类型
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                <StatusTag content="成功状态" variant="success" />
                <StatusTag content="警告状态" variant="warning" />
                <StatusTag content="错误状态" variant="danger" />
                <StatusTag content="信息状态" variant="info" />
                <StatusTag content="默认状态" variant="default" />
              </Stack>
            </Grid>
            
            <Grid xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                尺寸对比
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <StatusTag content="小号" variant="success" size="small" />
                <StatusTag content="标准" variant="success" size="default" />
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* StatusDot 展示区域 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom color="primary">
            StatusDot 状态指示器
          </Typography>
          <Typography variant="body2" color="text.secondary" >
            带有圆点指示器的文本标签，适合显示实时状态信息
          </Typography>

          <Grid container spacing={4}>
            <Grid xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                系统状态监控
              </Typography>
              <Stack spacing={1.5}>
                <StatusDot label="服务器运行正常" colorToken="success.main" />
                <StatusDot label="数据库连接中" colorToken="warning.main" />
                <StatusDot label="缓存服务离线" colorToken="error.main" />
                <StatusDot label="备份任务执行中" colorToken="info.main" />
              </Stack>
            </Grid>
            
            <Grid xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                不同尺寸
              </Typography>
              <Stack spacing={1.5}>
                <StatusDot label="超小指示器" colorToken="primary.main" sizeToken="xs" />
                <StatusDot label="小型指示器" colorToken="primary.main" sizeToken="sm" />
                <StatusDot label="中型指示器" colorToken="primary.main" sizeToken="md" />
              </Stack>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* 图表展示区域 */}
      <Grid container spacing={4} sx={{ mb: 4 }}>
        <Grid xs={12} md={6}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h5" gutterBottom color="primary">
                任务状态分析
              </Typography>
              <Typography variant="body2" color="text.secondary" >
                团队任务完成情况的可视化展示
              </Typography>
              <Box sx={{ height: 350 }}>
                <DonutChart
                  data={taskData}
                  centerText="100"
                  centerSubText="总任务"
                  showLabel={true}
                  theme="light"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid xs={12} md={6}>
          <Card sx={{ height: "100%" }}>
            <CardContent>
              <Typography variant="h5" gutterBottom color="primary">
                项目进度分布
              </Typography>
              <Typography variant="body2" color="text.secondary" >
                各开发阶段的工作量分配
              </Typography>
              <Box sx={{ height: 350 }}>
                <DonutChart
                  data={projectData}
                  centerText="4"
                  centerSubText="阶段"
                  radius={["30%", "60%"]}
                  showLabel={false}
                  theme="light"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 实际应用场景 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom color="primary">
            实际应用场景
          </Typography>
          <Typography variant="body2" color="text.secondary" >
            组件在真实项目中的组合使用示例
          </Typography>

          <Grid container spacing={3}>
            <Grid xs={12} md={4}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h6">用户管理模块</Typography>
                    <StatusTag content="运行中" variant="success" size="small" />
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <Stack spacing={1}>
                    <StatusDot label="活跃用户: 2,341" colorToken="success.main" sizeToken="sm" />
                    <StatusDot label="新注册: 89" colorToken="info.main" sizeToken="sm" />
                    <StatusDot label="待审核: 12" colorToken="warning.main" sizeToken="sm" />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid xs={12} md={4}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h6">订单处理中心</Typography>
                    <StatusTag content="繁忙" variant="warning" size="small" />
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <Stack spacing={1}>
                    <StatusDot label="今日订单: 456" colorToken="primary.main" sizeToken="sm" />
                    <StatusDot label="待处理: 23" colorToken="warning.main" sizeToken="sm" />
                    <StatusDot label="已完成: 433" colorToken="success.main" sizeToken="sm" />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid xs={12} md={4}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardContent>
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h6">系统监控</Typography>
                    <StatusTag content="正常" variant="success" size="small" />
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <Stack spacing={1}>
                    <StatusDot label="CPU使用率: 45%" colorToken="success.main" sizeToken="sm" />
                    <StatusDot label="内存使用: 67%" colorToken="warning.main" sizeToken="sm" />
                    <StatusDot label="磁盘空间: 23%" colorToken="success.main" sizeToken="sm" />
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* 动态表单展示 */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom color="primary">
            DynamicForm 动态表单系统
          </Typography>
          <Typography variant="body2" color="text.secondary" >
            支持字段联动、条件显示、数据验证的高级表单组件
          </Typography>
          <FormExample />
        </CardContent>
      </Card>

      {/* 代码示例 */}
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom color="primary">
            快速上手
          </Typography>
          <Grid container spacing={4}>
            <Grid xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                StatusTag 基础用法
              </Typography>
              <Box 
                component="pre" 
                sx={{ 
                  bgcolor: "grey.50", 
                  p: 2, 
                  borderRadius: 1, 
                  overflow: "auto",
                  fontSize: "0.875rem",
                  border: "1px solid",
                  borderColor: "grey.200"
                }}
              >
{`import StatusTag from "@/components/StatusTag";

<StatusTag 
  content="审核通过" 
  variant="success" 
  size="default" 
/>`}
              </Box>
            </Grid>

            <Grid xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                StatusDot 基础用法
              </Typography>
              <Box 
                component="pre" 
                sx={{ 
                  bgcolor: "grey.50", 
                  p: 2, 
                  borderRadius: 1, 
                  overflow: "auto",
                  fontSize: "0.875rem",
                  border: "1px solid",
                  borderColor: "grey.200"
                }}
              >
{`import StatusDot from "@/components/StatusDot";

<StatusDot 
  label="服务运行中" 
  colorToken="success.main"
  sizeToken="sm" 
/>`}
              </Box>
            </Grid>
          </Grid>

          <Box mt={4}>
            <Typography variant="h6" gutterBottom>
              DonutChart 图表用法
            </Typography>
            <Box 
              component="pre" 
              sx={{ 
                bgcolor: "grey.50", 
                p: 2, 
                borderRadius: 1, 
                overflow: "auto",
                fontSize: "0.875rem",
                border: "1px solid",
                borderColor: "grey.200"
              }}
            >
{`import DonutChart from "@/components/charts/components/donut";

const data = [
  { name: "已完成", value: 45, color: "#5a83fe" },
  { name: "进行中", value: 30, color: "#ffb242" },
];

<DonutChart 
  data={data}
  centerText="75"
  centerSubText="总数"
  showLabel={true}
  theme="light"
/>`}
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
}