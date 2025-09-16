"use client";

import React, { useEffect, useState, useRef, useMemo } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  CircularProgress,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Switch,
  FormGroup,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
} from "@mui/material";
import {
  Download,
  Assessment,
  Person,
  Folder,
  Commit,
  ExpandMore,
  Settings,
} from "@mui/icons-material";
import { useGitHubStore } from "@/store";
import {
  getThisWeekRange,
  getLastWeekRange,
  getCustomRange,
} from "@/lib/github/api";
import dayjs, { Dayjs } from "dayjs";

interface CommitFetcherProps {
  onCommitsFetched?: () => void;
}

export default function CommitFetcher({
  onCommitsFetched,
}: CommitFetcherProps) {
  const [timeRangeType, setTimeRangeType] = useState<
    "this_week" | "last_week" | "custom"
  >("this_week");
  const [startDate, setStartDate] = useState<Dayjs | null>(
    dayjs().startOf("week").add(1, "day")
  );
  const [endDate, setEndDate] = useState<Dayjs | null>(
    dayjs().endOf("week").add(1, "day")
  );

  // 直接从 store 获取状态和方法
  const token = useGitHubStore((state) => state.token);
  const selectedRepos = useGitHubStore((state) => state.selectedRepos);
  const processedData = useGitHubStore((state) => state.processedData);
  const isFetching = useGitHubStore((state) => state.isFetching);
  const error = useGitHubStore((state) => state.error);
  const config = useGitHubStore((state) => state.config);
  const setConfig = useGitHubStore((state) => state.setConfig);
  const fetchCommits = useGitHubStore((state) => state.fetchCommits);
  const clearError = useGitHubStore((state) => state.clearError);

  // 使用 useRef 保存最新的函数引用
  const setConfigRef = useRef(setConfig);

  // 更新 ref
  useEffect(() => {
    setConfigRef.current = setConfig;
  }, [setConfig]);

  // 当时间范围类型改变时，自动更新日期
  useEffect(() => {
    let range;
    switch (timeRangeType) {
      case "this_week":
        range = getThisWeekRange();
        setStartDate(dayjs(range.since));
        setEndDate(dayjs(range.until));
        break;
      case "last_week":
        range = getLastWeekRange();
        setStartDate(dayjs(range.since));
        setEndDate(dayjs(range.until));
        break;
      case "custom":
        break;
      default:
        break;
    }
  }, [timeRangeType]);

  // 更新配置
  useEffect(() => {
    if (startDate && endDate) {
      setConfigRef.current({
        repositories: selectedRepos,
        timeRange: {
          startDate: startDate.format("YYYY-MM-DD"),
          endDate: endDate.format("YYYY-MM-DD"),
          type: timeRangeType,
        },
      });
    }
  }, [timeRangeType, startDate, endDate, selectedRepos]);

  // 提交获取完成回调 - 使用 useRef 避免依赖问题
  const onCommitsFetchedRef = useRef(onCommitsFetched);
  onCommitsFetchedRef.current = onCommitsFetched;

  useEffect(() => {
    if (processedData && onCommitsFetchedRef.current) {
      onCommitsFetchedRef.current();
    }
  }, [processedData]);

  const handleFetchCommits = async () => {
    if (!token) return;

    clearError();
    await fetchCommits(token);
  };

  const handleConfigChange = (key: keyof typeof config, value: any) => {
    setConfig({ [key]: value });
  };

  const formatDateRange = () => {
    if (!startDate || !endDate) return "";
    return `${startDate.format("YYYY-MM-DD")} 至 ${endDate.format(
      "YYYY-MM-DD"
    )}`;
  };

  const canFetch = selectedRepos.length > 0 && startDate && endDate && token;

  return (
    <Box>
        {error && (
          <Alert severity="error" onClose={clearError} sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {/* 时间范围选择 */}
        <Paper sx={{ p: 3, mb: 2 }}>
          <Typography variant="h6" gutterBottom>
            选择时间范围
          </Typography>

          <FormControl component="fieldset" sx={{ mb: 2 }}>
            <FormLabel component="legend">快速选择</FormLabel>
            <RadioGroup
              row
              value={timeRangeType}
              onChange={(e) => setTimeRangeType(e.target.value as any)}
            >
              <FormControlLabel
                value="this_week"
                control={<Radio />}
                label="本周"
              />
              <FormControlLabel
                value="last_week"
                control={<Radio />}
                label="上周"
              />
              <FormControlLabel
                value="custom"
                control={<Radio />}
                label="自定义"
              />
            </RadioGroup>
          </FormControl>

          <Grid container spacing={2} alignItems="center">
            <Grid size={{ xs: 12, sm: 5 }}>
              <TextField
                label="开始日期"
                type="date"
                value={startDate ? startDate.format("YYYY-MM-DD") : ""}
                onChange={(e) => setStartDate(e.target.value ? dayjs(e.target.value) : null)}
                disabled={timeRangeType !== "custom"}
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 2 }} sx={{ textAlign: "center" }}>
              <Typography variant="body2" color="textSecondary">
                至
              </Typography>
            </Grid>
            <Grid size={{ xs: 12, sm: 5 }}>
              <TextField
                label="结束日期"
                type="date"
                value={endDate ? endDate.format("YYYY-MM-DD") : ""}
                onChange={(e) => setEndDate(e.target.value ? dayjs(e.target.value) : null)}
                disabled={timeRangeType !== "custom"}
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                inputProps={{ min: startDate ? startDate.format("YYYY-MM-DD") : undefined }}
              />
            </Grid>
          </Grid>

          {startDate && endDate && (
            <Alert severity="info" sx={{ mt: 2 }}>
              时间范围: {formatDateRange()}
            </Alert>
          )}
        </Paper>

        {/* 高级配置 */}
        <Accordion sx={{ mb: 2 }}>
          <AccordionSummary expandIcon={<ExpandMore />}>
            <Settings sx={{ mr: 1 }} />
            <Typography variant="subtitle1">高级配置</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <FormGroup>
              <FormControlLabel
                control={
                  <Switch
                    checked={config.includeMergeCommits}
                    onChange={(e) =>
                      handleConfigChange(
                        "includeMergeCommits",
                        e.target.checked
                      )
                    }
                  />
                }
                label="包含合并提交"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={config.groupByAuthor}
                    onChange={(e) =>
                      handleConfigChange("groupByAuthor", e.target.checked)
                    }
                  />
                }
                label="按作者分组"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={config.groupByDate}
                    onChange={(e) =>
                      handleConfigChange("groupByDate", e.target.checked)
                    }
                  />
                }
                label="按日期分组"
              />
            </FormGroup>
          </AccordionDetails>
        </Accordion>

        {/* 仓库信息 */}
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            选中的仓库 ({selectedRepos.length})
          </Typography>
          <Box display="flex" flexWrap="wrap" gap={1}>
            {selectedRepos.map((repo) => (
              <Chip key={repo} label={repo} size="small" variant="outlined" />
            ))}
          </Box>
        </Paper>

        {/* 获取按钮 */}
        <Box sx={{ mb: 3 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={
              isFetching ? <CircularProgress size={20} /> : <Download />
            }
            onClick={handleFetchCommits}
            disabled={!canFetch || isFetching}
            fullWidth
          >
            {isFetching ? "获取中..." : "获取提交记录"}
          </Button>
        </Box>

        {/* 进度条 */}
        {isFetching && (
          <Box sx={{ mb: 2 }}>
            <LinearProgress />
            <Typography variant="caption" color="textSecondary" sx={{ mt: 1 }}>
              正在从 {selectedRepos.length} 个仓库获取提交记录...
            </Typography>
          </Box>
        )}

        {/* 结果统计 */}
        {processedData && (
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Commit color="primary" sx={{ fontSize: 40 }} />
                  <Typography variant="h4" component="div">
                    {processedData.totalCommits}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    总提交数
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Person color="secondary" sx={{ fontSize: 40 }} />
                  <Typography variant="h4" component="div">
                    {processedData.authorGroups.length}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    参与人数
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid size={{ xs: 12, sm: 4 }}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Folder color="success" sx={{ fontSize: 40 }} />
                  <Typography variant="h4" component="div">
                    {processedData.repositoryGroups.length}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    涉及仓库
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* 详细统计 */}
            <Grid size={{ xs: 12 }}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="subtitle2" gutterBottom>
                  <Assessment sx={{ mr: 1, verticalAlign: "middle" }} />
                  提交统计详情
                </Typography>

                {/* 按仓库统计 */}
                <Typography
                  variant="subtitle2"
                  sx={{ mt: 2, mb: 1, display: "block" }}
                >
                  按仓库分布:
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1} mb={2}>
                  {processedData.repositoryGroups.map(
                    ({ repository, commits }) => (
                      <Chip
                        key={repository}
                        label={`${repository}: ${commits}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    )
                  )}
                </Box>

                {/* 按作者统计 */}
                <Typography
                  variant="subtitle2"
                  sx={{ mt: 2, mb: 1, display: "block" }}
                >
                  按作者分布:
                </Typography>
                <Box display="flex" flexWrap="wrap" gap={1}>
                  {processedData.authorGroups
                    .slice(0, 10)
                    .map(({ author, commits }) => (
                      <Chip
                        key={author}
                        label={`${author}: ${commits.length}`}
                        size="small"
                        color="secondary"
                        variant="outlined"
                      />
                    ))}
                  {processedData.authorGroups.length > 10 && (
                    <Chip
                      label={`+${processedData.authorGroups.length - 10} 更多`}
                      size="small"
                      variant="outlined"
                    />
                  )}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}
    </Box>
  );
}
