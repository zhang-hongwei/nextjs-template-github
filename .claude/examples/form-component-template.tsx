/**
 * 表单组件模板
 * 使用 react-hook-form + zod + MUI
 */

"use client";

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  FormLabel,
  OutlinedInput,
  FormHelperText,
  MenuItem,
  Select,
  Checkbox,
  FormControlLabel,
  Typography,
  Stack,
  Alert,
  Divider,
} from '@mui/material';
import { useState } from 'react';
import { useUserStore } from '@/store/user';
import { post } from '@/lib/fetch';

// Zod 验证模式
const formSchema = z.object({
  name: z
    .string()
    .min(2, '姓名至少2个字符')
    .max(50, '姓名不能超过50个字符'),
  email: z
    .string()
    .email('请输入有效的邮箱地址'),
  age: z
    .number()
    .min(18, '年龄必须大于18岁')
    .max(120, '年龄不能超过120岁'),
  gender: z
    .enum(['male', 'female', 'other'])
    .default('male'),
  interests: z
    .array(z.string())
    .min(1, '请至少选择一个兴趣'),
  agreeTerms: z
    .boolean()
    .refine(val => val === true, '请同意服务条款'),
  description: z
    .string()
    .max(500, '描述不能超过500个字符')
    .optional(),
});

// TypeScript 类型推导
type FormData = z.infer<typeof formSchema>;

// 组件Props
interface FormComponentProps {
  initialData?: Partial<FormData>;
  onSuccess?: (data: FormData) => void;
  onCancel?: () => void;
}

const FormComponentTemplate = ({ 
  initialData,
  onSuccess,
  onCancel 
}: FormComponentProps) => {
  // 表单状态
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // 全局状态
  const { user } = useUserStore();

  // React Hook Form 配置
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isValid, isDirty }
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: initialData?.name || '',
      email: initialData?.email || user?.email || '',
      age: initialData?.age || 25,
      gender: initialData?.gender || 'male',
      interests: initialData?.interests || [],
      agreeTerms: initialData?.agreeTerms || false,
      description: initialData?.description || '',
    },
    mode: 'onChange', // 实时验证
  });

  // 监听表单值变化
  const watchedValues = watch();
  
  // 兴趣选项
  const interestOptions = [
    { value: 'programming', label: '编程' },
    { value: 'design', label: '设计' },
    { value: 'music', label: '音乐' },
    { value: 'sports', label: '运动' },
    { value: 'reading', label: '阅读' },
    { value: 'travel', label: '旅行' },
  ];

  // 处理兴趣选择
  const handleInterestChange = (interest: string, checked: boolean) => {
    const currentInterests = watchedValues.interests || [];
    if (checked) {
      setValue('interests', [...currentInterests, interest], { shouldValidate: true });
    } else {
      setValue('interests', currentInterests.filter(i => i !== interest), { shouldValidate: true });
    }
  };

  // 表单提交处理
  const onSubmit = async (data: FormData) => {
    setSubmitLoading(true);
    setSubmitError(null);
    setSubmitSuccess(false);

    try {
      const result = await post('/api/form-submit', {
        ...data,
        userId: user?.id,
        timestamp: new Date().toISOString(),
      });

      if (result.success) {
        setSubmitSuccess(true);
        onSuccess?.(data);
        
        // 可选：重置表单
        // reset();
      } else {
        setSubmitError(result.message || '提交失败');
      }
    } catch (error) {
      setSubmitError('网络错误，请稍后重试');
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto', p: 2 }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          用户信息表单
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          请填写完整的用户信息，带 * 的字段为必填项
        </Typography>

        {/* 成功提示 */}
        {submitSuccess && (
          <Alert severity="success" sx={{ mb: 2 }}>
            表单提交成功！
          </Alert>
        )}

        {/* 错误提示 */}
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}

        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={3}>
            {/* 姓名字段 */}
            <FormControl fullWidth error={!!errors.name}>
              <FormLabel required>姓名</FormLabel>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    placeholder="请输入姓名"
                    size="small"
                  />
                )}
              />
              {errors.name && (
                <FormHelperText>{errors.name.message}</FormHelperText>
              )}
            </FormControl>

            {/* 邮箱字段 */}
            <FormControl fullWidth error={!!errors.email}>
              <FormLabel required>邮箱</FormLabel>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    type="email"
                    placeholder="请输入邮箱地址"
                    size="small"
                  />
                )}
              />
              {errors.email && (
                <FormHelperText>{errors.email.message}</FormHelperText>
              )}
            </FormControl>

            {/* 年龄和性别 */}
            <Stack direction="row" spacing={2}>
              <FormControl fullWidth error={!!errors.age}>
                <FormLabel required>年龄</FormLabel>
                <Controller
                  name="age"
                  control={control}
                  render={({ field }) => (
                    <OutlinedInput
                      {...field}
                      type="number"
                      placeholder="请输入年龄"
                      size="small"
                      onChange={(e) => field.onChange(Number(e.target.value))}
                    />
                  )}
                />
                {errors.age && (
                  <FormHelperText>{errors.age.message}</FormHelperText>
                )}
              </FormControl>

              <FormControl fullWidth error={!!errors.gender}>
                <FormLabel required>性别</FormLabel>
                <Controller
                  name="gender"
                  control={control}
                  render={({ field }) => (
                    <Select {...field} size="small">
                      <MenuItem value="male">男</MenuItem>
                      <MenuItem value="female">女</MenuItem>
                      <MenuItem value="other">其他</MenuItem>
                    </Select>
                  )}
                />
                {errors.gender && (
                  <FormHelperText>{errors.gender.message}</FormHelperText>
                )}
              </FormControl>
            </Stack>

            {/* 兴趣爱好 */}
            <FormControl error={!!errors.interests}>
              <FormLabel required>兴趣爱好</FormLabel>
              <Box sx={{ mt: 1 }}>
                {interestOptions.map((option) => (
                  <FormControlLabel
                    key={option.value}
                    control={
                      <Checkbox
                        checked={watchedValues.interests?.includes(option.value) || false}
                        onChange={(e) => handleInterestChange(option.value, e.target.checked)}
                      />
                    }
                    label={option.label}
                  />
                ))}
              </Box>
              {errors.interests && (
                <FormHelperText>{errors.interests.message}</FormHelperText>
              )}
            </FormControl>

            {/* 描述 */}
            <FormControl fullWidth error={!!errors.description}>
              <FormLabel>个人描述</FormLabel>
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    multiline
                    rows={4}
                    placeholder="请输入个人描述（可选）"
                  />
                )}
              />
              {errors.description && (
                <FormHelperText>{errors.description.message}</FormHelperText>
              )}
            </FormControl>

            {/* 服务条款 */}
            <FormControl error={!!errors.agreeTerms}>
              <Controller
                name="agreeTerms"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        {...field}
                        checked={field.value}
                      />
                    }
                    label="我同意服务条款和隐私政策"
                  />
                )}
              />
              {errors.agreeTerms && (
                <FormHelperText>{errors.agreeTerms.message}</FormHelperText>
              )}
            </FormControl>

            <Divider />

            {/* 表单调试信息（开发环境） */}
            {process.env.NODE_ENV === 'development' && (
              <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
                <Typography variant="caption" display="block">
                  表单状态: Valid: {isValid ? '✓' : '✗'} | Dirty: {isDirty ? '✓' : '✗'}
                </Typography>
                <Typography variant="caption" display="block">
                  当前值: {JSON.stringify(watchedValues, null, 2)}
                </Typography>
              </Box>
            )}

            {/* 提交按钮 */}
            <Stack direction="row" spacing={2} justifyContent="flex-end">
              {onCancel && (
                <Button
                  variant="outlined"
                  onClick={onCancel}
                  disabled={submitLoading}
                >
                  取消
                </Button>
              )}
              
              <Button
                type="button"
                variant="text"
                onClick={() => reset()}
                disabled={submitLoading || !isDirty}
              >
                重置
              </Button>
              
              <Button
                type="submit"
                variant="contained"
                disabled={!isValid || submitLoading}
              >
                {submitLoading ? '提交中...' : '提交'}
              </Button>
            </Stack>
          </Stack>
        </form>
      </CardContent>
    </Card>
  );
};

export default FormComponentTemplate;