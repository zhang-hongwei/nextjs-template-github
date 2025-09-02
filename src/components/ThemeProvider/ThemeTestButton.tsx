"use client";

import React from 'react';
import { useColorScheme } from '@mui/material/styles';
import { 
  IconButton, 
  Tooltip, 
  Box, 
  Typography, 
  Chip,
  Paper 
} from '@mui/material';
import { 
  Brightness4, 
  Brightness7, 
  Palette,
  Info 
} from '@mui/icons-material';

/**
 * 主题测试按钮组件
 * 显示当前主题状态并提供切换功能
 */
export function ThemeTestButton() {
  const colorScheme = useColorScheme();

  // 调试日志
  React.useEffect(() => {
    console.log('🎨 ThemeTestButton - colorScheme:', colorScheme);
  }, [colorScheme]);

  // 如果 colorScheme 还没有初始化，显示加载状态
  if (!colorScheme || !colorScheme.mode) {
    return (
      <Paper sx={{ p: 2, m: 1 }}>
        <Box display="flex" alignItems="center" gap={1}>
          <Palette color="disabled" />
          <Typography variant="body2" color="text.secondary">
            主题加载中...
          </Typography>
        </Box>
      </Paper>
    );
  }

  const { mode, setMode, systemMode } = colorScheme;

  const handleToggle = () => {
    console.log('🔄 ThemeTestButton - handleToggle clicked, current mode:', mode);
    if (setMode) {
      const newMode = mode === 'light' ? 'dark' : 'light';
      setMode(newMode);
      console.log('✅ Theme switched to:', newMode);
    } else {
      console.error('❌ setMode is not available');
    }
  };

  return (
    <Paper sx={{ p: 2, m: 1, maxWidth: 400 }}>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box display="flex" alignItems="center" gap={1}>
          <Palette color="primary" />
          <Box>
            <Typography variant="subtitle2">
              UKO 主题系统
            </Typography>
            <Box display="flex" alignItems="center" gap={1} mt={0.5}>
              <Chip 
                label={`当前: ${mode}`} 
                size="small" 
                color="primary" 
                variant="outlined"
              />
              {systemMode && (
                <Chip 
                  label={`系统: ${systemMode}`} 
                  size="small" 
                  color="secondary" 
                  variant="outlined"
                />
              )}
            </Box>
          </Box>
        </Box>

        <Tooltip title={`切换到${mode === 'light' ? '暗色' : '亮色'}模式`}>
          <IconButton 
            onClick={handleToggle} 
            color="primary"
            sx={{ 
              bgcolor: 'action.hover',
              '&:hover': {
                bgcolor: 'action.selected',
              }
            }}
          >
            {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
          </IconButton>
        </Tooltip>
      </Box>

      {/* 调试信息 */}
      <Box mt={2} p={1} bgcolor="action.hover" borderRadius={1}>
        <Typography variant="caption" color="text.secondary" display="flex" alignItems="center" gap={0.5}>
          <Info fontSize="small" />
          localStorage 模式: {typeof window !== 'undefined' ? localStorage.getItem('mui-mode') || 'null' : 'N/A'}
        </Typography>
      </Box>
    </Paper>
  );
}

export default ThemeTestButton;
