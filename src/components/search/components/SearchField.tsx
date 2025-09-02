import React, { useMemo } from "react";
import { Grid, Box, OutlinedInput, FormLabel } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import type { SearchField } from "../types";
import { evalBool } from "../utils";

import Select from "../../select";
import DateRangePicker from "../../dateRangePicker";

interface SearchFieldProps<TForm extends Record<string, unknown>> {
  field: SearchField<TForm>;
  onFieldChange: (
    fieldKey: keyof TForm,
    value: unknown,
    field: SearchField<TForm>
  ) => void;
  onFieldFocus: (field: SearchField<TForm>) => void;
  getFieldOptions: (
    field: SearchField<TForm>
  ) => Array<{ label: string; value: unknown }>;
  totalFieldsCount?: number; // 总字段数，用于计算宽度
}

const fieldRenderers = {
  text: OutlinedInput,
  select: Select,
  dateRangeSelect: DateRangePicker,
  custom: (props: unknown) => <Box {...(props as object)} />,
} as const;

export function SearchField<TForm extends Record<string, unknown>>({
  field,
  onFieldChange,
  onFieldFocus,
  getFieldOptions,
  totalFieldsCount = 4,
}: SearchFieldProps<TForm>) {
  const { watch, control } = useFormContext<TForm>();
  const currentValues = watch();

  const isVisible = useMemo(
    () => evalBool(field.visible, currentValues),
    [field.visible, currentValues]
  );

  const isDisabled = useMemo(
    () => evalBool(field.disabled, currentValues),
    [field.disabled, currentValues]
  );

  // 动态计算网格大小：< 5个字段时宽度2，>= 5个字段时宽度3
  const fieldGridSize = totalFieldsCount < 5 ? 2 : 3;
  const grid = field.grid || { xs: fieldGridSize };
  const Component = fieldRenderers[field.type] || fieldRenderers.custom;

  if (!isVisible) return null;

  return (
    <Grid {...grid}>
      <Controller
        name={field.key as never}
        control={control}
        render={({ field: formField, fieldState }) => (
          <Box sx={{ width: "100%" }}>
            {field.label && (
              <FormLabel
                htmlFor={String(field.key)}
                sx={{
                  color: "rgba(255, 255, 255, 0.9)",
                  display: "block",
                  mb: 1,
                  fontSize: "14px",
                }}
              >
                {field.label}
              </FormLabel>
            )}
            <Component
              id={String(field.key)}
              name={String(field.key)}
              placeholder={field.placeholder}
              value={formField.value || ""}
              onChange={(e: any) => {
                const value = e.target ? e.target.value : e;
                formField.onChange(value);
                onFieldChange(field.key, value, field);
              }}
              onFocus={() => onFieldFocus(field)}
              options={getFieldOptions(field)}
              customKey={field.customkey || "value"}
              customLabel={field.customLabel || "label"}
              field={field.field}
              refresh={field.refresh}
              // disabled={isDisabled}
              error={!!fieldState.error}
              errorText={fieldState.error?.message}
              fullWidth
              {...(field.props || {})}
            />
          </Box>
        )}
      />
    </Grid>
  );
}
