"use client";

import { useRouter } from "next/navigation";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Button,
  OutlinedInput,
  FormControl,
  FormLabel,
  IconButton,
  AppBar,
  Toolbar,
  Card,
  CardContent,
  Chip,
  Radio,
  RadioGroup,
  FormControlLabel,
  Slider,
} from "@mui/material";
import { 
  ArrowBack, 
  FitnessCenter, 
  TrendingUp, 
  TrendingFlat, 
  TrendingDown,
  LocalFireDepartment,
} from "@mui/icons-material";
import { useState } from "react";

export default function GoalsPage() {
  const router = useRouter();
  
  const [goals, setGoals] = useState({
    objective: "maintain", // maintain, lose, gain
    targetWeight: 65,
    targetDate: "",
    dailyCalories: 2000,
    activityLevel: "moderate",
    macros: {
      protein: 25,
      carbs: 50,
      fat: 25,
    }
  });

  const objectiveOptions = [
    {
      value: "lose",
      title: "减脂瘦身",
      subtitle: "创造热量缺口，健康减重",
      icon: TrendingDown,
      color: "success.main",
      bgColor: "success.light"
    },
    {
      value: "maintain",
      title: "维持体重",
      subtitle: "保持当前体重，健康饮食",
      icon: TrendingFlat,
      color: "primary.main",
      bgColor: "primary.light"
    },
    {
      value: "gain",
      title: "增肌增重",
      subtitle: "创造热量盈余，增加肌肉",
      icon: TrendingUp,
      color: "warning.main",
      bgColor: "warning.light"
    }
  ];

  const activityLevels = [
    { value: "sedentary", label: "久坐不动", desc: "办公室工作，很少运动" },
    { value: "light", label: "轻度活动", desc: "偶尔散步或轻松运动" },
    { value: "moderate", label: "中度活动", desc: "每周运动3-4次" },
    { value: "active", label: "高度活动", desc: "每天都有运动" },
    { value: "very-active", label: "极高活动", desc: "高强度训练或体力工作" }
  ];

  const handleSave = () => {
    console.log("保存饮食目标:", goals);
    router.back();
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
      {/* 顶部导航栏 */}
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar>
          <IconButton
            edge="start"
            onClick={() => router.back()}
            sx={{ mr: 2 }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            饮食目标设定
          </Typography>
          <Button variant="contained" onClick={handleSave}>
            保存
          </Button>
        </Toolbar>
      </AppBar>

      <Stack spacing={3} sx={{ p: 3 }}>
        {/* 目标选择 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 3 }}>
            你的目标是什么？
          </Typography>
          
          <Stack spacing={2}>
            {objectiveOptions.map((option) => (
              <Card
                key={option.value}
                sx={{
                  cursor: "pointer",
                  border: goals.objective === option.value ? 2 : 1,
                  borderColor: goals.objective === option.value ? option.color : "divider",
                  backgroundColor: goals.objective === option.value ? option.bgColor : "background.paper",
                  "&:hover": {
                    borderColor: option.color,
                    backgroundColor: option.bgColor,
                  },
                  transition: "all 0.2s",
                  opacity: goals.objective === option.value ? 1 : 0.7,
                }}
                onClick={() => setGoals({ ...goals, objective: option.value })}
              >
                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: option.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                      }}
                    >
                      <option.icon />
                    </Box>
                    <Stack flex={1}>
                      <Typography variant="h6" fontWeight={600}>
                        {option.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {option.subtitle}
                      </Typography>
                    </Stack>
                    {goals.objective === option.value && (
                      <Chip label="已选择" size="small" color="primary" />
                    )}
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Paper>

        {/* 目标体重 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Stack spacing={3}>
            <Typography variant="subtitle1" fontWeight={600}>
              目标体重
            </Typography>
            
            <Stack direction="row" spacing={2} alignItems="center">
              <FormControl sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: 1, fontWeight: 500 }}>目标体重 (kg)</FormLabel>
                <OutlinedInput
                  value={goals.targetWeight}
                  onChange={(e) => setGoals({ ...goals, targetWeight: Number(e.target.value) })}
                  size="small"
                  type="number"
                />
              </FormControl>
              
              <FormControl sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: 1, fontWeight: 500 }}>预计达成日期</FormLabel>
                <OutlinedInput
                  value={goals.targetDate}
                  onChange={(e) => setGoals({ ...goals, targetDate: e.target.value })}
                  size="small"
                  type="date"
                />
              </FormControl>
            </Stack>
          </Stack>
        </Paper>

        {/* 活动水平 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 3 }}>
            你的活动水平
          </Typography>
          
          <RadioGroup
            value={goals.activityLevel}
            onChange={(e) => setGoals({ ...goals, activityLevel: e.target.value })}
          >
            {activityLevels.map((level) => (
              <FormControlLabel
                key={level.value}
                value={level.value}
                control={<Radio />}
                label={
                  <Box>
                    <Typography variant="body1" fontWeight={500}>
                      {level.label}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {level.desc}
                    </Typography>
                  </Box>
                }
                sx={{ 
                  py: 1, 
                  alignItems: "flex-start",
                  "& .MuiRadio-root": { mt: -0.5 }
                }}
              />
            ))}
          </RadioGroup>
        </Paper>

        {/* 每日热量目标 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Stack spacing={3}>
            <Typography variant="subtitle1" fontWeight={600}>
              每日热量目标
            </Typography>
            
            <Box sx={{ px: 2 }}>
              <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
                <LocalFireDepartment color="primary" />
                <Typography variant="h4" fontWeight={600}>
                  {goals.dailyCalories}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  千卡/天
                </Typography>
              </Stack>
              
              <Slider
                value={goals.dailyCalories}
                onChange={(_, value) => setGoals({ ...goals, dailyCalories: value as number })}
                min={1200}
                max={3500}
                step={50}
                marks={[
                  { value: 1200, label: "1200" },
                  { value: 2000, label: "2000" },
                  { value: 2800, label: "2800" },
                  { value: 3500, label: "3500" },
                ]}
                sx={{ mt: 3 }}
              />
            </Box>
          </Stack>
        </Paper>

        {/* 营养素配比 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 3 }}>
            营养素配比
          </Typography>
          
          <Stack spacing={3}>
            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                <Typography variant="body2" fontWeight={500}>蛋白质</Typography>
                <Typography variant="body2" color="text.secondary">{goals.macros.protein}%</Typography>
              </Stack>
              <Slider
                value={goals.macros.protein}
                onChange={(_, value) => setGoals({
                  ...goals,
                  macros: { ...goals.macros, protein: value as number }
                })}
                min={10}
                max={50}
                step={5}
                color="success"
              />
            </Box>
            
            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                <Typography variant="body2" fontWeight={500}>碳水化合物</Typography>
                <Typography variant="body2" color="text.secondary">{goals.macros.carbs}%</Typography>
              </Stack>
              <Slider
                value={goals.macros.carbs}
                onChange={(_, value) => setGoals({
                  ...goals,
                  macros: { ...goals.macros, carbs: value as number }
                })}
                min={20}
                max={70}
                step={5}
                color="primary"
              />
            </Box>
            
            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                <Typography variant="body2" fontWeight={500}>脂肪</Typography>
                <Typography variant="body2" color="text.secondary">{goals.macros.fat}%</Typography>
              </Stack>
              <Slider
                value={goals.macros.fat}
                onChange={(_, value) => setGoals({
                  ...goals,
                  macros: { ...goals.macros, fat: value as number }
                })}
                min={15}
                max={40}
                step={5}
                color="warning"
              />
            </Box>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}