import { useState, useEffect } from "react";
import { createStorageKeys, getStoredValue, setStoredValue } from "../utils";

interface UseCollapseProps {
  defaultCollapsed: boolean;
  storageKey: string;
}

export function useCollapse({ defaultCollapsed, storageKey }: UseCollapseProps) {
  const storageKeys = createStorageKeys(storageKey);
  
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    return getStoredValue(storageKeys.collapsed, defaultCollapsed);
  });

  useEffect(() => {
    setStoredValue(storageKeys.collapsed, collapsed);
  }, [collapsed, storageKeys.collapsed]);

  const toggle = () => setCollapsed(prev => !prev);

  return {
    collapsed,
    toggle,
  };
}