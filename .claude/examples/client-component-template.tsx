/**
 * Client Component 模板
 * 用于用户交互、状态管理、浏览器API调用
 */

"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Box, 
  Button, 
  Typography, 
  Card, 
  CardContent,
  Stack,
  Alert,
  CircularProgress 
} from '@mui/material';
import { useUserStore } from '@/store/user';
import { get, post } from '@/lib/fetch';

// Props 类型定义
interface ClientComponentProps {
  initialData?: any;
  params?: {
    id?: string;
    slug?: string;
  };
  onDataChange?: (data: any) => void;
}

const ClientComponentTemplate = ({ 
  initialData, 
  params,
  onDataChange 
}: ClientComponentProps) => {
  // 1. 状态管理
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [count, setCount] = useState(0);

  // 2. Zustand 全局状态
  const { user, isLoggedIn } = useUserStore();

  // 3. 计算属性
  const processedData = useMemo(() => {
    if (!data) return null;
    
    return {
      ...data,
      processedAt: new Date().toISOString(),
      userInfo: user?.name || 'Anonymous',
    };
  }, [data, user]);

  // 4. 事件处理函数
  const handleRefresh = useCallback(async () => {
    if (!params?.id) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const result = await get(`/api/data/${params.id}`);
      if (result.success) {
        setData(result.data);
        onDataChange?.(result.data);
      } else {
        setError(result.message || '获取数据失败');
      }
    } catch (err) {
      setError('网络请求失败');
    } finally {
      setLoading(false);
    }
  }, [params?.id, onDataChange]);

  const handleSubmit = useCallback(async () => {
    if (!isLoggedIn) {
      setError('请先登录');
      return;
    }

    setLoading(true);
    try {
      const result = await post('/api/submit', {
        count,
        userId: user?.id,
        timestamp: Date.now(),
      });

      if (result.success) {
        setCount(0);
        setError(null);
        // 可能触发数据刷新
        await handleRefresh();
      } else {
        setError(result.message || '提交失败');
      }
    } catch (err) {
      setError('提交请求失败');
    } finally {
      setLoading(false);
    }
  }, [isLoggedIn, user?.id, count, handleRefresh]);

  // 5. 副作用
  useEffect(() => {
    // 组件挂载时的初始化逻辑
    console.log('Client component mounted');
    
    // 可以访问浏览器API
    if (typeof window !== 'undefined') {
      document.title = '动态页面标题';
    }

    // 清理函数
    return () => {
      console.log('Client component will unmount');
    };
  }, []);

  // 6. 数据变化监听
  useEffect(() => {
    if (data) {
      console.log('Data updated:', data);
    }
  }, [data]);

  // 7. 渲染逻辑
  if (!processedData && !error) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* 错误提示 */}
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* 用户状态展示 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            用户状态
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {isLoggedIn ? `欢迎, ${user?.name}` : '未登录用户'}
          </Typography>
        </CardContent>
      </Card>

      {/* 交互控制区域 */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            交互控制
          </Typography>
          
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Button
              variant="outlined"
              onClick={() => setCount(count + 1)}
              disabled={loading}
            >
              计数: {count}
            </Button>
            
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={loading || !isLoggedIn}
            >
              {loading ? '提交中...' : '提交数据'}
            </Button>
            
            <Button
              variant="text"
              onClick={handleRefresh}
              disabled={loading}
            >
              {loading ? '刷新中...' : '刷新数据'}
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* 数据展示区域 */}
      {processedData && (
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              动态数据
            </Typography>
            
            <Box component="pre" sx={{ 
              bgcolor: 'grey.100', 
              p: 2, 
              borderRadius: 1,
              overflow: 'auto',
              fontSize: '0.875rem',
            }}>
              {JSON.stringify(processedData, null, 2)}
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
};

export default ClientComponentTemplate;