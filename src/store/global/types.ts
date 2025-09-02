// ================== 全局Store相关类型 ==================

// 导航项类型定义
export interface NavItem {
  key: string;
  icon: React.ElementType | string; // Use string for icon class names
  label: string;
  href?: string;
  active?: boolean;
  hasDropdown?: boolean;
}

// 缩放比例状态
export interface ScaleState {
  x: number;
  y: number;
}

// 全局状态
export interface GlobalState {
  // 导航相关
  navItems: NavItem[];
  activeNavKey?: string;

  // Nav组件选择状态
  navSelected: string;

  // 页面缩放比例
  scale: ScaleState;

  // 其他全局状态可以在这里扩展
  isLoading: boolean;
}

// 全局操作接口
export interface GlobalActions {
  // 基础状态操作
  setState: (newState: Partial<GlobalState>) => void;
  setLoading: (loading: boolean) => void;

  // 导航相关操作
  setNavItems: (items: NavItem[]) => void;
  setActiveNav: (key: string) => void;
  updateNavItem: (key: string, updates: Partial<NavItem>) => void;

  // Nav组件选择操作
  setNavSelected: (selected: string) => void;

  // 缩放比例操作
  setScale: (scale: ScaleState) => void;
}

// 完整的全局Store类型
export type GlobalStore = GlobalState & GlobalActions;
