"use client";

import { useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Card,
  CardMedia,
  CardContent,
  Chip,
  Stack,
  IconButton,
  Skeleton,
  Avatar,
  Rating,
} from "@mui/material";
import {
  MoreVert,
  LocationOn,
  LocalFireDepartment,
} from "@mui/icons-material";
import { useMealRecordsStore } from "@/store/mealRecords";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

const mealTypeMap: Record<string, string> = {
  breakfast: "早餐",
  lunch: "午餐",
  dinner: "晚餐",
  snack: "加餐",
};

const mealTypeColors: Record<string, string> = {
  breakfast: "warning.main",
  lunch: "success.main",
  dinner: "primary.main",
  snack: "secondary.main",
};

export default function MealsTimelinePage() {
  const { records, loading, fetchRecords } = useMealRecordsStore();

  useEffect(() => {
    fetchRecords();
  }, [fetchRecords]);

  // 按日期分组记录
  const groupedRecords = (records || []).reduce((acc, record) => {
    const dateKey = format(new Date(record.recordDate), "yyyy-MM-dd");
    if (!acc[dateKey]) {
      acc[dateKey] = [];
    }
    acc[dateKey].push(record);
    return acc;
  }, {} as Record<string, typeof records>);

  if (loading && (!records || records.length === 0)) {
    return (
      <Container maxWidth="sm" sx={{ pt: 2 }}>
        {[1, 2, 3].map((i) => (
          <Card key={i} sx={{ mb: 2 }}>
            <Skeleton variant="rectangular" height={200} />
            <CardContent>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" />
            </CardContent>
          </Card>
        ))}
      </Container>
    );
  }

  if (!records || records.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ pt: 4, textAlign: "center" }}>
        <Typography variant="h6" color="text.secondary" gutterBottom>
          还没有饮食记录
        </Typography>
        <Typography variant="body2" color="text.secondary">
          点击下方"记录"按钮开始记录你的第一餐
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ pt: 2, pb: 2 }}>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
        饮食时间轴
      </Typography>

      {Object.entries(groupedRecords).map(([date, dayRecords]) => (
        <Box key={date} sx={{ mb: 4 }}>
          <Typography
            variant="subtitle1"
            color="text.secondary"
            sx={{ mb: 2, fontWeight: 500 }}
          >
            {format(new Date(date), "MM月dd日 EEEE", { locale: zhCN })}
          </Typography>

          {dayRecords.map((record) => (
            <Card key={record.id} sx={{ mb: 2 }}>
              {record.imageUrl && (
                <CardMedia
                  component="img"
                  height="200"
                  image={record.thumbnailUrl || record.imageUrl}
                  alt={record.description || "饮食记录"}
                  sx={{ objectFit: "cover" }}
                />
              )}
              <CardContent>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="flex-start"
                  sx={{ mb: 1 }}
                >
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Avatar
                        sx={{
                          width: 24,
                          height: 24,
                          bgcolor: mealTypeColors[record.mealType],
                          fontSize: 12,
                        }}
                      >
                        {mealTypeMap[record.mealType]?.[0]}
                      </Avatar>
                      <Typography variant="subtitle2" fontWeight="medium">
                        {mealTypeMap[record.mealType] || record.mealType}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {format(new Date(record.recordDate), "HH:mm")}
                      </Typography>
                    </Stack>
                  </Box>
                  <IconButton size="small">
                    <MoreVert fontSize="small" />
                  </IconButton>
                </Stack>

                {record.description && (
                  <Typography variant="body2" sx={{ mb: 1 }}>
                    {record.description}
                  </Typography>
                )}

                {record.rating && (
                  <Rating
                    value={record.rating}
                    readOnly
                    size="small"
                    sx={{ mb: 1 }}
                  />
                )}

                {record.location && (
                  <Stack
                    direction="row"
                    spacing={0.5}
                    alignItems="center"
                    sx={{ mb: 1 }}
                  >
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="caption" color="text.secondary">
                      {record.location}
                    </Typography>
                  </Stack>
                )}

                {record.calories && (
                  <Stack
                    direction="row"
                    spacing={0.5}
                    alignItems="center"
                    sx={{ mb: 1 }}
                  >
                    <LocalFireDepartment fontSize="small" color="error" />
                    <Typography variant="caption" color="text.secondary">
                      {record.calories} 千卡
                    </Typography>
                  </Stack>
                )}

                {record.tags && record.tags.length > 0 && (
                  <Stack direction="row" spacing={0.5} flexWrap="wrap">
                    {record.tags.map((tag, index) => (
                      <Chip
                        key={index}
                        label={tag}
                        size="small"
                        variant="outlined"
                      />
                    ))}
                  </Stack>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      ))}
    </Container>
  );
}