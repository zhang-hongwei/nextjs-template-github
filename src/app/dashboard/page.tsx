"use client";

import React, { useState, useMemo } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Box,
  Stack,
  Chip,
  IconButton,
  Button,
  Paper,
  Avatar,
  LinearProgress,
} from "@mui/material";
import {
  TrendingUp,
  TrendingDown,
  People,
  ShoppingCart,
  AttachMoney,
  Visibility,
  Refresh,
  Download,
  Settings,
} from "@mui/icons-material";
import DonutChart from "@/components/charts/components/donut";
import GaugeChart from "@/components/charts/components/gauge";

interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  icon: React.ReactNode;
  color: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, icon, color }) => (
  <Card sx={{ height: "100%" }}>
    <CardContent>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
        <Avatar sx={{ bgcolor: `${color}.main`, width: 48, height: 48 }}>
          {icon}
        </Avatar>
        <Chip 
          label={`${change > 0 ? '+' : ''}${change}%`}
          color={change > 0 ? "success" : "error"}
          size="small"
          icon={change > 0 ? <TrendingUp /> : <TrendingDown />}
        />
      </Stack>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        {value}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {title}
      </Typography>
    </CardContent>
  </Card>
);

export default function DashboardPage() {
  const [refreshing, setRefreshing] = useState(false);

  // 模拟数据刷新
  const handleRefresh = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRefreshing(false);
  };

  // 关键指标数据
  const metrics = useMemo(() => [
    {
      title: "总用户数",
      value: "15,847",
      change: 12.5,
      icon: <People />,
      color: "primary",
    },
    {
      title: "总销售额",
      value: "¥2,847,329",
      change: 8.2,
      icon: <AttachMoney />,
      color: "success",
    },
    {
      title: "订单数量",
      value: "1,234",
      change: -2.3,
      icon: <ShoppingCart />,
      color: "warning",
    },
    {
      title: "页面访问",
      value: "89,456",
      change: 15.8,
      icon: <Visibility />,
      color: "info",
    },
  ], []);

  // 销售数据
  const salesData = useMemo(() => [
    { name: "电子产品", value: 45, color: "#1976d2" },
    { name: "服装鞋包", value: 28, color: "#2e7d32" },
    { name: "家居用品", value: 15, color: "#ed6c02" },
    { name: "图书文具", value: 8, color: "#d32f2f" },
    { name: "其他", value: 4, color: "#9c27b0" },
  ], []);

  // 用户来源数据
  const userSourceData = useMemo(() => [
    { name: "直接访问", value: 35 },
    { name: "搜索引擎", value: 30 },
    { name: "社交媒体", value: 20 },
    { name: "邮件营销", value: 10 },
    { name: "其他渠道", value: 5 },
  ], []);

  // 地区销售数据
  const regionData = useMemo(() => [
    { name: "华东", value: 142, color: "#1976d2" },
    { name: "华南", value: 128, color: "#2e7d32" },
    { name: "华北", value: 95, color: "#ed6c02" },
    { name: "华中", value: 78, color: "#d32f2f" },
    { name: "西南", value: 65, color: "#9c27b0" },
    { name: "东北", value: 43, color: "#795548" },
    { name: "西北", value: 38, color: "#607d8b" },
  ], []);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* 头部区域 */}
      <Stack 
        direction="row" 
        justifyContent="space-between" 
        alignItems="center" 
        sx={{ mb: 4 }}
      >
        <Box>
          <Typography variant="h3" component="h1" gutterBottom>
            数据仪表板
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            实时业务数据概览和分析
          </Typography>
        </Box>
        
        <Stack direction="row" spacing={1}>
          <IconButton onClick={handleRefresh} disabled={refreshing}>
            <Refresh />
          </IconButton>
          <IconButton>
            <Download />
          </IconButton>
          <IconButton>
            <Settings />
          </IconButton>
        </Stack>
      </Stack>

      {/* 关键指标卡片 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {metrics.map((metric, index) => (
          <Grid key={index} size={{ xs: 12, sm: 6, md: 3 }}>
            <MetricCard {...metric} />
          </Grid>
        ))}
      </Grid>

      {/* 图表区域 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* 销售分布饼图 */}
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h6">
                  销售分布
                </Typography>
                <Chip label="今日" size="small" variant="outlined" />
              </Stack>
              <Box sx={{ height: 300 }}>
                <DonutChart
                  data={salesData}
                  centerText="总计"
                  centerSubText="¥284万"
                  showLabel={true}
                  theme="light"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* 用户来源圆环图 */}
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h6">
                  用户来源
                </Typography>
                <Chip label="本月" size="small" variant="outlined" />
              </Stack>
              <Box sx={{ height: 300 }}>
                <DonutChart
                  data={userSourceData}
                  centerText="8.9万"
                  centerSubText="总访客"
                  radius={["40%", "70%"]}
                  showLabel={false}
                  theme="light"
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* 服务器性能仪表盘 */}
        <Grid size={{ xs: 12, md: 6, lg: 4 }}>
          <Card sx={{ height: 400 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                服务器性能
              </Typography>
              <Stack spacing={3}>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    CPU 使用率
                  </Typography>
                  <Box sx={{ height: 100 }}>
                    <GaugeChart
                      value={68}
                      max={100}
                      unit="%"
                      color={["#00d4ff", "#ff6b6b"]}
                      theme="light"
                    />
                  </Box>
                </Box>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    内存使用: 75%
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={75} 
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
                <Box>
                  <Typography variant="subtitle2" gutterBottom>
                    磁盘使用: 45%
                  </Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={45} 
                    color="success"
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 地区销售和实时数据 */}
      <Grid container spacing={3}>
        {/* 地区销售排行 */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ height: 420 }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                <Typography variant="h6">
                  地区销售排行
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Button size="small" variant="outlined">今日</Button>
                  <Button size="small">本周</Button>
                  <Button size="small">本月</Button>
                </Stack>
              </Stack>
              
              <Box sx={{ height: 320 }}>
                <DonutChart
                  data={regionData}
                  showLabel={true}
                  theme="light"
                  radius={["20%", "80%"]}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* 实时数据面板 */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ height: 420 }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 3 }}>
                实时数据
              </Typography>
              
              <Stack spacing={3}>
                {/* 在线用户数 */}
                <Paper 
                  variant="outlined" 
                  sx={{ p: 2, bgcolor: "primary.50" }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        在线用户
                      </Typography>
                      <Typography variant="h5" fontWeight="bold" color="primary.main">
                        1,847
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: "primary.main" }}>
                      <People />
                    </Avatar>
                  </Stack>
                </Paper>

                {/* 今日订单 */}
                <Paper 
                  variant="outlined" 
                  sx={{ p: 2, bgcolor: "success.50" }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        今日订单
                      </Typography>
                      <Typography variant="h5" fontWeight="bold" color="success.main">
                        432
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: "success.main" }}>
                      <ShoppingCart />
                    </Avatar>
                  </Stack>
                </Paper>

                {/* 实时收入 */}
                <Paper 
                  variant="outlined" 
                  sx={{ p: 2, bgcolor: "warning.50" }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        实时收入
                      </Typography>
                      <Typography variant="h5" fontWeight="bold" color="warning.main">
                        ¥87,432
                      </Typography>
                    </Box>
                    <Avatar sx={{ bgcolor: "warning.main" }}>
                      <AttachMoney />
                    </Avatar>
                  </Stack>
                </Paper>

                {/* 系统状态 */}
                <Paper 
                  variant="outlined" 
                  sx={{ p: 2 }}
                >
                  <Typography variant="subtitle2" sx={{ mb: 2 }}>
                    系统状态
                  </Typography>
                  <Stack spacing={2}>
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="caption">API响应时间</Typography>
                        <Typography variant="caption" color="success.main">120ms</Typography>
                      </Stack>
                      <LinearProgress 
                        variant="determinate" 
                        value={15} 
                        color="success"
                        sx={{ height: 4 }}
                      />
                    </Box>
                    <Box>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.5 }}>
                        <Typography variant="caption">数据库连接</Typography>
                        <Typography variant="caption" color="info.main">正常</Typography>
                      </Stack>
                      <LinearProgress 
                        variant="determinate" 
                        value={100} 
                        color="info"
                        sx={{ height: 4 }}
                      />
                    </Box>
                  </Stack>
                </Paper>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 页脚信息 */}
      <Box sx={{ mt: 4, py: 2 }}>
        <Typography variant="body2" color="text.secondary" align="center">
          数据更新时间: {new Date().toLocaleString('zh-CN')} | 
          自动刷新: 每30秒 | 
          数据来源: 实时业务系统
        </Typography>
      </Box>
    </Container>
  );
}