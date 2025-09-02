import React, { memo, useMemo } from "react";
import { Controller } from "react-hook-form";
import {
  TextField,
  Select,
  MenuItem,
  Switch,
  Checkbox,
  Radio,
  RadioGroup,
  FormControl,
  FormLabel,
  FormControlLabel,
  FormGroup,
  FormHelperText,
  InputLabel,
  Box,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { FormFieldProps } from "../types";
import dayjs from "dayjs";

export const FormField: React.FC<FormFieldProps> = memo(
  ({ field, control, watch, setValue, errors }) => {
    const watchedValues = watch();

    // 使用 useMemo 缓存计算结果，避免不必要的重新计算
    const fieldState = useMemo(() => {
      // 获取依赖字段的值，只有依赖值变化时才重新计算
      const dependencies = field.dependencies || [];
      const dependencyValues = dependencies.reduce(
        (acc, dep) => {
          acc[dep] = watchedValues[dep];
          return acc;
        },
        {} as Record<string, any>
      );

      // 计算可见性
      const isVisible = field.visibleWhen
        ? field.visibleWhen(watchedValues)
        : !field.hidden;

      // 计算禁用状态
      const isDisabled = field.disableWhen
        ? field.disableWhen(watchedValues)
        : field.disabled;

      // 获取动态选项
      const options = field.optionsWhen
        ? field.optionsWhen(watchedValues)
        : field.options;

      return {
        isVisible,
        isDisabled,
        options,
        dependencyValues,
      };
    }, [
      field.dependencies,
      field.visibleWhen,
      field.disableWhen,
      field.optionsWhen,
      field.hidden,
      field.disabled,
      field.options,
      // 只监听依赖字段的值，而不是整个 watchedValues
      ...(field.dependencies || []).map((dep) => watchedValues[dep]),
    ]);

    const { isVisible, isDisabled, options } = fieldState;

    if (!isVisible) {
      return null;
    }

    // 使用 useMemo 缓存渲染函数，避免每次都重新创建
    const renderField = useMemo(() => {
      const createField = () => {
        switch (field.type) {
          case "text":
            return (
              <TextField
                fullWidth
                variant="outlined"
                placeholder={field.placeholder}
                disabled={isDisabled}
                multiline={false}
                error={!!errors[field.name]}
              />
            );

          case "textarea":
            return (
              <TextField
                fullWidth
                variant="outlined"
                placeholder={field.placeholder}
                disabled={isDisabled}
                multiline
                rows={4}
                error={!!errors[field.name]}
              />
            );

          case "number":
            return (
              <TextField
                fullWidth
                variant="outlined"
                type="number"
                placeholder={field.placeholder}
                disabled={isDisabled}
                error={!!errors[field.name]}
              />
            );

          case "select":
            return (
              <FormControl
                fullWidth
                variant="outlined"
                error={!!errors[field.name]}
              >
                <InputLabel>{field.placeholder}</InputLabel>
                <Select
                  disabled={isDisabled}
                  label={field.placeholder}
                  error={!!errors[field.name]}
                >
                  {options?.map((option) => (
                    <MenuItem
                      key={option.value}
                      value={option.value}
                      disabled={option.disabled}
                    >
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            );

          case "date":
            return (
              <DatePicker
                disabled={isDisabled}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    variant: "outlined",
                    error: !!errors[field.name],
                  },
                }}
              />
            );

          case "switch":
            return (
              <FormControlLabel
                control={<Switch disabled={isDisabled} />}
                label=""
              />
            );

          case "checkbox":
            return (
              <FormGroup>
                {options?.map((option) => (
                  <FormControlLabel
                    key={option.value}
                    control={
                      <Checkbox
                        disabled={isDisabled || option.disabled}
                        value={option.value}
                      />
                    }
                    label={option.label}
                  />
                ))}
              </FormGroup>
            );

          case "radio":
            return (
              <RadioGroup>
                {options?.map((option) => (
                  <FormControlLabel
                    key={option.value}
                    value={option.value}
                    control={<Radio disabled={isDisabled || option.disabled} />}
                    label={option.label}
                  />
                ))}
              </RadioGroup>
            );

          default:
            return (
              <TextField
                fullWidth
                variant="outlined"
                placeholder={field.placeholder}
                disabled={isDisabled}
                error={!!errors[field.name]}
              />
            );
        }
      };

      return createField();
    }, [field.type, field.placeholder, isDisabled, options]);

    return (
      <Box sx={{ gridColumn: `span ${field.colSpan || 1}` }}>
        <FormControl fullWidth error={!!errors[field.name]}>
          <FormLabel
            sx={{
              mb: 1,
              color: "text.primary",
              fontWeight: 500,
              "& .required-asterisk": {
                color: "error.main",
                ml: 0.5,
              },
            }}
          >
            {field.label}
            {field.required && <span className="required-asterisk">*</span>}
          </FormLabel>

          <Controller
            name={field.name}
            control={control}
            defaultValue={
              field.defaultValue !== undefined 
                ? field.defaultValue 
                : field.type === "switch" 
                  ? false 
                  : field.type === "checkbox" 
                    ? [] 
                    : field.type === "date" 
                      ? null 
                      : ""
            }
            rules={{
              required: field.required ? `${field.label}是必填项` : false,
              ...field.rules,
            }}
            render={({ field: controllerField }) => (
              <Box>
                {React.cloneElement(renderField, {
                  ...controllerField,
                  value: (() => {
                    if (controllerField.value === undefined) {
                      return field.type === "checkbox" ? [] : field.type === "date" ? null : "";
                    }
                    if (field.type === "date" && controllerField.value && typeof controllerField.value === "string") {
                      return dayjs(controllerField.value);
                    }
                    return controllerField.value;
                  })(),
                  onChange: (value: any) => {
                    const finalValue =
                      field.type === "switch"
                        ? value?.target?.checked !== undefined 
                          ? value.target.checked 
                          : value
                        : field.type === "date"
                          ? value ? value.format('YYYY-MM-DD') : null
                          : field.type === "checkbox"
                            ? value
                            : value?.target?.value !== undefined
                              ? value.target.value
                              : value;

                    controllerField.onChange(finalValue);
                    setValue(field.name, finalValue);
                  },
                })}
                {errors[field.name] && (
                  <FormHelperText error>
                    {errors[field.name]?.message}
                  </FormHelperText>
                )}
              </Box>
            )}
          />
        </FormControl>
      </Box>
    );
  },
  (prevProps, nextProps) => {
    // 自定义比较函数，只有相关依赖变化时才重新渲染
    const {
      field: prevField,
      watch: prevWatch,
      errors: prevErrors,
    } = prevProps;
    const {
      field: nextField,
      watch: nextWatch,
      errors: nextErrors,
    } = nextProps;

    // 字段配置变化检查
    if (JSON.stringify(prevField) !== JSON.stringify(nextField)) {
      return false;
    }

    // 错误状态变化检查
    if (prevErrors[nextField.name] !== nextErrors[nextField.name]) {
      return false;
    }

    // 依赖字段值变化检查
    const dependencies = nextField.dependencies || [];
    const prevWatchedValues = prevWatch();
    const nextWatchedValues = nextWatch();

    for (const dep of dependencies) {
      if (prevWatchedValues[dep] !== nextWatchedValues[dep]) {
        return false;
      }
    }

    // 当前字段值变化检查
    if (
      prevWatchedValues[nextField.name] !== nextWatchedValues[nextField.name]
    ) {
      return false;
    }

    return true;
  }
);
