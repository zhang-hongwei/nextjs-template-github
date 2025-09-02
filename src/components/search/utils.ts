export const createDebounce = <F extends (...args: unknown[]) => void>(
  fn: F,
  wait: number
) => {
  let timer: NodeJS.Timeout | null = null;
  return (...args: Parameters<F>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
};

export const parseUrlQuery = (): Record<string, unknown> => {
  if (typeof window === "undefined") return {};
  
  const params = new URLSearchParams(window.location.search);
  const obj: Record<string, unknown> = {};
  
  params.forEach((value, key) => {
    try {
      obj[key] = JSON.parse(value);
    } catch {
      obj[key] = value;
    }
  });
  
  return obj;
};

export const stringifyForUrl = (obj: Record<string, unknown>): string => {
  const params = new URLSearchParams();
  
  Object.entries(obj).forEach(([key, value]) => {
    if (value === undefined || value === "") return;
    params.set(key, typeof value === "string" ? value : JSON.stringify(value));
  });
  
  return params.toString();
};

export const evalBool = <T>(
  predicate: boolean | ((values: T) => boolean) | undefined,
  values: T
): boolean => {
  if (typeof predicate === "function") return predicate(values);
  return predicate ?? true;
};

export const createStorageKeys = (storageKey: string) => ({
  values: `${storageKey}:values`,
  collapsed: `${storageKey}:collapsed`,
} as const);

export const getStoredValue = <T>(key: string, defaultValue: T): T => {
  if (typeof window === "undefined") return defaultValue;
  
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const setStoredValue = (key: string, value: unknown): void => {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn("Failed to save to localStorage:", error);
  }
};