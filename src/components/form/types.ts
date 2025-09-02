export type FieldType = "text" | "number" | "select" | "date" | "textarea" | "switch" | "checkbox" | "radio";

export interface FieldOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface FieldConfig {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: FieldOption[];
  colSpan?: number;
  rules?: any;
  hidden?: boolean;
  disabled?: boolean;
  dependencies?: string[];
  visibleWhen?: (values: any) => boolean;
  disableWhen?: (values: any) => boolean;
  optionsWhen?: (values: any) => FieldOption[];
  defaultValue?: any;
  description?: string;
  required?: boolean;
}

export interface DynamicFormProps {
  fields: FieldConfig[];
  schema?: any;
  onSubmit: (data: any) => void;
  defaultValues?: Record<string, any>;
  columns?: 1 | 2 | 3;
  spacing?: number;
  className?: string;
  loading?: boolean;
  submitText?: string;
  resetText?: string;
  showReset?: boolean;
}

export interface FormFieldProps {
  field: FieldConfig;
  control: any;
  watch: any;
  setValue: any;
  errors: any;
}