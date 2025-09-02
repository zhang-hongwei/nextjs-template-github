import React, { useCallback } from "react";
import { Grid } from "@mui/material";
import { FormProvider } from "react-hook-form";

/**
 * 功能概览：
 * - 完全受控（React Hook Form）
 * - Zod 校验
 * - 动态布局（每个字段可配置 xs/sm/md/lg/xl）
 * - 高级字段联动（多字段、显示/禁用、动态选项）
 * - onFormDataChange 防抖
 * - 默认值来源优先级：URL 查询参数 > localStorage > options.defaultValue
 * - 错误统一提示（表单顶部集中展示）
 * - 异步选项懒加载（首次聚焦时加载）
 * - 折叠状态记忆（localStorage）
 *
 * 注：本文件实现的是一个"可配置的搜索面板"组件，
 * 通过传入 fields 配置与 zod schema 来驱动渲染与校验。
 */

// 导入类型
export type {
  GridSpan,
  Option,
  FieldType,
  FieldVisibilityFn,
  FieldDisabledFn,
  FieldOnChangeFn,
  AsyncOptionsFn,
  SearchField,
  SearchPanelProps,
} from "./types";

// 导入组件和hooks
import { ErrorDisplay } from "./components/ErrorDisplay";
import { SearchField as SearchFieldComponent } from "./components/SearchField";
import { ActionButtons } from "./components/ActionButtons";
import { useSearchForm } from "./hooks/useSearchForm";
import { useCollapse } from "./hooks/useCollapse";
import { useAsyncOptions } from "./hooks/useAsyncOptions";
import { SEARCH_CONSTANTS } from "./constants";
import type {
  SearchPanelProps,
  FieldChangeContext,
  SearchField,
} from "./types";

function Search<TForm extends Record<string, unknown>>({
  fields,
  schema,
  onSearch,
  onReset,
  onFormDataChange,
  defaultCollapsed = true,
  sx = {},
  collapsedCount = SEARCH_CONSTANTS.DEFAULT_COLLAPSED_COUNT,
  fieldsPerRow = SEARCH_CONSTANTS.DEFAULT_FIELDS_PER_ROW,
  storageKey = SEARCH_CONSTANTS.DEFAULT_STORAGE_KEY,
}: SearchPanelProps<TForm>) {
  // 使用自定义hooks管理状态
  const { form, handleSubmit, reset, setValue, getValues, errorList } =
    useSearchForm({
      fields,
      schema,
      storageKey,
      onFormDataChange,
      onSearch,
      onReset,
    });

  const { collapsed, toggle: toggleCollapse } = useCollapse({
    defaultCollapsed,
    storageKey,
  });

  const { loadOptions, getOptions } = useAsyncOptions<TForm>();

  // 字段变化处理函数
  const handleFieldChange = useCallback(
    (fieldKey: keyof TForm, value: unknown, field: SearchField<TForm>) => {
      setValue(fieldKey as any, value as any);

      if (field.onChange) {
        const context: FieldChangeContext<TForm> = {
          setValue: (name, val) => setValue(name as any, val as any),
          getValues,
        };
        field.onChange(value, context);
      }
    },
    [setValue, getValues]
  );

  // 字段聚焦处理函数
  const handleFieldFocus = useCallback(
    (field: SearchField<TForm>) => {
      loadOptions(field, getValues);
    },
    [loadOptions, getValues]
  );

  // 折叠时仅展示前 N 个字段
  const visibleFields = collapsed ? fields.slice(0, collapsedCount) : fields;

  return (
    <FormProvider {...form}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={1}>
          <ErrorDisplay errors={errorList} />

          {visibleFields.map((field) => (
            <SearchFieldComponent
              key={String(field.key)}
              field={field}
              onFieldChange={handleFieldChange}
              onFieldFocus={handleFieldFocus}
              getFieldOptions={getOptions}
              totalFieldsCount={visibleFields.length}
            />
          ))}

          <ActionButtons
            onReset={reset}
            onToggleCollapse={toggleCollapse}
            collapsed={collapsed}
            showCollapseButton={fields.length > collapsedCount}
            fieldsCount={visibleFields.length}
            fieldsPerRow={fieldsPerRow}
          />
        </Grid>
      </form>
    </FormProvider>
  );
}

export default Search;
