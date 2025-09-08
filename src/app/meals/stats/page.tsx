"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  LinearProgress,
  Stack,
  Card,
  CardContent,
  Grid,
  Button,
  OutlinedInput,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import {
  LocalFireDepartment,
  Egg,
  Grain,
  WaterDrop,
  TrendingUp,
  TrendingDown,
  Edit,
} from "@mui/icons-material";
import { useMealRecordsStore } from "@/store/mealRecords";
import Modal from "@/components/modal";
import Toast from "@/components/toast";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

const goalTypes = [
  { value: "lose_weight", label: "减脂", icon: TrendingDown },
  { value: "gain_muscle", label: "增肌", icon: TrendingUp },
  { value: "maintain", label: "维持", icon: Edit },
];

export default function StatsPage() {
  const {
    dailyStats,
    healthGoal,
    fetchDailyStats,
    fetchHealthGoal,
    updateHealthGoal,
  } = useMealRecordsStore();

  const [selectedDate] = useState(new Date());
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [goalForm, setGoalForm] = useState({
    goalType: "maintain",
    dailyCalories: "2000",
    dailyProtein: "50",
    dailyCarbs: "250",
    dailyFat: "65",
  });

  useEffect(() => {
    fetchDailyStats(selectedDate);
    fetchHealthGoal();
  }, [selectedDate, fetchDailyStats, fetchHealthGoal]);

  useEffect(() => {
    if (healthGoal) {
      setGoalForm({
        goalType: healthGoal.goalType,
        dailyCalories: healthGoal.dailyCalories,
        dailyProtein: healthGoal.dailyProtein,
        dailyCarbs: healthGoal.dailyCarbs,
        dailyFat: healthGoal.dailyFat,
      });
    }
  }, [healthGoal]);

  const calculateProgress = (current: string, target: string) => {
    const currentNum = parseFloat(current) || 0;
    const targetNum = parseFloat(target) || 1;
    return Math.min((currentNum / targetNum) * 100, 100);
  };

  const handleSaveGoal = async () => {
    try {
      await updateHealthGoal(goalForm);
      Toast.success("健康目标已更新");
      setGoalModalOpen(false);
    } catch (error) {
      Toast.error("更新失败，请重试");
    }
  };

  const nutritionItems = [
    {
      label: "热量",
      icon: LocalFireDepartment,
      color: "error.main",
      current: dailyStats?.totalCalories || "0",
      target: healthGoal?.dailyCalories || "2000",
      unit: "千卡",
    },
    {
      label: "蛋白质",
      icon: Egg,
      color: "success.main",
      current: dailyStats?.totalProtein || "0",
      target: healthGoal?.dailyProtein || "50",
      unit: "g",
    },
    {
      label: "碳水",
      icon: Grain,
      color: "warning.main",
      current: dailyStats?.totalCarbs || "0",
      target: healthGoal?.dailyCarbs || "250",
      unit: "g",
    },
    {
      label: "脂肪",
      icon: WaterDrop,
      color: "info.main",
      current: dailyStats?.totalFat || "0",
      target: healthGoal?.dailyFat || "65",
      unit: "g",
    },
  ];

  return (
    <Container maxWidth="sm" sx={{ pt: 2, pb: 2 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Typography variant="h5" fontWeight="bold">
          营养统计
        </Typography>
        <Button
          variant="outlined"
          startIcon={<Edit />}
          onClick={() => setGoalModalOpen(true)}
        >
          设置目标
        </Button>
      </Stack>

      {/* 今日统计 */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          今日摄入
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {format(selectedDate, "MM月dd日 EEEE", { locale: zhCN })}
        </Typography>

        <Stack spacing={2}>
          {nutritionItems.map((item) => {
            const progress = calculateProgress(item.current, item.target);
            const Icon = item.icon;

            return (
              <Box key={item.label}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 1 }}
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Icon sx={{ color: item.color, fontSize: 20 }} />
                    <Typography variant="body2">{item.label}</Typography>
                  </Stack>
                  <Typography variant="body2">
                    {item.current} / {item.target} {item.unit}
                  </Typography>
                </Stack>
                <LinearProgress
                  variant="determinate"
                  value={progress}
                  sx={{
                    height: 8,
                    borderRadius: 1,
                    bgcolor: "action.hover",
                    "& .MuiLinearProgress-bar": {
                      bgcolor: item.color,
                    },
                  }}
                />
              </Box>
            );
          })}
        </Stack>

        <Box sx={{ mt: 3, textAlign: "center" }}>
          <Typography variant="h4" fontWeight="bold">
            {dailyStats?.mealCount || 0}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            餐次记录
          </Typography>
        </Box>
      </Paper>

      {/* 健康目标 */}
      {healthGoal && (
        <Paper sx={{ p: 2, mb: 3 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            健康目标
          </Typography>
          <Grid container spacing={2}>
            <Grid size={12}>
              <Card variant="outlined">
                <CardContent>
                  <Stack direction="row" spacing={1} alignItems="center">
                    {goalTypes.find((g) => g.value === healthGoal.goalType) && (
                      <>
                        {(() => {
                          const GoalIcon = goalTypes.find(
                            (g) => g.value === healthGoal.goalType
                          )!.icon;
                          return <GoalIcon color="primary" />;
                        })()}
                        <Typography variant="subtitle1" fontWeight="medium">
                          {
                            goalTypes.find(
                              (g) => g.value === healthGoal.goalType
                            )!.label
                          }
                        </Typography>
                      </>
                    )}
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Paper>
      )}

      {/* 设置目标Modal */}
      <Modal
        open={goalModalOpen}
        onClose={() => setGoalModalOpen(false)}
        title="设置健康目标"
        onOk={handleSaveGoal}
      >
        <Stack spacing={3}>
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              目标类型
            </Typography>
            <ToggleButtonGroup
              value={goalForm.goalType}
              exclusive
              onChange={(_, value) =>
                value && setGoalForm({ ...goalForm, goalType: value })
              }
              fullWidth
            >
              {goalTypes.map((type) => (
                <ToggleButton key={type.value} value={type.value}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <type.icon fontSize="small" />
                    <span>{type.label}</span>
                  </Stack>
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Box>

          <Box>
            <Typography variant="subtitle2" gutterBottom>
              每日热量目标（千卡）
            </Typography>
            <OutlinedInput
              value={goalForm.dailyCalories}
              onChange={(e) =>
                setGoalForm({ ...goalForm, dailyCalories: e.target.value })
              }
              type="number"
              fullWidth
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" gutterBottom>
              每日蛋白质目标（g）
            </Typography>
            <OutlinedInput
              value={goalForm.dailyProtein}
              onChange={(e) =>
                setGoalForm({ ...goalForm, dailyProtein: e.target.value })
              }
              type="number"
              fullWidth
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" gutterBottom>
              每日碳水化合物目标（g）
            </Typography>
            <OutlinedInput
              value={goalForm.dailyCarbs}
              onChange={(e) =>
                setGoalForm({ ...goalForm, dailyCarbs: e.target.value })
              }
              type="number"
              fullWidth
            />
          </Box>

          <Box>
            <Typography variant="subtitle2" gutterBottom>
              每日脂肪目标（g）
            </Typography>
            <OutlinedInput
              value={goalForm.dailyFat}
              onChange={(e) =>
                setGoalForm({ ...goalForm, dailyFat: e.target.value })
              }
              type="number"
              fullWidth
            />
          </Box>
        </Stack>
      </Modal>
    </Container>
  );
}