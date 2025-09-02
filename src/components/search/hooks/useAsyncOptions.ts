import { useState, useRef, useCallback } from "react";
import type { Option, SearchField, AsyncOptionsContext } from "../types";

interface AsyncOptionsState {
  cache: Record<string, Option[]>;
  loading: Record<string, boolean>;
  errors: Record<string, string>;
}

export function useAsyncOptions<TForm extends Record<string, unknown>>() {
  const [state, setState] = useState<AsyncOptionsState>({
    cache: {},
    loading: {},
    errors: {},
  });
  const abortControllersRef = useRef<Record<string, AbortController>>({});

  const loadOptions = useCallback(async (
    field: SearchField<TForm>,
    getValues: () => TForm
  ) => {
    if (!field.asyncOptions) return;
    
    const key = String(field.key);
    
    if (state.cache[key] || state.loading[key]) return;
    
    // Cancel previous request if exists
    if (abortControllersRef.current[key]) {
      abortControllersRef.current[key].abort();
    }
    
    const controller = new AbortController();
    abortControllersRef.current[key] = controller;
    
    setState(prev => ({
      ...prev,
      loading: { ...prev.loading, [key]: true },
      errors: { ...prev.errors, [key]: "" },
    }));

    try {
      const context: AsyncOptionsContext<TForm> = {
        getValues,
        signal: controller.signal,
      };
      
      const options = await field.asyncOptions(context);
      
      if (!controller.signal.aborted) {
        setState(prev => ({
          ...prev,
          cache: { ...prev.cache, [key]: options },
          loading: { ...prev.loading, [key]: false },
        }));
      }
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        setState(prev => ({
          ...prev,
          loading: { ...prev.loading, [key]: false },
          errors: { ...prev.errors, [key]: error.message },
        }));
      }
    } finally {
      delete abortControllersRef.current[key];
    }
  }, [state.cache, state.loading]);

  const getOptions = useCallback((field: SearchField<TForm>): Option[] => {
    if (field.asyncOptions) {
      return state.cache[String(field.key)] || [];
    }
    return field.options || [];
  }, [state.cache]);

  const isLoading = useCallback((field: SearchField<TForm>): boolean => {
    return state.loading[String(field.key)] || false;
  }, [state.loading]);

  const getError = useCallback((field: SearchField<TForm>): string | undefined => {
    return state.errors[String(field.key)] || undefined;
  }, [state.errors]);

  const clearCache = useCallback(() => {
    // Abort all pending requests
    Object.values(abortControllersRef.current).forEach(controller => {
      controller.abort();
    });
    
    abortControllersRef.current = {};
    setState({
      cache: {},
      loading: {},
      errors: {},
    });
  }, []);

  return {
    loadOptions,
    getOptions,
    isLoading,
    getError,
    clearCache,
  };
}