"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Stack,
  FormControl,
  FormLabel,
  OutlinedInput,
  FormHelperText,
  Box,
  Chip
} from "@mui/material";
import Select from "@/components/select";
import { TimelineItem, TimelineGroup } from "@/store/timeline/types";

// Zod validation schema
const timelineItemSchema = z.object({
  content: z.string().min(1, "标题不能为空"),
  start: z.string().min(1, "开始时间不能为空"),
  end: z.string().optional(),
  type: z.enum(['point', 'box', 'range', 'background']),
  group: z.string().min(1, "请选择分组"),
  title: z.string().optional(),
  className: z.string().optional()
});

type FormData = z.infer<typeof timelineItemSchema>;

interface TimelineItemFormProps {
  initialData?: Partial<TimelineItem>;
  groups: TimelineGroup[];
  onSubmit: (data: Omit<TimelineItem, 'id'>) => void;
  onCancel: () => void;
  formId?: string;
}

const typeOptions = [
  { value: 'point', label: '时间点' },
  { value: 'box', label: '盒子' },
  { value: 'range', label: '时间段' },
  { value: 'background', label: '背景' }
];

export default function TimelineItemForm({
  initialData,
  groups,
  onSubmit,
  onCancel,
  formId = "timeline-item-form"
}: TimelineItemFormProps) {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<FormData>({
    resolver: zodResolver(timelineItemSchema),
    defaultValues: {
      content: initialData?.content || '',
      start: initialData?.start 
        ? new Date(initialData.start).toISOString().slice(0, 16)
        : new Date().toISOString().slice(0, 16),
      end: initialData?.end 
        ? new Date(initialData.end).toISOString().slice(0, 16)
        : '',
      type: initialData?.type || 'point',
      group: initialData?.group || '',
      title: initialData?.title || '',
      className: initialData?.className || ''
    }
  });

  const selectedType = watch('type');
  const isRangeType = selectedType === 'range' || selectedType === 'background';

  const handleFormSubmit = async (data: FormData) => {
    try {
      const formattedData = {
        ...data,
        start: new Date(data.start),
        end: data.end && isRangeType ? new Date(data.end) : undefined,
        title: data.title || undefined,
        className: data.className || undefined
      };

      onSubmit(formattedData);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  const groupOptions = groups.map(group => ({
    value: group.id,
    label: group.content
  }));

  return (
    <Box component="form" id={formId} onSubmit={handleSubmit(handleFormSubmit)}>
      <Stack spacing={3}>
        {/* 事件标题 */}
        <FormControl fullWidth error={!!errors.content}>
          <FormLabel>事件标题 *</FormLabel>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <OutlinedInput
                {...field}
                size="small"
                fullWidth
                placeholder="请输入事件标题"
              />
            )}
          />
          {errors.content && (
            <FormHelperText>{errors.content.message}</FormHelperText>
          )}
        </FormControl>

        {/* 事件类型 */}
        <FormControl fullWidth error={!!errors.type}>
          <FormLabel>事件类型 *</FormLabel>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={typeOptions}
                placeholder="请选择事件类型"
              />
            )}
          />
          {errors.type && (
            <FormHelperText>{errors.type.message}</FormHelperText>
          )}
        </FormControl>

        {/* 时间设置 */}
        <Stack direction="row" spacing={2}>
          <FormControl fullWidth error={!!errors.start}>
            <FormLabel>开始时间 *</FormLabel>
            <Controller
              name="start"
              control={control}
              render={({ field }) => (
                <OutlinedInput
                  {...field}
                  type="datetime-local"
                  size="small"
                  fullWidth
                />
              )}
            />
            {errors.start && (
              <FormHelperText>{errors.start.message}</FormHelperText>
            )}
          </FormControl>

          {isRangeType && (
            <FormControl fullWidth error={!!errors.end}>
              <FormLabel>
                结束时间 
                {selectedType === 'range' && ' *'}
              </FormLabel>
              <Controller
                name="end"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    type="datetime-local"
                    size="small"
                    fullWidth
                  />
                )}
              />
              {errors.end && (
                <FormHelperText>{errors.end.message}</FormHelperText>
              )}
            </FormControl>
          )}
        </Stack>

        {/* 分组选择 */}
        <FormControl fullWidth error={!!errors.group}>
          <FormLabel>所属分组 *</FormLabel>
          <Controller
            name="group"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={groupOptions}
                placeholder="请选择分组"
              />
            )}
          />
          {errors.group && (
            <FormHelperText>{errors.group.message}</FormHelperText>
          )}
        </FormControl>

        {/* 事件描述 */}
        <FormControl fullWidth>
          <FormLabel>事件描述</FormLabel>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <OutlinedInput
                {...field}
                size="small"
                fullWidth
                multiline
                rows={3}
                placeholder="请输入事件描述（可选）"
              />
            )}
          />
        </FormControl>

        {/* 自定义样式类 */}
        <FormControl fullWidth>
          <FormLabel>自定义样式类</FormLabel>
          <Controller
            name="className"
            control={control}
            render={({ field }) => (
              <OutlinedInput
                {...field}
                size="small"
                fullWidth
                placeholder="CSS类名（可选）"
              />
            )}
          />
        </FormControl>

        {/* 类型提示 */}
        <Box sx={{ mt: 2 }}>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip size="small" label="时间点：单个时间点事件" />
            <Chip size="small" label="时间段：有开始和结束时间" />
            <Chip size="small" label="盒子：可视化为矩形框" />
            <Chip size="small" label="背景：作为背景显示" />
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
}