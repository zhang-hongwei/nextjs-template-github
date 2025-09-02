/**
 * Minimals Dashboard 布局和间距系统
 * 定义页面布局、容器、网格等布局相关的样式规范
 */

import { minimalsSpacing, minimalsRadius, minimalsShadows } from "./theme";

// 布局容器配置
export const minimalsLayout = {
  // 页面容器
  container: {
    maxWidth: '1440px',
    padding: `0 ${minimalsSpacing['3xl']}`,
    margin: '0 auto',
  },

  // 侧边栏配置
  sidebar: {
    width: '280px',
    collapsedWidth: '88px',
    backgroundColor: '#FFFFFF',
    borderRight: 'none',
    boxShadow: minimalsShadows.lg,
  },

  // 顶部导航栏
  header: {
    height: '80px',
    backgroundColor: '#FFFFFF',
    borderBottom: 'none',
    boxShadow: minimalsShadows.sm,
    padding: `0 ${minimalsSpacing['4xl']}`,
  },

  // 主内容区域
  main: {
    padding: minimalsSpacing['4xl'],
    backgroundColor: '#F9FAFB',
    minHeight: 'calc(100vh - 80px)',
  },

  // 卡片网格布局
  cardGrid: {
    gap: minimalsSpacing['3xl'],
    gridTemplateColumns: {
      xs: '1fr',
      sm: 'repeat(2, 1fr)',
      md: 'repeat(3, 1fr)',
      lg: 'repeat(4, 1fr)',
    },
  },

  // 仪表板网格
  dashboardGrid: {
    gap: minimalsSpacing['3xl'],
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
    borderRadius: minimalsRadius.lg,
    boxShadow: minimalsShadows.card,
    overflow: 'hidden',
  },

  // 表单容器
  formContainer: {
    maxWidth: '640px',
    backgroundColor: '#FFFFFF',
    borderRadius: minimalsRadius.lg,
    padding: minimalsSpacing['5xl'],
    boxShadow: minimalsShadows.card,
  },
} as const;

// 响应式断点配置
export const minimalsBreakpoints = {
  values: {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536,
  },
} as const;

// 页面布局组件样式
export const minimalsPageStyles = {
  // 页面标题区域
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: minimalsSpacing['4xl'],
    padding: `${minimalsSpacing['3xl']} 0`,
  },

  // 页面标题
  pageTitle: {
    fontSize: '32px',
    fontWeight: 700,
    color: '#212B36',
    margin: 0,
    lineHeight: 1.25,
  },

  // 页面副标题
  pageSubtitle: {
    fontSize: '16px',
    fontWeight: 400,
    color: '#637381',
    marginTop: '8px',
    lineHeight: 1.5,
  },

  // 面包屑导航
  breadcrumb: {
    fontSize: '14px',
    color: '#637381',
    marginBottom: minimalsSpacing.xl,
    fontWeight: 500,
  },

  // 统计卡片
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: minimalsRadius.lg,
    padding: minimalsSpacing['3xl'],
    boxShadow: minimalsShadows.card,
    border: 'none',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    '&:hover': {
      boxShadow: minimalsShadows.xl,
      transform: 'translateY(-4px)',
    },
  },

  // 统计数值
  statsValue: {
    fontSize: '40px',
    fontWeight: 800,
    color: '#212B36',
    lineHeight: 1.2,
  },

  // 统计标签
  statsLabel: {
    fontSize: '14px',
    fontWeight: 600,
    color: '#637381',
    marginTop: '8px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },

  // 统计变化
  statsChange: {
    fontSize: '14px',
    fontWeight: 600,
    marginTop: '12px',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  },

  // 图表容器
  chartContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: minimalsRadius.lg,
    padding: minimalsSpacing['3xl'],
    boxShadow: minimalsShadows.card,
    border: 'none',
    height: '420px',
  },

  // 列表项
  listItem: {
    padding: `${minimalsSpacing.lg} ${minimalsSpacing.xl}`,
    borderBottom: '1px solid rgba(145, 158, 171, 0.2)',
    transition: 'background-color 0.2s',
    borderRadius: minimalsRadius.sm,
    margin: `0 ${minimalsSpacing.sm}`,
    '&:hover': {
      backgroundColor: 'rgba(0, 167, 111, 0.04)',
    },
    '&:last-child': {
      borderBottom: 'none',
    },
  },

  // 操作按钮组
  actionGroup: {
    display: 'flex',
    gap: minimalsSpacing.md,
    alignItems: 'center',
  },

  // 搜索栏
  searchBar: {
    backgroundColor: '#FFFFFF',
    borderRadius: minimalsRadius.lg,
    padding: `${minimalsSpacing.md} ${minimalsSpacing.xl}`,
    border: '1.5px solid rgba(145, 158, 171, 0.2)',
    boxShadow: minimalsShadows.xs,
    minWidth: '320px',
  },

  // 过滤器容器
  filterContainer: {
    display: 'flex',
    gap: minimalsSpacing.xl,
    alignItems: 'center',
    marginBottom: minimalsSpacing['3xl'],
    padding: minimalsSpacing.xl,
    backgroundColor: '#FFFFFF',
    borderRadius: minimalsRadius.lg,
    boxShadow: minimalsShadows.card,
  },

  // 空状态
  emptyState: {
    textAlign: 'center',
    padding: `${minimalsSpacing['6xl']} ${minimalsSpacing['3xl']}`,
    color: '#637381',
  },

  // 加载状态
  loadingState: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: minimalsSpacing['5xl'],
  },

  // 分割线
  divider: {
    borderColor: 'rgba(145, 158, 171, 0.2)',
    margin: `${minimalsSpacing['2xl']} 0`,
  },

  // 标签组
  tagGroup: {
    display: 'flex',
    gap: minimalsSpacing.sm,
    flexWrap: 'wrap',
    alignItems: 'center',
  },

  // 头像组
  avatarGroup: {
    display: 'flex',
    alignItems: 'center',
    '& .MuiAvatar-root': {
      marginLeft: '-8px',
      border: '2px solid #FFFFFF',
      '&:first-of-type': {
        marginLeft: 0,
      },
    },
  },
} as const;

// 暗色模式布局样式
export const minimalsDarkPageStyles = {
  ...minimalsPageStyles,
  pageTitle: {
    ...minimalsPageStyles.pageTitle,
    color: '#FFFFFF',
  },
  pageSubtitle: {
    ...minimalsPageStyles.pageSubtitle,
    color: '#919EAB',
  },
  breadcrumb: {
    ...minimalsPageStyles.breadcrumb,
    color: '#919EAB',
  },
  statsCard: {
    ...minimalsPageStyles.statsCard,
    backgroundColor: '#212B36',
  },
  statsValue: {
    ...minimalsPageStyles.statsValue,
    color: '#FFFFFF',
  },
  statsLabel: {
    ...minimalsPageStyles.statsLabel,
    color: '#919EAB',
  },
  chartContainer: {
    ...minimalsPageStyles.chartContainer,
    backgroundColor: '#212B36',
  },
  listItem: {
    ...minimalsPageStyles.listItem,
    borderBottom: '1px solid rgba(145, 158, 171, 0.2)',
    '&:hover': {
      backgroundColor: 'rgba(0, 167, 111, 0.08)',
    },
  },
  searchBar: {
    ...minimalsPageStyles.searchBar,
    backgroundColor: '#212B36',
    border: '1.5px solid rgba(145, 158, 171, 0.2)',
  },
  filterContainer: {
    ...minimalsPageStyles.filterContainer,
    backgroundColor: '#212B36',
  },
  emptyState: {
    ...minimalsPageStyles.emptyState,
    color: '#919EAB',
  },
} as const;

// 导出类型
export type MinimalsLayout = typeof minimalsLayout;
export type MinimalsBreakpoints = typeof minimalsBreakpoints;
export type MinimalsPageStyles = typeof minimalsPageStyles;
