// ================== 用户Store相关类型 ==================

// 用户信息类型定义
export interface UserInfo {
  id?: string | number;
  username?: string;
  name?: string;
  email?: string;
  avatar?: string;
  phone?: string;
  role?: string;
  projectId?: number;
  // 添加其他用户相关字段
  permissions?: string[];
  lastLoginTime?: string;
  status?: "active" | "inactive";
}

// 用户状态
export interface UserState {
  // 用户信息
  info: UserInfo;

  // 登录状态
  isLoggedIn: boolean;
  token?: string;

  // 其他用户相关状态
  isLoading: boolean;
}

// 用户操作接口
export interface UserActions {
  // 基础状态操作
  setState: (newState: Partial<UserState>) => void;
  setLoading: (loading: boolean) => void;

  // 用户相关操作
  setUserInfo: (userInfo: UserInfo) => void;
  updateUserInfo: (updates: Partial<UserInfo>) => void;
  setToken: (token: string) => void;
  login: (userInfo: UserInfo, token: string) => void;
  logout: () => void;

  // 权限相关
  hasPermission: (permission: string) => boolean;
  setPermissions: (permissions: string[]) => void;
}

// 完整的用户Store类型
export type UserStore = UserState & UserActions;

// ================== API相关类型 ==================

// 统一API响应类型
export interface ApiResponse<T = any> {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: T;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

// 组织信息类型
export interface ConstructionOrgDTO {
  /** 地址 */
  address?: string;
  /** 市 */
  cityCode?: string;
  /** 联系人姓名 */
  contactName?: string;
  /** 联系人电话 */
  contactPhone?: string;
  /** 区 */
  countryCode?: string;
  /** 统一社会信用编码 */
  creditCode?: string;
  esealId?: string;
  /** 扩展字段 */
  extData?: string;
  /** 创建时间 */
  gmtCreate?: string;
  /** 身份证号 */
  idCard?: string;
  /** 组织名称 */
  name?: string;
  /** e签宝组织账号id */
  orgEAccountId?: string;
  /** 组织id */
  orgId?: number;
  /** 组织类型 */
  orgType?: number;
  /** e签宝联系人账号id */
  personEAccountId?: string;
  /** 省市区地址 */
  provinceAddressName?: string;
  /** 省 */
  provinceCode?: string;
  /** 注册日期 */
  regDate?: string;
}

// 组织平台信息类型
export interface OrgPlatformBO {
  orgId?: number;
  platformLogo?: string;
  platformName?: string;
  platformType?: number;
}

// 用户会话信息类型
export interface UserSessionInfo {
  /** 账号 */
  account?: string;
  /** 该登录所属应用ID */
  appId?: number;
  /** 该登录所属应用名称 */
  appName?: string;
  /** 邮箱 */
  email?: string;
  /** 员工ID */
  empId?: number;
  exp?: number;
  /** 是否该登录企业创建人 */
  isManager?: boolean;
  level?: number;
  /** 组织信息 */
  orgDTO?: ConstructionOrgDTO;
  /** 企业ID（当前登录状态下） */
  orgId?: number;
  orgIdList?: number[];
  /** 组织logo信息 */
  orgPlatformBO?: OrgPlatformBO;
  /** 企业类型（当前登录状态下） */
  orgType?: number;
  /** 该登录所属版本ID */
  packageId?: number;
  /** 该登录所属版本名称 */
  packageName?: string;
  /** 手机号 */
  phone?: string;
  /** 项目ID 登陆项目层时此字段有值 */
  projectId?: number;
  /** 项目名称 登陆项目层时此字段有值 */
  projectName?: string;
  /** 企业根部门ID（当前登录状态下） */
  rootDeptId?: number;
  /** token */
  token?: string;
  /** 用户ID */
  userId?: string;
  /** 姓名 */
  userName?: string;
  /** 当前站点的zoneCode */
  zoneCode?: string;
}

// 登录验证接口数据类型
export interface CenterSSOBO {
  authorization?: string;
  /** 跳转页面url */
  redirectUrl?: string;
  /** 用户信息 */
  userSessionInfo?: UserSessionInfo;
  /** verify */
  verify?: string;
}

// 登录验证接口查询参数
export interface GetV1ApiLoginVerifyQuery {
  /** redirectUrl */
  redirectUrl: string;
  /** Authorization */
  Authorization: string;
  /** verify @deprecated 此参数将在后续版本中废除 */
  verify?: string;
}

// 登录验证接口响应类型
export interface LoginVerifyResponse extends ApiResponse<CenterSSOBO> {}
