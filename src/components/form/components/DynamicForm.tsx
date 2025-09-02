import React, { useMemo, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { Box, Button, Grid, Paper } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { FormField } from './FormField';
import { DynamicFormProps, FieldConfig } from '../types';

export const DynamicForm: React.FC<DynamicFormProps> = ({
  fields,
  schema,
  onSubmit,
  defaultValues = {},
  columns = 2,
  spacing = 2,
  className,
  loading = false,
  submitText = '提交',
  resetText = '重置',
  showReset = true
}) => {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues,
    mode: 'onChange'
  });

  const watchedValues = watch();

  // 使用 useMemo 缓存可见字段计算，避免每次渲染都重新计算
  const visibleFields = useMemo((): FieldConfig[] => {
    return fields.filter(field => {
      if (field.hidden) return false;
      if (field.visibleWhen) {
        return field.visibleWhen(watchedValues);
      }
      return true;
    });
  }, [fields, watchedValues]);

  // 使用 useCallback 缓存事件处理函数
  const handleFormSubmit = useCallback((data: any) => {
    if (schema) {
      try {
        const validatedData = schema.parse(data);
        onSubmit(validatedData);
      } catch (error) {
        console.error('Form validation error:', error);
      }
    } else {
      onSubmit(data);
    }
  }, [schema, onSubmit]);

  const handleReset = useCallback(() => {
    reset(defaultValues);
  }, [reset, defaultValues]);

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Paper className={className} sx={{ p: 3 }}>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <Grid 
            container 
            spacing={spacing}
            sx={{
              display: 'grid',
              gridTemplateColumns: `repeat(${columns}, 1fr)`,
              gap: spacing
            }}
          >
            {visibleFields.map((field) => (
              <FormField
                key={field.name}
                field={field}
                control={control}
                watch={watch}
                setValue={setValue}
                errors={errors}
              />
            ))}
          </Grid>

          <Box sx={{ mt: 3, display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
            {showReset && (
              <Button
                type="button"
                variant="outlined"
                onClick={handleReset}
                disabled={loading}
              >
                {resetText}
              </Button>
            )}
            <Button
              type="submit"
              variant="contained"
              disabled={loading}
            >
              {loading ? '提交中...' : submitText}
            </Button>
          </Box>
        </form>
      </Paper>
    </LocalizationProvider>
  );
};