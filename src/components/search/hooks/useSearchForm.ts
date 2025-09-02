import { useMemo, useEffect } from "react";
import { useForm, useWatch, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import type { SearchField, FormError } from "../types";
import {
  parseUrlQuery,
  stringifyForUrl,
  createStorageKeys,
  getStoredValue,
  setStoredValue,
  createDebounce,
} from "../utils";
import { SEARCH_CONSTANTS } from "../constants";

interface UseSearchFormProps<TForm extends FieldValues> {
  fields: SearchField<TForm>[];
  schema: z.ZodType<TForm>;
  storageKey: string;
  onFormDataChange?: (values: TForm) => void;
  onSearch?: (values: TForm) => void;
  onReset?: (values: TForm) => void;
}

export function useSearchForm<TForm extends FieldValues>({
  fields,
  schema,
  storageKey,
  onFormDataChange,
  onSearch,
  onReset,
}: UseSearchFormProps<TForm>) {
  const storageKeys = createStorageKeys(storageKey);

  const defaultValues = useMemo(() => {
    const fromUrl = parseUrlQuery();
    const fromStorage = getStoredValue(storageKeys.values, {});

    const base = fields.reduce(
      (acc, field) => {
        const defaultValue =
          field.value ??
          field.defaultValue ??
          (field.type === "dateRangeSelect" ? [] : "");
        acc[field.key] = defaultValue;
        return acc;
      },
      {} as Record<keyof TForm, unknown>
    );

    return { ...base, ...fromStorage, ...fromUrl } as TForm;
  }, [fields, storageKeys.values]);

  const form = useForm<TForm>({
    defaultValues: defaultValues as any,
    resolver: zodResolver(schema as any) as any,
    mode: "onChange",
  });

  const { control, handleSubmit, reset, setValue, getValues, formState } = form;

  const errorList = useMemo<FormError[]>(() => {
    const entries = Object.entries(formState.errors || {});
    return entries
      .map(([name, error]) => ({
        name,
        message: (error as { message?: string })?.message || "Invalid value",
      }))
      .filter((item) => item.message);
  }, [formState.errors]);

  const debouncedEmit = useMemo(
    () =>
      createDebounce(
        ((values: TForm) => {
          onFormDataChange?.(values);
        }) as (...args: unknown[]) => void,
        SEARCH_CONSTANTS.DEBOUNCE_DELAY
      ),
    [onFormDataChange]
  );

  const allValues = useWatch({ control });

  useEffect(() => {
    debouncedEmit(allValues as TForm);
  }, [allValues, debouncedEmit]);

  const onSubmit = (data: TForm) => {
    setStoredValue(storageKeys.values, data);

    const query = stringifyForUrl(data as Record<string, unknown>);
    const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(null, "", url);

    onSearch?.(data);
  };

  const handleReset = () => {
    reset(defaultValues);
    setStoredValue(storageKeys.values, defaultValues);

    const query = stringifyForUrl(defaultValues as Record<string, unknown>);
    const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(null, "", url);

    onReset?.(defaultValues);
  };

  return {
    form,
    control,
    handleSubmit: handleSubmit(onSubmit as any),
    reset: handleReset,
    setValue,
    getValues,
    errorList,
  };
}
