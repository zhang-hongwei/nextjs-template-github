"use client";

import React, { useEffect, useState, useRef } from "react";
import {
  Box,
  TextField,
  Button,
  Chip,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Checkbox,
  Typography,
  Alert,
  CircularProgress,
  Divider,
  Paper,
  InputAdornment,
  IconButton,
} from "@mui/material";
import {
  Search,
  Refresh,
  SelectAll,
  Clear,
  Folder,
  Star,
  ForkRight,
  Public,
  Lock,
} from "@mui/icons-material";
import { useGitHubStore } from "@/store";
import { GitHubRepository } from "@/types/github";
import dayjs from "dayjs";

interface RepoSelectorProps {
  onRepoSelected?: () => void;
}

export default function RepoSelector({ onRepoSelected }: RepoSelectorProps) {
  const [manualRepo, setManualRepo] = useState("");
  const [searchTimer, setSearchTimer] = useState<NodeJS.Timeout | null>(null);

  // 直接从 store 获取状态和方法
  const token = useGitHubStore((state) => state.token);
  const repositories = useGitHubStore((state) => state.repositories);
  const selectedRepos = useGitHubStore((state) => state.selectedRepos);
  const isLoading = useGitHubStore((state) => state.isLoading);
  const error = useGitHubStore((state) => state.error);
  const searchQuery = useGitHubStore((state) => state.searchQuery);
  const filteredRepos = useGitHubStore((state) => state.filteredRepos);
  const fetchRepositories = useGitHubStore((state) => state.fetchRepositories);
  const searchRepositories = useGitHubStore((state) => state.searchRepositories);
  const selectRepo = useGitHubStore((state) => state.selectRepo);
  const unselectRepo = useGitHubStore((state) => state.unselectRepo);
  const selectAllRepos = useGitHubStore((state) => state.selectAllRepos);
  const clearSelectedRepos = useGitHubStore((state) => state.clearSelectedRepos);
  const setSearchQuery = useGitHubStore((state) => state.setSearchQuery);
  const clearError = useGitHubStore((state) => state.clearError);

  // 使用 useRef 保存最新的函数引用
  const fetchRepositoriesRef = useRef(fetchRepositories);
  const searchRepositoriesRef = useRef(searchRepositories);

  // 更新 ref
  useEffect(() => {
    fetchRepositoriesRef.current = fetchRepositories;
    searchRepositoriesRef.current = searchRepositories;
  }, [fetchRepositories, searchRepositories]);

  // 初始加载仓库
  useEffect(() => {
    if (token && repositories.length === 0) {
      fetchRepositoriesRef.current(token);
    }
  }, [token, repositories.length]);

  // 搜索防抖 - 只对在线搜索进行防抖
  useEffect(() => {
    if (searchTimer) {
      clearTimeout(searchTimer);
    }

    if (!token) return;

    const timer = setTimeout(() => {
      if (searchQuery.trim() && searchQuery.length > 2) {
        // 只有查询长度大于2时才进行在线搜索
        searchRepositoriesRef.current(token, searchQuery);
      }
    }, 500);

    setSearchTimer(timer);

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [searchQuery, token]);

  // 选择状态变化回调 - 使用 useRef 避免依赖问题
  const onRepoSelectedRef = useRef(onRepoSelected);
  onRepoSelectedRef.current = onRepoSelected;

  useEffect(() => {
    if (selectedRepos.length > 0 && onRepoSelectedRef.current) {
      onRepoSelectedRef.current();
    }
  }, [selectedRepos.length]);

  const handleRepoToggle = (repoFullName: string) => {
    if (selectedRepos.includes(repoFullName)) {
      unselectRepo(repoFullName);
    } else {
      selectRepo(repoFullName);
    }
  };

  const handleManualAdd = () => {
    if (manualRepo.trim() && !selectedRepos.includes(manualRepo.trim())) {
      selectRepo(manualRepo.trim());
      setManualRepo("");
    }
  };

  const handleRefresh = () => {
    if (token) {
      fetchRepositories(token);
    }
  };

  const formatDate = (dateString: string) => {
    return dayjs(dateString).format("YYYY-MM-DD");
  };

  const renderRepoItem = (repo: GitHubRepository) => {
    const isSelected = selectedRepos.includes(repo.full_name);

    return (
      <ListItem key={repo.id} disablePadding>
        <ListItemButton onClick={() => handleRepoToggle(repo.full_name)}>
          <ListItemIcon>
            <Checkbox
              edge="start"
              checked={isSelected}
              tabIndex={-1}
              disableRipple
            />
          </ListItemIcon>
          <ListItemIcon>
            {repo.private ? (
              <Lock fontSize="small" />
            ) : (
              <Public fontSize="small" />
            )}
          </ListItemIcon>
          <ListItemText
            primary={
              <Box display="flex" alignItems="center" gap={1}>
                <Typography variant="subtitle2">{repo.full_name}</Typography>
                <Box display="flex" gap={0.5}>
                  {repo.language && (
                    <Chip
                      size="small"
                      label={repo.language}
                      variant="outlined"
                    />
                  )}
                </Box>
              </Box>
            }
            secondary={
              <Box>
                {repo.description && (
                  <Typography variant="body2" color="textSecondary" noWrap>
                    {repo.description}
                  </Typography>
                )}
                <Box display="flex" alignItems="center" gap={2} mt={0.5}>
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <Star fontSize="small" color="action" />
                    <Typography variant="caption">
                      {repo.stargazers_count}
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={0.5}>
                    <ForkRight fontSize="small" color="action" />
                    <Typography variant="caption">
                      {repo.forks_count}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="textSecondary">
                    更新: {formatDate(repo.updated_at)}
                  </Typography>
                </Box>
              </Box>
            }
          />
        </ListItemButton>
      </ListItem>
    );
  };

  return (
    <Box>
      {error && (
        <Alert severity="error" onClose={clearError} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* 已选择的仓库 */}
      {selectedRepos.length > 0 && (
        <Paper sx={{ p: 2, mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            已选择 {selectedRepos.length} 个仓库:
          </Typography>
          <Box display="flex" flexWrap="wrap" gap={1}>
            {selectedRepos.map((repo) => (
              <Chip
                key={repo}
                label={repo}
                onDelete={() => unselectRepo(repo)}
                size="small"
                variant="outlined"
              />
            ))}
          </Box>
        </Paper>
      )}

      {/* 手动添加仓库 */}
      <Box sx={{ mb: 2 }}>
        <TextField
          fullWidth
          size="small"
          label="手动添加仓库"
          placeholder="例如: owner/repo-name"
          value={manualRepo}
          onChange={(e) => setManualRepo(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleManualAdd()}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Button
                  onClick={handleManualAdd}
                  disabled={!manualRepo.trim()}
                  size="small"
                >
                  添加
                </Button>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* 搜索和操作栏 */}
      <Box display="flex" gap={1} mb={2}>
        <TextField
          size="small"
          placeholder="搜索仓库..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{ flexGrow: 1 }}
        />
        <IconButton onClick={handleRefresh} disabled={isLoading}>
          <Refresh />
        </IconButton>
        <Button
          startIcon={<SelectAll />}
          onClick={selectAllRepos}
          disabled={filteredRepos.length === 0}
          size="small"
        >
          全选
        </Button>
        <Button
          startIcon={<Clear />}
          onClick={clearSelectedRepos}
          disabled={selectedRepos.length === 0}
          size="small"
        >
          清空
        </Button>
      </Box>

      {/* 仓库列表 */}
      <Paper sx={{ maxHeight: 400, overflow: "auto" }}>
        {isLoading ? (
          <Box display="flex" justifyContent="center" p={3}>
            <CircularProgress />
          </Box>
        ) : filteredRepos.length === 0 ? (
          <Box p={3} textAlign="center">
            <Folder fontSize="large" color="disabled" />
            <Typography variant="body2" color="textSecondary" mt={1}>
              {searchQuery ? "未找到匹配的仓库" : "没有可用的仓库"}
            </Typography>
          </Box>
        ) : (
          <List>
            {filteredRepos.map((repo, index) => (
              <React.Fragment key={repo.id}>
                {renderRepoItem(repo)}
                {index < filteredRepos.length - 1 && <Divider />}
              </React.Fragment>
            ))}
          </List>
        )}
      </Paper>

      {filteredRepos.length > 0 && (
        <Typography
          variant="caption"
          color="textSecondary"
          sx={{ mt: 1, display: "block" }}
        >
          显示 {filteredRepos.length} 个仓库
          {searchQuery && ` (搜索: "${searchQuery}")`}
        </Typography>
      )}
    </Box>
  );
}
