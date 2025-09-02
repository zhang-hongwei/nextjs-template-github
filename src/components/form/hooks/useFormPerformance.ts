import { useMemo } from 'react';

/**
 * 表单字段依赖计算缓存 Hook
 * 用于优化大表单中的联动计算性能
 */
export const useFieldDependencyCache = (
  fields: any[],
  watchedValues: Record<string, any>
) => {
  return useMemo(() => {
    const dependencyMap = new Map<string, Set<string>>();
    const computeCache = new Map<string, any>();
    
    // 构建依赖关系图
    fields.forEach(field => {
      if (field.dependencies?.length) {
        dependencyMap.set(field.name, new Set(field.dependencies));
      }
    });
    
    // 计算字段状态的缓存函数
    const getFieldState = (fieldName: string, field: any) => {
      const cacheKey = `${fieldName}_${JSON.stringify(
        field.dependencies?.map((dep: string) => watchedValues[dep])
      )}`;
      
      if (computeCache.has(cacheKey)) {
        return computeCache.get(cacheKey);
      }
      
      const state = {
        isVisible: field.visibleWhen 
          ? field.visibleWhen(watchedValues) 
          : !field.hidden,
        isDisabled: field.disableWhen 
          ? field.disableWhen(watchedValues) 
          : field.disabled,
        options: field.optionsWhen 
          ? field.optionsWhen(watchedValues) 
          : field.options
      };
      
      computeCache.set(cacheKey, state);
      return state;
    };
    
    return { dependencyMap, getFieldState };
  }, [fields, watchedValues]);
};

/**
 * 表单性能监控 Hook
 * 用于开发环境下监控表单渲染性能
 */
export const useFormPerformanceMonitor = (fields: any[], watchedValues: any) => {
  return useMemo(() => {
    if (process.env.NODE_ENV === 'development') {
      const start = performance.now();
      
      const stats = {
        fieldsCount: fields.length,
        visibleFieldsCount: fields.filter(f => 
          f.visibleWhen ? f.visibleWhen(watchedValues) : !f.hidden
        ).length,
        dependentFieldsCount: fields.filter(f => f.dependencies?.length).length,
        computeTime: 0
      };
      
      stats.computeTime = performance.now() - start;
      
      // 性能警告
      if (stats.computeTime > 16) { // 超过一帧时间
        console.warn('表单渲染耗时较长:', stats);
      }
      
      return stats;
    }
    return null;
  }, [fields, watchedValues]);
};