import { post, get } from "@/lib/fetch";
import { API_PREFIX } from "@/const/prefix";
import type {
  GetPlanSchemeAuditHistoryParams,
  GetSchemeAuditLinkHistoryParams,
  GetPageDeviceParams,
  GetPagePersonParams,
  GetPageToolParams,
  GetConstructionSchmePersonPageParams,
  ConstructionSchemeAuditPageResponse,
  ConstructionSchemeAuditLinkResponse,
  AuditSchemeParams,
  GetToolTrackParams,
  GetProcessTrackDailyParams,
  GetProcessFlowListParams,
  GetPlanListParams,
  GetPlanDataOverviewParams,
  GetDeviceTrackParams,
  ToolTrackResponse,
  ProcessTrackDailyResponse,
  ProcessFlowListResponse,
  PlanListResponse,
  PlanDataOverviewResponse,
  DeviceTrackResponse,
} from "./types";

/**
 * @description 查询方案记录
 *
 * @tags 用于上级平台调用方案模块
 * @name getPlanSchemeAuditHistoryApi
 * @summary 查询方案记录
 * @request GET:/higherScheme/getPlanSchemeAuditHistory
 */
export const getPlanSchemeAuditHistoryApi = async (
  query: GetPlanSchemeAuditHistoryParams
): Promise<ConstructionSchemeAuditPageResponse> => {
  return await get(
    `${API_PREFIX}/higherScheme/getPlanSchemeAuditHistory`,
    query
  );
};

/**
 * @description 查询方案审核记录
 *
 * @tags 用于上级平台调用方案模块
 * @name getSchemeAuditLinkHistoryApi
 * @summary 查询某方案的审核记录
 * @request GET:/higherScheme/getSchemeAuditLinkHistory
 */
export const getSchemeAuditLinkHistoryApi = async (
  query?: GetSchemeAuditLinkHistoryParams
): Promise<ConstructionSchemeAuditLinkResponse> => {
  return await get(
    `${API_PREFIX}/higherScheme/getSchemeAuditLinkHistory`,
    query
  );
};

/**
 * @description 查询某用户需要审核的方案数量
 *
 * @tags 用于上级平台调用方案模块
 * @name GetPlanSchemeAuditCountUsingGet
 * @summary 查询某用户需要审核的方案数量
 * @request GET:/higherScheme/getPlanSchemeAuditCount
 */
export const getPlanSchemeAuditCountApi = async (query?: {
  userId?: string;
}): Promise<any> => {
  return await get(`${API_PREFIX}/higherScheme/getPlanSchemeAuditCount`, query);
};
/**
 * @description 查询方案表详情
 *
 * @tags 用于上级平台调用方案模块
 * @name getConstructionSchemeBySchemeNoApi
 * @summary 单条查询方案表详情
 * @request GET:/higherScheme/getConstructionSchemeBySchemeNo
 */
export const getConstructionSchemeBySchemeNoApi = async (query?: {
  schemeNo?: string;
  userId?: string;
}): Promise<any> => {
  return await get(
    `${API_PREFIX}/higherScheme/getConstructionSchemeBySchemeNo`,
    query
  );
};

/**
 * @description 根据方案编号获取所有流程和工序(整棵树)
 *
 * @tags 用于上级平台调用方案模块
 * @name getConstructionSchemeProcessApi
 * @summary 根据方案编号获取所有流程和工序(整棵树)
 * @request GET:/higherScheme/getConstructionSchemeProcess
 */
export const getConstructionSchemeProcessApi = async (query?: {
  schemeNo?: string;
}): Promise<any> => {
  return await get(
    `${API_PREFIX}/higherScheme/getConstructionSchemeProcess`,
    query
  );
};
/**
 * @description 查询方案设备表列表
 *
 * @tags 用于上级平台调用方案模块
 * @name getPageDeviceApi
 * @summary 分页查询方案设备表列表
 * @request GET:/higherScheme/pageDevice
 */
export const getPageDeviceApi = async (
  query?: GetPageDeviceParams
): Promise<any> => {
  return await get(`${API_PREFIX}/higherScheme/pageDevice`, query);
};

/**
 * @description 查询方案人员表列表（higherScheme）
 *
 * @tags 用于上级平台调用方案模块
 * @name getPagePersonApi
 * @summary 分页查询方案人员表列表
 * @request GET:/higherScheme/pagePerson
 */
export const getPagePersonApi = async (
  query?: GetPagePersonParams
): Promise<any> => {
  return await get(`${API_PREFIX}/higherScheme/pagePerson`, query);
};

/**
 * @description 查询方案工具表列表
 *
 * @tags 用于上级平台调用方案模块
 * @name getPageToolApi
 * @summary 分页查询方案工具表列表
 * @request GET:/higherScheme/pageTool
 */
export const getPageToolApi = async (
  query?: GetPageToolParams
): Promise<any> => {
  return await get(`${API_PREFIX}/higherScheme/pageTool`, query);
};

/**
 * @description 查询方案人员表列表（constructionSchmePerson）
 *
 * @tags 方案人员表模块
 * @name getConstructionSchmePersonPageApi
 * @summary 分页查询方案人员表列表
 * @request GET:/constructionSchmePerson/page
 */
export const getConstructionSchmePersonPageApi = async (
  query?: GetConstructionSchmePersonPageParams
): Promise<any> => {
  return await get(`${API_PREFIX}/constructionSchmePerson/page`, query);
};

/**
 * @description 方案审核结果-回调
 *
 * @tags 用于上级平台调用方案模块
 * @name postCheckResultApi
 * @summary 方案审核结果-回调接口(目前直接审核通过)
 * @request POST:/higherScheme/checkResult
 */
export const postCheckResultApi = async (
  checkDTO: AuditSchemeParams
): Promise<any> => {
  return await post(`${API_PREFIX}/higherScheme/checkResult`, checkDTO);
};





// ================== 施工计划跟踪接口 ==================

/**
 * @description 工具追踪列表
 * @tags 施工计划跟踪概览
 * @name getToolTrackApi
 * @summary 工具追踪列表
 * @request GET:/higherPlanTrackOverview/getToolTrack
 */
export const getToolTrackApi = async (
  query?: GetToolTrackParams
): Promise<ToolTrackResponse> => {
  return await get(`${API_PREFIX}/higherPlanTrackOverview/getToolTrack`, query);
};

/**
 * @description 获取流程管理进度趋势
 * @tags 施工计划跟踪概览
 * @name getProcessTrackDailyApi
 * @summary 获取流程管理进度趋势
 * @request GET:/higherPlanTrackOverview/getProcessTrackDaily
 */
export const getProcessTrackDailyApi = async (
  query?: GetProcessTrackDailyParams
): Promise<ProcessTrackDailyResponse> => {
  return await get(
    `${API_PREFIX}/higherPlanTrackOverview/getProcessTrackDaily`,
    query
  );
};

/**
 * @description 获取流程监管、工序监管、防控措施列表
 * @tags 施工计划跟踪概览
 * @name getProcessFlowListApi
 * @summary 获取流程监管、工序监管、防控措施列表
 * @request GET:/higherPlanTrackOverview/getProcessFlowList
 */
export const getProcessFlowListApi = async (
  query?: GetProcessFlowListParams
): Promise<ProcessFlowListResponse> => {
  return await get(
    `${API_PREFIX}/higherPlanTrackOverview/getProcessFlowList`,
    query
  );
};

/**
 * @description 施工计划列表
 * @tags 施工计划跟踪概览
 * @name getPlanListApi
 * @summary 施工计划列表
 * @request GET:/higherPlanTrackOverview/getPlanList
 */
export const getPlanListApi = async (
  query?: GetPlanListParams
): Promise<PlanListResponse> => {
  return await get(`${API_PREFIX}/higherPlanTrackOverview/getPlanList`, query);
};

/**
 * @description 施工计划概览（数据概览、方案审核情况）
 * @tags 施工计划跟踪概览
 * @name getPlanDataOverviewApi
 * @summary 施工计划概览（数据概览、方案审核情况）
 * @request GET:/higherPlanTrackOverview/getPlanDataOverview
 */
export const getPlanDataOverviewApi = async (
  query?: GetPlanDataOverviewParams
): Promise<PlanDataOverviewResponse> => {
  return await get(
    `${API_PREFIX}/higherPlanTrackOverview/getPlanDataOverview`,
    query
  );
};

/**
 * @description 设备追踪列表
 * @tags 施工计划跟踪概览
 * @name getDeviceTrackApi
 * @summary 设备追踪列表
 * @request GET:/higherPlanTrackOverview/getDeviceTrack
 */
export const getDeviceTrackApi = async (
  query?: GetDeviceTrackParams
): Promise<DeviceTrackResponse> => {
  return await get(
    `${API_PREFIX}/higherPlanTrackOverview/getDeviceTrack`,
    query
  );
};
