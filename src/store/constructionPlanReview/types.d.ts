import type { ApiResponse, PageData } from "@/types/api";

// 全局状态
export interface ConstructionPlanReviewState {}

// 全局操作接口
export interface ConstructionPlanReviewActions {
  // 基础状态操作
  setState: (newState: Partial<ConstructionPlanReviewState>) => void;
}

// 完整的全局Store类型
export type ConstructionPlanReviewStore = ConstructionPlanReviewState &
  ConstructionPlanReviewActions;

// ================== API 请求参数类型 ==================

/** 基础分页参数 */
export interface BasePaginationParams {
  /** 页码 */
  pageNo?: number;
  /** 页大小 */
  pageSize?: number;
}

/** 基础方案查询参数 */
export interface BaseSchemeParams extends BasePaginationParams {
  /** 方案编号 */
  schemeNo?: string;
}

/** 方案设备查询参数 */
export interface GetPageDeviceParams extends BaseSchemeParams {}

/** 方案人员查询参数（上级平台） */
export interface GetPagePersonParams extends BaseSchemeParams {
  /** 企业类型 */
  enterpriseType?: number;
}

/** 方案工具查询参数 */
export interface GetPageToolParams extends BaseSchemeParams {}

/** 方案人员查询参数（方案人员表） */
export interface GetConstructionSchmePersonPageParams extends BaseSchemeParams {
  /** 企业类型 */
  enterpriseType?: string;
}

/** 方案审核历史查询参数 */
export interface GetPlanSchemeAuditHistoryParams {
  /** 处理状态(0=未处理,1审核中,2=通过,3=驳回) */
  auditStatus?: number;
  /** 方案审核状态（0未提交审核1审核中2审核通过3审核失败） */
  checkStatus?: number;
  /** 审核类型0首轮1方案变更 */
  checkType?: number;
  /** 施工计划名称或方案编码 */
  context?: string;
  /** 用户名userId */
  userId?: string;
  /** 页码 */
  pageNo: number;
  /** 页大小 */
  pageSize: number;
}

/** 方案审核链接历史查询参数 */
export interface GetSchemeAuditLinkHistoryParams {
  /** 方案编号 */
  schemeNo?: string;
}

// ================== API 响应数据类型 ==================

/** 施工方案审核项 */
export interface ConstructionSchemeAuditItem {
  id: string;
  name: string;
  status: string;
  createTime: string;
  [key: string]: any;
}

/** 施工方案审核链接项 */
export interface ConstructionSchemeAuditLinkItem {
  auditComment: string;
  auditId: number;
  auditStatus: number;
  auditTime: string | null;
  auditorId: string;
  auditorName: string;
  createTime: string;
  schemeNo: string;
  stepNo: number;
  updateTime: string;
  [key: string]: any;
}

/** 施工方案审核分页响应 */
export type ConstructionSchemeAuditPageResponse = ApiResponse<
  PageData<ConstructionSchemeAuditItem>
>;

/** 施工方案审核链接响应 */
export type ConstructionSchemeAuditLinkResponse = ApiResponse<
  ConstructionSchemeAuditLinkItem[]
>;

export interface ProcessItemType {
  adjustDirection?: string;
  children?: ProcessItemType[];
  commentDetail?: string;
  createTime?: string;
  endTime?: string;
  needAdjust?: 0 | 1;
  needComment?: 0 | 1;
  needPicture?: 0 | 1;
  nodeLevel: number;
  nodeType?: number;
  parentProcessId?: number;
  parentProcessNo?: string;
  personalEvaluation?: string;
  pictureUrls?: string;
  processId?: number;
  processName: string;
  processNo: string;
  processStatus?: ProcessStatus;
  reportTime?: string;
  reserve1?: string;
  reserve2?: string;
  reserve3?: string;
  schemeNo?: string;
  sortNo?: number;
  startTime?: string;
  updateTime?: string;
}

// 方案审核参数类型
export interface AuditSchemeParams {
  auditComment: string; // 审核意见
  auditorId: string; // 审核人等信息
  checkResult: 2 | 3; // 审核结果：2审核通过，3审核失败
  schemeNo: string; // 方案编码（FR开头为首轮，CP为变更）
  needAdjustDeviceList?: Partial<DeviceData>[]; // 需要变更的设备
  needAdjustPersonList?: { personId: string }[]; // 需要变更的人员
  needAdjustProcessList?: (ProcessItemType & { sortNo: number })[]; // 需要变更的流程
  needAdjustToolList?: Partial<ToolData>[]; // 需要变更的工具
}

// ================== 施工计划跟踪 API 参数类型 ==================

/** 工具追踪查询参数 */
export interface GetToolTrackParams extends BaseSchemeParams {}

/** 流程进度趋势查询参数 */
export interface GetProcessTrackDailyParams {
  /** 方案编号 */
  schemeNo?: string;
  /** 结束时间 */
  endDate?: string;
}

/** 流程监管列表查询参数 */
export interface GetProcessFlowListParams extends BasePaginationParams {
  /** 方案编号 */
  schemeNo?: string;
  /** 日期 */
  date?: string;
  /** 类型：0流程监管，1工序监管，2防控措施监管 */
  type?: 0 | 1 | 2;
}

/** 施工计划列表查询参数 */
export interface GetPlanListParams extends BasePaginationParams {}

/** 施工计划概览查询参数 */
export interface GetPlanDataOverviewParams {
  /** 计划唯一ID */
  planId?: string;
}

/** 设备追踪查询参数 */
export interface GetDeviceTrackParams extends BaseSchemeParams {}

// ================== 施工计划跟踪 API 响应数据类型 ==================

/** 工具追踪项 */
export interface ToolTrackItem {
  id: string;
  toolName: string;
  toolType: string;
  status: string;
  location: string;
  lastUpdateTime: string;
  [key: string]: any;
}

/** 流程进度趋势项 */
export interface ProcessTrackDailyItem {
  date: string;
  totalProcess: number;
  completedProcess: number;
  progress: number;
  [key: string]: any;
}

/** 流程监管列表项 */
export interface ProcessFlowListItem {
  id: string;
  processName: string;
  status: string;
  startTime: string;
  endTime: string;
  responsible: string;
  [key: string]: any;
}

/** 施工计划列表项 */
export interface PlanListItem {
  id: string;
  planName: string;
  status: string;
  startDate: string;
  endDate: string;
  progress: number;
  [key: string]: any;
}

/** 施工计划概览数据 */
export interface PlanDataOverviewItem {
  totalPlans: number;
  completedPlans: number;
  inProgressPlans: number;
  auditStatus: {
    pending: number;
    approved: number;
    rejected: number;
  };
  [key: string]: any;
}

/** 设备追踪项 */
export interface DeviceTrackItem {
  id: string;
  deviceName: string;
  deviceType: string;
  status: string;
  location: string;
  lastUpdateTime: string;
  [key: string]: any;
}

/** 工具追踪响应 */
export type ToolTrackResponse = ApiResponse<PageData<ToolTrackItem>>;

/** 流程进度趋势响应 */
export type ProcessTrackDailyResponse = ApiResponse<ProcessTrackDailyItem[]>;

/** 流程监管列表响应 */
export type ProcessFlowListResponse = ApiResponse<PageData<ProcessFlowListItem>>;

/** 施工计划列表响应 */
export type PlanListResponse = ApiResponse<PageData<PlanListItem>>;

/** 施工计划概览响应 */
export type PlanDataOverviewResponse = ApiResponse<PlanDataOverviewItem>;

/** 设备追踪响应 */
export type DeviceTrackResponse = ApiResponse<PageData<DeviceTrackItem>>;
