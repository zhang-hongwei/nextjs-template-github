'use client';

import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Alert,
  CircularProgress,
  Typography,
  Link,
  IconButton,
  InputAdornment,
} from '@mui/material';
import { Visibility, VisibilityOff, GitHub } from '@mui/icons-material';
import { useGitHubStore } from '@/store';

interface TokenInputProps {
  onSuccess?: () => void;
}

export default function TokenInput({ onSuccess }: TokenInputProps) {
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [localError, setLocalError] = useState('');

  // 直接从 store 获取状态和方法
  const isValidating = useGitHubStore((state) => state.isValidating);
  const isAuthenticated = useGitHubStore((state) => state.isAuthenticated);
  const error = useGitHubStore((state) => state.error);
  const user = useGitHubStore((state) => state.user);
  const setStoreToken = useGitHubStore((state) => state.setToken);
  const validateToken = useGitHubStore((state) => state.validateToken);

  const handleSubmit = async () => {
    if (!token.trim()) {
      setLocalError('请输入 GitHub Token');
      return;
    }

    setLocalError('');
    setStoreToken(token);

    await validateToken(token);
    if (onSuccess) {
      onSuccess();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  if (isAuthenticated && user) {
    return (
      <Box>
        <Alert severity="success" sx={{ mb: 2 }}>
          已成功认证为: {user.name || user.login}
        </Alert>
        <Box display="flex" alignItems="center" gap={2}>
          <img
            src={user.avatar_url}
            alt={user.login}
            style={{ width: 40, height: 40, borderRadius: '50%' }}
          />
          <Typography variant="body1">
            欢迎, {user.name || user.login}!
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <Box>
      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          获取 GitHub Personal Access Token:
        </Typography>
        <Typography variant="body2">
          1. 访问{' '}
          <Link
            href="https://github.com/settings/tokens/new"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Settings → Tokens
          </Link>
        </Typography>
        <Typography variant="body2">
          2. 点击 "Generate new token (classic)"
        </Typography>
        <Typography variant="body2">
          3. 选择权限: <code>repo</code> (完整仓库访问权限)
        </Typography>
        <Typography variant="body2">
          4. 复制生成的 token 并粘贴到下方
        </Typography>
      </Alert>

      <TextField
        fullWidth
        label="GitHub Personal Access Token"
        type={showToken ? 'text' : 'password'}
        value={token}
        onChange={(e) => setToken(e.target.value)}
        onKeyPress={handleKeyPress}
        error={!!localError || !!error}
        helperText={localError || error}
        placeholder="ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
        disabled={isValidating}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <GitHub />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={() => setShowToken(!showToken)}
                edge="end"
              >
                {showToken ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ mb: 2 }}
      />

      <Button
        variant="contained"
        onClick={handleSubmit}
        disabled={isValidating || !token.trim()}
        startIcon={
          isValidating ? (
            <CircularProgress size={20} />
          ) : (
            <GitHub />
          )
        }
        fullWidth
        size="large"
      >
        {isValidating ? '验证中...' : '验证 Token'}
      </Button>

      <Alert severity="warning" sx={{ mt: 2 }}>
        <Typography variant="body2">
          Token 仅存储在您的浏览器本地，不会上传到任何服务器。
        </Typography>
      </Alert>
    </Box>
  );
}