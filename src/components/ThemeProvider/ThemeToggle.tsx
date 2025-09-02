"use client";

import React from 'react';
import { useColorScheme } from '@mui/material/styles';
import { IconButton, Tooltip } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';

/**
 * 主题切换按钮组件
 * 使用 MUI 官方的 useColorScheme Hook 进行主题切换
 */
export function ThemeToggle() {
  const colorScheme = useColorScheme();

  // 调试日志
  React.useEffect(() => {
    console.log('🔍 ThemeToggle - colorScheme:', colorScheme);
  }, [colorScheme]);

  // 如果 colorScheme 还没有初始化，显示加载状态
  if (!colorScheme || !colorScheme.mode) {
    return (
      <Tooltip title="主题加载中...">
        <IconButton color="inherit" disabled>
          <Brightness4 />
        </IconButton>
      </Tooltip>
    );
  }

  const { mode, setMode } = colorScheme;

  const handleToggle = () => {
    console.log('🔄 ThemeToggle - handleToggle clicked, current mode:', mode);
    if (setMode) {
      setMode(mode === 'light' ? 'dark' : 'light');
    } else {
      console.error('❌ setMode is not available');
    }
  };

  return (
    <Tooltip title={`切换到${mode === 'light' ? '暗色' : '亮色'}模式`}>
      <IconButton onClick={handleToggle} color="inherit">
        {mode === 'light' ? <Brightness4 /> : <Brightness7 />}
      </IconButton>
    </Tooltip>
  );
}

export default ThemeToggle;
