import { z } from "zod";

export interface GridSpan {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
}

export interface Option {
  label: string;
  value: unknown;
  [key: string]: unknown;
}

export type FieldType = "text" | "select" | "dateRangeSelect" | "custom";

export type FieldVisibilityFn<T> = (values: T) => boolean;
export type FieldDisabledFn<T> = (values: T) => boolean;

export interface FieldChangeContext<T> {
  setValue: (name: keyof T, value: unknown) => void;
  getValues: () => T;
}

export type FieldOnChangeFn<T> = (
  value: unknown,
  context: FieldChangeContext<T>
) => void;

export interface AsyncOptionsContext<T> {
  getValues: () => T;
  signal?: AbortSignal;
}

export type AsyncOptionsFn<T> = (context: AsyncOptionsContext<T>) => Promise<Option[]>;

export interface SearchField<TForm extends Record<string, unknown>> {
  key: keyof TForm;
  type: FieldType;
  label?: string;
  placeholder?: string;
  grid?: GridSpan;
  defaultValue?: TForm[keyof TForm];
  value?: TForm[keyof TForm];
  options?: Option[];
  asyncOptions?: AsyncOptionsFn<TForm>;
  customkey?: string;
  customLabel?: string;
  field?: string;
  refresh?: boolean;
  visible?: boolean | FieldVisibilityFn<TForm>;
  disabled?: boolean | FieldDisabledFn<TForm>;
  onChange?: FieldOnChangeFn<TForm>;
  props?: Record<string, unknown>;
}

export interface SearchPanelProps<TForm extends Record<string, unknown>> {
  fields: SearchField<TForm>[];
  schema: z.ZodType<TForm>;
  onSearch?: (values: TForm) => void;
  onReset?: (values: TForm) => void;
  onFormDataChange?: (values: TForm) => void;
  defaultCollapsed?: boolean;
  sx?: Record<string, unknown>;
  collapsedCount?: number;
  fieldsPerRow?: number; // 每行显示字段数量
  storageKey?: string;
}

export interface FormError {
  name: string;
  message: string;
}