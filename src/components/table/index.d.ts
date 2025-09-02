// 导入新的类型定义
export * from './types';

// 保持向后兼容的类型别名
import { 
  CustomizedTableProps,
  CustomizedPaginationProps,
  TablePaginationConfig,
  ColumnItem,
  Order
} from './types';

export type CustomizedTablePropsType<T = any> = CustomizedTableProps<T>;
export type CustomizedPaginationPropsType = CustomizedPaginationProps;
export type TablePaginationType = TablePaginationConfig;
export type columnsItem<T = any> = ColumnItem<T>;

// 保留现有接口用于兼容性
export interface Data {
  id: number;
  calories: number;
  carbs: number;
  fat: number;
  name: string;
  protein: number;
}

export interface EnhancedTableToolbarProps {
  numSelected: number;
}

export interface columnItemType {
  name: string;
  key: string;
  render?: () => void;
}
