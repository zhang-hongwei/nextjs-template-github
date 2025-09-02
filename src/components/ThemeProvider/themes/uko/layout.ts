/**
 * Uko Dashboard 布局和间距系统
 * 定义页面布局、容器、网格等布局相关的样式规范
 */

import { ukoSpacing, ukoRadius, ukoShadows } from "./theme";

// 布局容器配置
export const ukoLayout = {
  // 页面容器
  container: {
    maxWidth: '1440px',
    padding: `0 ${ukoSpacing['2xl']}`,
    margin: '0 auto',
  },

  // 侧边栏配置
  sidebar: {
    width: '280px',
    collapsedWidth: '80px',
    backgroundColor: '#FFFFFF',
    borderRight: '1px solid rgba(17, 25, 39, 0.08)',
    boxShadow: ukoShadows.sm,
  },

  // 顶部导航栏
  header: {
    height: '72px',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid rgba(17, 25, 39, 0.08)',
    boxShadow: ukoShadows.xs,
    padding: `0 ${ukoSpacing['3xl']}`,
  },

  // 主内容区域
  main: {
    padding: ukoSpacing['3xl'],
    backgroundColor: '#FAFBFC',
    minHeight: 'calc(100vh - 72px)',
  },

  // 卡片网格布局
  cardGrid: {
    gap: ukoSpacing['2xl'],
    gridTemplateColumns: {
      xs: '1fr',
      sm: 'repeat(2, 1fr)',
      md: 'repeat(3, 1fr)',
      lg: 'repeat(4, 1fr)',
    },
  },

  // 仪表板网格
  dashboardGrid: {
    gap: ukoSpacing['2xl'],
    gridTemplateColumns: {
      xs: '1fr',
      md: 'repeat(2, 1fr)',
      lg: 'repeat(3, 1fr)',
      xl: 'repeat(4, 1fr)',
    },
  },

  // 表格容器
  tableContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: ukoRadius.lg,
    boxShadow: ukoShadows.card,
    overflow: 'hidden',
  },

  // 表单容器
  formContainer: {
    maxWidth: '600px',
    backgroundColor: '#FFFFFF',
    borderRadius: ukoRadius.lg,
    padding: ukoSpacing['4xl'],
    boxShadow: ukoShadows.card,
  },
} as const;

// 响应式断点配置
export const ukoBreakpoints = {
  values: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536,
  },
} as const;

// 页面布局组件样式
export const ukoPageStyles = {
  // 页面标题区域
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: ukoSpacing['3xl'],
    padding: `${ukoSpacing['2xl']} 0`,
  },

  // 页面标题
  pageTitle: {
    fontSize: '28px',
    fontWeight: 700,
    color: 'rgba(17, 25, 39, 0.87)',
    margin: 0,
  },

  // 页面副标题
  pageSubtitle: {
    fontSize: '16px',
    fontWeight: 400,
    color: 'rgba(17, 25, 39, 0.6)',
    marginTop: '4px',
  },

  // 面包屑导航
  breadcrumb: {
    fontSize: '14px',
    color: 'rgba(17, 25, 39, 0.6)',
    marginBottom: ukoSpacing.lg,
  },

  // 统计卡片
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: ukoRadius.lg,
    padding: ukoSpacing['2xl'],
    boxShadow: ukoShadows.card,
    border: '1px solid rgba(17, 25, 39, 0.08)',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      boxShadow: ukoShadows.lg,
      transform: 'translateY(-2px)',
    },
  },

  // 统计数值
  statsValue: {
    fontSize: '32px',
    fontWeight: 700,
    color: 'rgba(17, 25, 39, 0.87)',
    lineHeight: 1.2,
  },

  // 统计标签
  statsLabel: {
    fontSize: '14px',
    fontWeight: 500,
    color: 'rgba(17, 25, 39, 0.6)',
    marginTop: '4px',
  },

  // 统计变化
  statsChange: {
    fontSize: '12px',
    fontWeight: 500,
    marginTop: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  },

  // 图表容器
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: ukoRadius.lg,
    padding: ukoSpacing['2xl'],
    boxShadow: ukoShadows.card,
    border: '1px solid rgba(17, 25, 39, 0.08)',
    height: '400px',
  },

  // 列表项
  listItem: {
    padding: `${ukoSpacing.md} ${ukoSpacing.lg}`,
    borderBottom: '1px solid rgba(17, 25, 39, 0.08)',
    transition: 'background-color 0.2s',
    '&:hover': {
      backgroundColor: 'rgba(33, 150, 243, 0.04)',
    },
    '&:last-child': {
      borderBottom: 'none',
    },
  },

  // 操作按钮组
  actionGroup: {
    display: 'flex',
    gap: ukoSpacing.sm,
    alignItems: 'center',
  },

  // 搜索栏
  searchBar: {
    backgroundColor: '#FFFFFF',
    borderRadius: ukoRadius.lg,
    padding: `${ukoSpacing.sm} ${ukoSpacing.lg}`,
    border: '1px solid rgba(17, 25, 39, 0.12)',
    boxShadow: ukoShadows.xs,
    minWidth: '300px',
  },

  // 过滤器容器
  filterContainer: {
    display: 'flex',
    gap: ukoSpacing.lg,
    alignItems: 'center',
    marginBottom: ukoSpacing['2xl'],
    padding: ukoSpacing.lg,
    backgroundColor: '#FFFFFF',
    borderRadius: ukoRadius.lg,
    border: '1px solid rgba(17, 25, 39, 0.08)',
  },

  // 空状态
  emptyState: {
    textAlign: 'center',
    padding: `${ukoSpacing['5xl']} ${ukoSpacing['2xl']}`,
    color: 'rgba(17, 25, 39, 0.6)',
  },

  // 加载状态
  loadingState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: ukoSpacing['4xl'],
  },
} as const;

// 暗色模式布局样式
export const ukoDarkPageStyles = {
  ...ukoPageStyles,
  pageTitle: {
    ...ukoPageStyles.pageTitle,
    color: 'rgba(255, 255, 255, 0.87)',
  },
  pageSubtitle: {
    ...ukoPageStyles.pageSubtitle,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  breadcrumb: {
    ...ukoPageStyles.breadcrumb,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  statsCard: {
    ...ukoPageStyles.statsCard,
    backgroundColor: '#161B2D',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  statsValue: {
    ...ukoPageStyles.statsValue,
    color: 'rgba(255, 255, 255, 0.87)',
  },
  statsLabel: {
    ...ukoPageStyles.statsLabel,
    color: 'rgba(255, 255, 255, 0.6)',
  },
  chartContainer: {
    ...ukoPageStyles.chartContainer,
    backgroundColor: '#161B2D',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  listItem: {
    ...ukoPageStyles.listItem,
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    '&:hover': {
      backgroundColor: 'rgba(33, 150, 243, 0.08)',
    },
  },
  searchBar: {
    ...ukoPageStyles.searchBar,
    backgroundColor: '#161B2D',
    border: '1px solid rgba(255, 255, 255, 0.12)',
  },
  filterContainer: {
    ...ukoPageStyles.filterContainer,
    backgroundColor: '#161B2D',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  emptyState: {
    ...ukoPageStyles.emptyState,
    color: 'rgba(255, 255, 255, 0.6)',
  },
} as const;

// 导出类型
export type UkoLayout = typeof ukoLayout;
export type UkoBreakpoints = typeof ukoBreakpoints;
export type UkoPageStyles = typeof ukoPageStyles;
