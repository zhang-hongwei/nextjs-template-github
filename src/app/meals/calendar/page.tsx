"use client";

import { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Paper,
  IconButton,
  Stack,
  Chip,
  Card,
  CardMedia,
  CardContent,
} from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";
import { useMealRecordsStore } from "@/store/mealRecords";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  addMonths,
  subMonths,
  getDay,
} from "date-fns";
import { zhCN } from "date-fns/locale";

const weekDays = ["日", "一", "二", "三", "四", "五", "六"];

export default function CalendarPage() {
  const { records, fetchRecordsByDateRange } = useMealRecordsStore();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // 计算月初的空白天数
  const startDayOfWeek = getDay(monthStart);
  const emptyDays = Array(startDayOfWeek).fill(null);

  useEffect(() => {
    fetchRecordsByDateRange(monthStart, monthEnd);
  }, [currentMonth, fetchRecordsByDateRange]);

  // 获取某天的记录
  const getRecordsForDay = (date: Date) => {
    return (records || []).filter((record) =>
      isSameDay(new Date(record.recordDate), date)
    );
  };

  // 获取选中日期的记录
  const selectedDateRecords = selectedDate
    ? getRecordsForDay(selectedDate)
    : [];

  const handlePreviousMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  return (
    <Container maxWidth="sm" sx={{ pt: 2, pb: 2 }}>
      <Typography variant="h5" fontWeight="bold" sx={{ mb: 3 }}>
        饮食日历
      </Typography>

      {/* 月份选择器 */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 2 }}
        >
          <IconButton onClick={handlePreviousMonth}>
            <ChevronLeft />
          </IconButton>
          <Typography variant="h6">
            {format(currentMonth, "yyyy年MM月", { locale: zhCN })}
          </Typography>
          <IconButton onClick={handleNextMonth}>
            <ChevronRight />
          </IconButton>
        </Stack>

        {/* 星期标题 */}
        <Box sx={{ display: "flex", mb: 1, gap: 0.5 }}>
          {weekDays.map((day) => (
            <Box
              key={day}
              sx={{
                flex: 1,
                textAlign: "center",
                py: 0.5,
                color: "text.secondary",
                fontSize: "0.875rem",
              }}
            >
              {day}
            </Box>
          ))}
        </Box>

        {/* 日历网格 */}
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
          {/* 月初空白 */}
          {emptyDays.map((_, index) => (
            <Box
              key={`empty-${index}`}
              sx={{ width: "calc(100% / 7 - 3px)", height: 60 }}
            />
          ))}

          {/* 日期 */}
          {monthDays.map((date) => {
            const dayRecords = getRecordsForDay(date);
            const isSelected = selectedDate && isSameDay(date, selectedDate);
            const isToday = isSameDay(date, new Date());

            return (
              <Paper
                key={date.toISOString()}
                sx={{
                  width: "calc(100% / 7 - 3px)",
                  height: 60,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  bgcolor: isSelected
                    ? "primary.main"
                    : isToday
                    ? "action.hover"
                    : "background.paper",
                  color: isSelected ? "primary.contrastText" : "text.primary",
                  position: "relative",
                  "&:hover": {
                    bgcolor: isSelected ? "primary.dark" : "action.hover",
                  },
                }}
                onClick={() => handleDateClick(date)}
              >
                <Typography variant="body2">{format(date, "d")}</Typography>
                {dayRecords.length > 0 && (
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 4,
                      display: "flex",
                      gap: 0.3,
                    }}
                  >
                    {dayRecords.slice(0, 3).map((_, index) => (
                      <Box
                        key={index}
                        sx={{
                          width: 4,
                          height: 4,
                          borderRadius: "50%",
                          bgcolor: isSelected
                            ? "primary.contrastText"
                            : "primary.main",
                        }}
                      />
                    ))}
                  </Box>
                )}
              </Paper>
            );
          })}
        </Box>
      </Paper>

      {/* 选中日期的记录 */}
      {selectedDate && (
        <Box>
          <Typography variant="h6" sx={{ mb: 2 }}>
            {format(selectedDate, "MM月dd日", { locale: zhCN })}的记录
          </Typography>

          {selectedDateRecords.length === 0 ? (
            <Paper sx={{ p: 3, textAlign: "center" }}>
              <Typography color="text.secondary">
                这一天还没有记录
              </Typography>
            </Paper>
          ) : (
            <Stack spacing={2}>
              {selectedDateRecords.map((record) => (
                <Card key={record.id}>
                  <Stack direction="row">
                    {record.imageUrl && (
                      <CardMedia
                        component="img"
                        sx={{ width: 100, height: 100 }}
                        image={record.thumbnailUrl || record.imageUrl}
                        alt={record.description || "饮食记录"}
                      />
                    )}
                    <CardContent sx={{ flex: 1 }}>
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 1 }}
                      >
                        <Chip
                          label={
                            record.mealType === "breakfast"
                              ? "早餐"
                              : record.mealType === "lunch"
                              ? "午餐"
                              : record.mealType === "dinner"
                              ? "晚餐"
                              : "加餐"
                          }
                          size="small"
                          color="primary"
                        />
                        <Typography variant="caption" color="text.secondary">
                          {format(new Date(record.recordDate), "HH:mm")}
                        </Typography>
                      </Stack>
                      {record.description && (
                        <Typography variant="body2" noWrap>
                          {record.description}
                        </Typography>
                      )}
                      {record.calories && (
                        <Typography variant="caption" color="text.secondary">
                          {record.calories} 千卡
                        </Typography>
                      )}
                    </CardContent>
                  </Stack>
                </Card>
              ))}
            </Stack>
          )}
        </Box>
      )}
    </Container>
  );
}