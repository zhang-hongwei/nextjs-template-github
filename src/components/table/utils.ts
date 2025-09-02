import { ColumnItem } from './types';

/**
 * 获取行的唯一标识符
 */
export function getRowKey<T = any>(
  record: T, 
  rowKey?: string | ((record: T) => React.Key),
  index?: number
): React.Key {
  if (typeof rowKey === 'function') {
    return rowKey(record);
  }
  
  if (typeof rowKey === 'string') {
    return (record as any)[rowKey];
  }
  
  // 默认使用 id 或 _id 或索引
  return (record as any).id ?? (record as any)._id ?? index ?? 0;
}

/**
 * 为数据源添加内部字段
 */
export function addInternalFields<T = any>(
  dataSource: T[],
  rowSelection?: any,
  pagination?: any
): (T & { _id: React.Key; _index: number; _disabled: boolean })[] {
  if (!dataSource || !Array.isArray(dataSource)) {
    return [];
  }

  return dataSource.map((item, index) => {
    let _id: React.Key = '';
    
    if (rowSelection?.key) {
      _id = (item as any)[rowSelection.key];
    } else {
      _id = pagination?.currentPage 
        ? `${pagination.currentPage}_${index}` 
        : index;
    }

    return {
      ...item,
      _id,
      _index: index,
      _disabled: rowSelection?.disabled ? rowSelection.disabled(item) : false,
    };
  });
}

/**
 * 合并选择列和展开列到原始列中
 */
export function mergeSelectionAndExpandColumns<T = any>(
  columns: ColumnItem<T>[],
  rowSelection?: any,
  expandable?: any
): ColumnItem<T>[] {
  let mergedColumns: ColumnItem<T>[] = [...columns];

  // 添加选择列
  if (rowSelection) {
    const selectionColumn: ColumnItem<T> = {
      title: rowSelection.type === 'radio' ? ' ' : '复选框',
      key: rowSelection.type === 'radio' ? 'radio' : 'selection',
      dataIndex: rowSelection.type === 'radio' ? 'radio' : 'selection',
      width: '50px',
      maxWidth: '50px',
      fixed: 'left',
    };
    mergedColumns.unshift(selectionColumn);
  }

  // 添加展开列
  if (expandable) {
    const expandColumn: ColumnItem<T> = {
      title: '展开',
      key: 'expandable',
      dataIndex: 'expandable',
      width: '50px',
      maxWidth: '50px',
      fixed: 'left',
    };
    
    const insertIndex = rowSelection ? 1 : 0;
    mergedColumns.splice(insertIndex, 0, expandColumn);
  }

  return mergedColumns;
}

/**
 * 深拷贝函数
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as any;
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item)) as any;
  }
  
  if (typeof obj === 'object') {
    const cloned = {} as T;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        cloned[key] = deepClone(obj[key]);
      }
    }
    return cloned;
  }
  
  return obj;
}

/**
 * 防抖函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * 获取列的显示优先级（用于响应式）
 */
export function getColumnPriority<T = any>(column: ColumnItem<T>): 'high' | 'medium' | 'low' {
  // 固定列通常是高优先级
  if (column.fixed) {
    return 'high';
  }
  
  // 有渲染函数的列可能是重要的
  if (column.render) {
    return 'medium';
  }
  
  // 其他列为低优先级
  return 'low';
}

/**
 * 计算表格列的总宽度
 */
export function calculateTotalWidth<T = any>(columns: ColumnItem<T>[]): number {
  return columns.reduce((total, column) => {
    if (typeof column.width === 'number') {
      return total + column.width;
    }
    if (typeof column.width === 'string') {
      const numValue = parseInt(column.width, 10);
      return isNaN(numValue) ? total + 100 : total + numValue; // 默认100px
    }
    return total + 100; // 默认列宽
  }, 0);
}