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
  Box
} from "@mui/material";
import { TimelineGroup } from "@/store/timeline/types";

// Zod validation schema
const groupSchema = z.object({
  content: z.string().min(1, "分组名称不能为空"),
  order: z.number().optional()
});

type FormData = z.infer<typeof groupSchema>;

interface GroupFormProps {
  initialData?: Partial<TimelineGroup>;
  onSubmit: (data: Omit<TimelineGroup, 'id'>) => void;
  onCancel: () => void;
  formId?: string;
}

export default function GroupForm({
  initialData,
  onSubmit,
  onCancel,
  formId = "group-form"
}: GroupFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<FormData>({
    resolver: zodResolver(groupSchema),
    defaultValues: {
      content: initialData?.content || '',
      order: initialData?.order || 1
    }
  });

  const handleFormSubmit = async (data: FormData) => {
    try {
      onSubmit(data);
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  return (
    <Box component="form" id={formId} onSubmit={handleSubmit(handleFormSubmit)}>
      <Stack spacing={3}>
        {/* 分组名称 */}
        <FormControl fullWidth error={!!errors.content}>
          <FormLabel>分组名称 *</FormLabel>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <OutlinedInput
                {...field}
                size="small"
                fullWidth
                placeholder="请输入分组名称"
              />
            )}
          />
          {errors.content && (
            <FormHelperText>{errors.content.message}</FormHelperText>
          )}
        </FormControl>

        {/* 排序顺序 */}
        <FormControl fullWidth error={!!errors.order}>
          <FormLabel>排序顺序</FormLabel>
          <Controller
            name="order"
            control={control}
            render={({ field }) => (
              <OutlinedInput
                {...field}
                type="number"
                size="small"
                fullWidth
                placeholder="数字越小越靠前"
                inputProps={{ min: 1, max: 999 }}
                onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
              />
            )}
          />
          {errors.order && (
            <FormHelperText>{errors.order.message}</FormHelperText>
          )}
        </FormControl>
      </Stack>
    </Box>
  );
}