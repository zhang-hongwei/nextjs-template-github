/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

/** ManagePersonVO */
export interface ManagePersonVO {
  /** 姓名 */
  name?: string;
  /**
   * 人员id
   * @format int64
   */
  personId?: number;
  /** 手机号 */
  phone?: string;
  /** 工种 */
  workName?: string;
}

/** PersonAttachVO */
export interface PersonAttachVO {
  /** 附件地址 */
  attachAddress?: string;
  /** 附件名称 */
  attachName?: string;
  /** 附件编号 */
  attachNumber?: string;
  /**
   * 附件类型 1：图片；2：视频；3：音频
   * @format int32
   */
  attachType?: number;
  /**
   * 附件业务类型 1：证书附件 2：培训附件 3：其他附件 4：工伤保险附件 5：安全教育附件
   * @format int32
   */
  businessType?: number;
  /**
   * 结束有效期
   * @format date-time
   */
  endValidity?: string;
  /**
   * 创建日期
   * @format date-time
   */
  gmtCreate?: string;
  /**
   * 附件ID
   * @format int64
   */
  id?: number;
  /** remark */
  remark?: string;
  /**
   * 起始有效期
   * @format date-time
   */
  startValidity?: string;
}

/**
 * ConstructionPlanDTO对象
 * DTO对象
 */
export interface ConstructionPlanDTO {
  /** 参建单位项目负责人id列表 */
  contractorProjectLeaders?: number[];
  /** @format date-time */
  createTime?: string;
  /** 甲方项目负责人人员id列表 */
  firstPartyProjectLeaders?: number[];
  /** 施工计划描述 */
  planDesc?: string;
  /**
   * 施工计完工时间
   * @format date-time
   */
  planEndTime?: string;
  /** 施工计划id */
  planId?: string;
  /** 施工计划名称 */
  planName?: string;
  /**
   * 施工计划开工时间
   * @format date-time
   */
  planStartTime?: string;
  /**
   * 所属项目id
   * @format int32
   */
  projectId?: number;
  /** 项目监理人员id列表 */
  projectSupervisions?: number[];
  reserve1?: string;
  reserve2?: string;
  reserve3?: string;
  /** @format date-time */
  updateTime?: string;
}

/**
 * ConstructionPlanSchemeHistoryVO对象
 * VO对象
 */
export interface ConstructionPlanSchemeHistoryVO {
  /**
   * 审核状态（0未提交审核1审核中2审核通过3审核失败）
   * @format int32
   */
  checkStatus?: number;
  /**
   * 审核类型0首轮1方案变更
   * @format int32
   */
  checkType?: number;
  /**
   * 方案变更时是否影响到设备和工具
   * @format int32
   */
  deviceChange?: number;
  /**
   * 当前方案是否处于启用状态0否1是
   * @format int32
   */
  enableStatus?: number;
  /**
   * 方案变更时是否影响到人员
   * @format int32
   */
  personChange?: number;
  /** 施工计划id */
  planId?: string;
  /** 施工计划名称 */
  planName?: string;
  /**
   * 方案变更时是否影响到流程和工序
   * @format int32
   */
  processChange?: number;
  /** 当前方案启用编码 */
  schemeNo?: string;
  /**
   * 方案变更时间
   * @format date-time
   */
  updateTime?: string;
  /** 域code */
  zoneCode?: string;
}

/**
 * ConstructionPlanVO对象
 * VO对象
 */
export interface ConstructionPlanVO {
  /**
   * 建设单位人数
   * @format int32
   */
  constructionPersonCount?: number;
  /** 参建单位项目负责人 */
  constructionProjectLeaders?: ManagePersonVO[];
  /** @format date-time */
  createTime?: string;
  /** 甲方项目负责人 */
  firstPartyProjectLeaders?: ManagePersonVO[];
  /** 该计划当前已经有审核失败的方案 */
  hasFailedScheme?: boolean;
  /** 该计划当前是否有全新方案在审核中 */
  hasNewSchemeInAudit?: boolean;
  /** 该计划当前已经有审核通过的方案 */
  hasPassedScheme?: boolean;
  /**
   * 最新流程工序更新时间
   * @format date-time
   */
  latestProcessUpdateTime?: string;
  /** 项目监理人员 */
  managePersons?: ManagePersonVO[];
  /**
   * 甲方人数
   * @format int32
   */
  partyAPersonCount?: number;
  /** 施工计划描述 */
  planDesc?: string;
  /**
   * 施工计完工时间
   * @format date-time
   */
  planEndTime?: string;
  /** 施工计划id */
  planId?: string;
  /** 施工计划名称 */
  planName?: string;
  /**
   * 施工计划开工时间
   * @format date-time
   */
  planStartTime?: string;
  /** 进度百分比 */
  progressPercentage?: number;
  /**
   * 所属项目id
   * @format int32
   */
  projectId?: number;
  reserve1?: string;
  reserve2?: string;
  reserve3?: string;
  /** 当前方案启用编码 */
  schemeNo?: string;
  /** @format date-time */
  updateTime?: string;
  /** 域code */
  zoneCode?: string;
}

/**
 * ConstructionSchemeAuditLinkDTO对象
 * 方案审核链路表DTO对象
 */
export interface ConstructionSchemeAuditLinkDTO {
  /** 审核意见 */
  auditComment?: string;
  /**
   * 自增主键
   * @format int64
   */
  auditId?: number;
  /**
   * 审核状态(0=未处理,1审核中,2=通过,3=驳回)
   * @format int32
   */
  auditStatus?: number;
  /**
   * 审核时间
   * @format date-time
   */
  auditTime?: string;
  /** 审核人ID */
  auditorId?: string;
  /** 审核人姓名 */
  auditorName?: string;
  /**
   * 创建时间
   * @format date-time
   */
  createTime?: string;
  /** 方案编号，对应t_construction_scheme.scheme_no */
  schemeNo?: string;
  /**
   * 步骤号(1=初审, 2=终审, 以后可以扩展多级)
   * @format int32
   */
  stepNo?: number;
  /**
   * 修改时间
   * @format date-time
   */
  updateTime?: string;
}

/**
 * ConstructionSchemeAuditLinkVO对象
 * 方案审核链路表VO对象
 */
export interface ConstructionSchemeAuditLinkVO {
  /** 审核意见 */
  auditComment?: string;
  /**
   * 自增主键
   * @format int64
   */
  auditId?: number;
  /**
   * 审核状态(0=未处理,1审核中,2=通过,3=驳回)
   * @format int32
   */
  auditStatus?: number;
  /**
   * 审核时间
   * @format date-time
   */
  auditTime?: string;
  /** 审核人ID */
  auditorId?: string;
  /** 审核人姓名 */
  auditorName?: string;
  /**
   * 创建时间
   * @format date-time
   */
  createTime?: string;
  /** 方案编号，对应t_construction_scheme.scheme_no */
  schemeNo?: string;
  /**
   * 步骤号(1=初审, 2=终审, 以后可以扩展多级)
   * @format int32
   */
  stepNo?: number;
  /**
   * 修改时间
   * @format date-time
   */
  updateTime?: string;
}

/**
 * ConstructionSchemeAuditLink对象
 * 方案审核链路表
 */
export interface ConstructionSchemeAuditLink {
  /** 审核意见 */
  auditComment?: string;
  /**
   * 自增主键
   * @format int64
   */
  auditId?: number;
  /**
   * 审核状态(0=未处理,2=通过,3=驳回)
   * @format int32
   */
  auditStatus?: number;
  /**
   * 审核时间
   * @format date-time
   */
  auditTime?: string;
  /** 审核人ID */
  auditorId?: string;
  /** 审核人姓名 */
  auditorName?: string;
  /**
   * 创建时间
   * @format date-time
   */
  createTime?: string;
  /** 方案编号，对应t_construction_scheme.scheme_no */
  schemeNo?: string;
  /**
   * 步骤号(1=初审, 2=终审, 以后可以扩展多级)
   * @format int32
   */
  stepNo?: number;
  /**
   * 修改时间
   * @format date-time
   */
  updateTime?: string;
}

/**
 * ConstructionSchemeAuditVO对象
 * VO对象
 */
export interface ConstructionSchemeAuditVO {
  /**
   * 处理状态(0=未处理,1审核中,2=通过,3=驳回)--当前登录用户对此方案的操作状态
   * @format int32
   */
  auditStatus?: number;
  /**
   * 审核状态（0未提交审核1审核中2审核通过3审核失败）--最终状态
   * @format int32
   */
  checkStatus?: number;
  /**
   * 审核类型0首轮1方案变更
   * @format int32
   */
  checkType?: number;
  /** 归属市级平台名称 */
  cityZoneName?: string;
  /**
   * 方案变更时是否影响到设备和工具
   * @format int32
   */
  deviceChange?: number;
  /**
   * 当前方案是否处于启用状态0否1是
   * @format int32
   */
  enableStatus?: number;
  /**
   * 方案变更时是否影响到人员
   * @format int32
   */
  personChange?: number;
  /** 施工计划名称 */
  planName?: string;
  /**
   * 方案变更时是否影响到流程和工序
   * @format int32
   */
  processChange?: number;
  /** 当前方案启用编码 */
  schemeNo?: string;
  /** 归属站点平台名称 */
  siteZoneName?: string;
  /** 自身域code */
  zoneCode?: string;
}

/**
 * ConstructionSchemeDTO对象
 * DTO对象
 */
export interface ConstructionSchemeDTO {
  /** 方案中PDF */
  attachList?: _2[];
  /** 方案中的设备 */
  constructionSchemeDeviceList?: ConstructionSchemeDeviceDTO[];
  /** 方案中的人员 */
  constructionSchemePersonList?: ConstructionSchmePersonDTO[];
  /** 方案中的流程 */
  constructionSchemeProcessList?: ConstructionSchemeProcessDTO[];
  /** 方案中的工具 */
  constructionSchemeToolList?: ConstructionSchemeToolDTO[];
  /**
   * 方案变更时是否影响到设备和工具
   * @format int32
   */
  deviceChange?: number;
  /**
   * 方案变更时是否影响到人员
   * @format int32
   */
  personChange?: number;
  /** 所属计划id */
  planId?: string;
  /**
   * 方案变更时是否影响到流程和工序
   * @format int32
   */
  processChange?: number;
  /**
   * 方案自增id
   * @format int32
   */
  schemeId?: number;
  /** 方案名称 */
  schemeName?: string;
  /** 方案编码（FR开头为首轮CP为变更） */
  schemeNo?: string;
}

/**
 * ConstructionSchemeDeviceDTO对象
 * DTO对象
 */
export interface ConstructionSchemeDeviceDTO {
  /** 调整方向 */
  adjustDirection?: string;
  /** 品牌 */
  brand?: string;
  /**
   * 设备数量
   * @format int32
   */
  deviceCount?: number;
  /** 设备名称 */
  deviceName?: string;
  /**
   * 防爆等级
   * @format int32
   */
  explosionLevel?: number;
  /**
   * 是否防爆0否1是
   * @format int32
   */
  explosionProof?: number;
  /**
   * 是否需调整0不需要1需要
   * @format int32
   */
  needAdjust?: number;
  /** 照片 */
  pictureUrl?: string;
  /** 产品型号 */
  productType?: string;
  /** 备注 */
  remark?: string;
  /** 备用字段1 */
  reserve1?: string;
  /** 备用字段2 */
  reserve2?: string;
  /** 单位 */
  unit?: string;
}

/**
 * ConstructionSchemeDeviceVO对象
 * VO对象
 */
export interface ConstructionSchemeDeviceVO {
  /** 调整方向 */
  adjustDirection?: string;
  /** 品牌 */
  brand?: string;
  /** @format date-time */
  createTime?: string;
  /**
   * 设备数量
   * @format int32
   */
  deviceCount?: number;
  /** 设备名称 */
  deviceName?: string;
  /**
   * 防爆等级
   * @format int32
   */
  explosionLevel?: number;
  /**
   * 是否防爆0否1是
   * @format int32
   */
  explosionProof?: number;
  /** @format int32 */
  id?: number;
  /**
   * 是否需调整0不需要1需要
   * @format int32
   */
  needAdjust?: number;
  /** 照片 */
  pictureUrl?: string;
  /** 产品型号 */
  productType?: string;
  /** 备注 */
  remark?: string;
  /** 备用字段1 */
  reserve1?: string;
  /** 备用字段2 */
  reserve2?: string;
  /** 所属方案编号 */
  schemeNo?: string;
  /** 单位 */
  unit?: string;
  /** @format date-time */
  updateTime?: string;
  /** 域code */
  zoneCode?: string;
}

/**
 * ConstructionSchemeProcessDTO对象
 * DTO对象
 */
export interface ConstructionSchemeProcessDTO {
  /** 调整方向 */
  adjustDirection?: string;
  /** 子节点 */
  children?: ConstructionSchemeProcessDTO[];
  /** 施工总结评语 */
  commentDetail?: string;
  /**
   * 完成时间（进行中变成已完成的时间，可手动编辑）
   * @format date-time
   */
  endTime?: string;
  /**
   * 是否需调整0不需要1需要
   * @format int32
   */
  needAdjust?: number;
  /**
   * 是否需要施工评语总结0不需要1需要
   * @format int32
   */
  needComment?: number;
  /**
   * 是否需要拍照佐证0不需要1需要
   * @format int32
   */
  needPicture?: number;
  /**
   * 0表示流程层;1工序层;2步骤层；
   * @format int32
   */
  nodeLevel?: number;
  /**
   * 节点类型1工序2安全环保3防控4注意事项
   * @format int32
   */
  nodeType?: number;
  /** 上级节点主键编号 */
  parentProcessNo?: string;
  /** 个人评语 */
  personalEvaluation?: string;
  /** 现场佐证图片url，逗号隔开 */
  pictureUrls?: string;
  /**
   * 自增主键
   * @format int32
   */
  processId?: number;
  /** 名称 */
  processName?: string;
  /** 节点编号 */
  processNo?: string;
  /**
   * 完成状态（0未开始、1进行中、2已完成）
   * @format int32
   */
  processStatus?: number;
  /**
   * 完成上报时间（进行中变成已完成的时间，无法编辑）
   * @format date-time
   */
  reportTime?: string;
  /** 冗余字段1 */
  reserve1?: string;
  /** 冗余字段2 */
  reserve2?: string;
  /** 冗余字段3 */
  reserve3?: string;
  /** 所属方案编号 */
  schemeNo?: string;
  /**
   * 排序号
   * @format int32
   */
  sortNo?: number;
  /**
   * 开始时间（未开始到进行中的时间），可手动编辑
   * @format date-time
   */
  startTime?: string;
}

/**
 * ConstructionSchemeProcessVO对象
 * VO对象
 */
export interface ConstructionSchemeProcessVO {
  /** 调整方向 */
  adjustDirection?: string;
  /** 子节点 */
  children?: ConstructionSchemeProcessVO[];
  /** 施工总结评语 */
  commentDetail?: string;
  /**
   * 创建时间
   * @format date-time
   */
  createTime?: string;
  /**
   * 完成时间（进行中变成已完成的时间，可手动编辑）
   * @format date-time
   */
  endTime?: string;
  /**
   * 是否需调整0不需要1需要
   * @format int32
   */
  needAdjust?: number;
  /**
   * 是否需要施工评语总结0不需要1需要
   * @format int32
   */
  needComment?: number;
  /**
   * 是否需要拍照佐证0不需要1需要
   * @format int32
   */
  needPicture?: number;
  /**
   * 0表示流程层;1工序层;2步骤层；
   * @format int32
   */
  nodeLevel?: number;
  /**
   * 节点类型1工序2安全环保3防控4注意事项
   * @format int32
   */
  nodeType?: number;
  /** 上级节点主键编号 */
  parentProcessNo?: string;
  /** 个人评语 */
  personalEvaluation?: string;
  /** 现场佐证图片url，逗号隔开 */
  pictureUrls?: string;
  /**
   * 自增主键
   * @format int32
   */
  processId?: number;
  /** 名称 */
  processName?: string;
  /** 节点编号 */
  processNo?: string;
  /**
   * 完成状态（0未开始、1进行中、2已完成）
   * @format int32
   */
  processStatus?: number;
  /**
   * 完成上报时间（进行中变成已完成的时间，无法编辑）
   * @format date-time
   */
  reportTime?: string;
  /** 冗余字段1 */
  reserve1?: string;
  /** 冗余字段2 */
  reserve2?: string;
  /** 冗余字段3 */
  reserve3?: string;
  /** 所属方案编号 */
  schemeNo?: string;
  /**
   * 排序号
   * @format int32
   */
  sortNo?: number;
  /**
   * 开始时间（未开始到进行中的时间），可手动编辑
   * @format date-time
   */
  startTime?: string;
  /**
   * 修改时间
   * @format date-time
   */
  updateTime?: string;
  /** 域code */
  zoneCode?: string;
}

/**
 * ConstructionSchemeToolDTO对象
 * DTO对象
 */
export interface ConstructionSchemeToolDTO {
  /** 调整方向 */
  adjustDirection?: string;
  /** 品牌 */
  brand?: string;
  /**
   * 是否需调整0不需要1需要
   * @format int32
   */
  needAdjust?: number;
  /** 照片 */
  pictureUrl?: string;
  /** 备注 */
  remark?: string;
  /** 备用字段1 */
  reserve1?: string;
  /** 备用字段2 */
  reserve2?: string;
  /**
   * 工具数量
   * @format int32
   */
  toolCount?: number;
  /** 工具名称 */
  toolName?: string;
  /** 单位 */
  unit?: string;
}

/**
 * ConstructionSchemeToolVO对象
 * VO对象
 */
export interface ConstructionSchemeToolVO {
  /** 调整方向 */
  adjustDirection?: string;
  /** 品牌 */
  brand?: string;
  /** @format date-time */
  createTime?: string;
  /** @format int32 */
  id?: number;
  /**
   * 是否需调整0不需要1需要
   * @format int32
   */
  needAdjust?: number;
  /** 照片 */
  pictureUrl?: string;
  /** 备注 */
  remark?: string;
  /** 备用字段1 */
  reserve1?: string;
  /** 备用字段2 */
  reserve2?: string;
  /** 所属方案编号 */
  schemeNo?: string;
  /**
   * 工具数量
   * @format int32
   */
  toolCount?: number;
  /** 工具名称 */
  toolName?: string;
  /** 单位 */
  unit?: string;
  /** @format date-time */
  updateTime?: string;
  /** 域code */
  zoneCode?: string;
}

/**
 * ConstructionSchemeVO对象
 * VO对象
 */
export interface ConstructionSchemeVO {
  /**
   * 审核状态（0未审核1审核中2审核通过3审核失败）
   * @format int32
   */
  checkStatus?: number;
  /**
   * 审核类型0首轮1方案变更
   * @format int32
   */
  checkType?: number;
  /** 方案所属的施工计划详情 */
  constructionPlanVO?: ConstructionPlanVO;
  /**
   * 创建时间
   * @format date-time
   */
  createTime?: string;
  /** 当前节点用户的审核结果 */
  currentAuditLink?: ConstructionSchemeAuditLink;
  /**
   * 方案变更时是否影响到设备和工具
   * @format int32
   */
  deviceChange?: number;
  /**
   * 当前方案是否处于启用状态0否1是
   * @format int32
   */
  enableStatus?: number;
  /**
   * 方案变更时是否影响到人员
   * @format int32
   */
  personChange?: number;
  /** 所属计划id */
  planId?: string;
  /**
   * 方案变更时是否影响到流程和工序
   * @format int32
   */
  processChange?: number;
  /**
   * 所属项目id
   * @format int32
   */
  projectId?: number;
  /**
   * 方案自增id
   * @format int32
   */
  schemeId?: number;
  /** 方案名称 */
  schemeName?: string;
  /** 方案编码（FR开头为首轮CP为变更） */
  schemeNo?: string;
  /** 方案PDF */
  schemePDFList?: _2[];
  /**
   * 修改时间
   * @format date-time
   */
  updateTime?: string;
  /** 域code */
  zoneCode?: string;
}

/**
 * ConstructionSchmePersonDTO对象
 * DTO对象
 */
export interface ConstructionSchmePersonDTO {
  /** 调整方向 */
  adjustDirection?: string;
  /**
   * 是否需调整0不需要1需要
   * @format int32
   */
  needAdjust?: number;
  /**
   * 方案中的人员
   * @format int64
   */
  personId?: number;
}

/**
 * ConstructionSchmePersonVO对象
 * VO对象
 */
export interface ConstructionSchmePersonVO {
  /** 调整方向 */
  adjustDirection?: string;
  /**
   * 0未开启认证比对或失败;1认证比对通过
   * @format int32
   */
  certificateAuditResult?: number;
  /**
   * 审核状态 2-审核中 1-审核通过 0-审核不通过
   * @format int32
   */
  checkStatus?: number;
  /** @format date-time */
  createTime?: string;
  /**
   * 人员状态0离开1在场有效
   * @format int32
   */
  enableStatus?: number;
  /** 人脸地址 */
  faceUrl?: string;
  /** 性别1男，0女 */
  gender?: string;
  /**
   * 自增id
   * @format int32
   */
  id?: number;
  /** 身份证号 */
  idCardNo?: string;
  /**
   * 是否需调整0不需要1需要
   * @format int32
   */
  needAdjust?: number;
  /** 资质证书 */
  personAttachList?: PersonAttachVO[];
  /**
   * 方案中的人员
   * @format int64
   */
  personId?: number;
  /** 人员姓名 */
  personName?: string;
  /** 手机号 */
  phone?: string;
  /**
   * 角色
   * @format int32
   */
  role?: number;
  /** 角色名称 */
  roleDesc?: string;
  /** 人员所属方案的编号 */
  schemeNo?: string;
  /** @format date-time */
  updateTime?: string;
  /** 工种 */
  workType?: string;
  /** 域code */
  zoneCode?: string;
}

/** IPage«ConstructionPlanSchemeHistoryVO对象» */
export interface IPageConstructionPlanSchemeHistoryVO {
  /** @format int64 */
  current?: number;
  hitCount?: boolean;
  /** @format int64 */
  pages?: number;
  records?: ConstructionPlanSchemeHistoryVO[];
  searchCount?: boolean;
  /** @format int64 */
  size?: number;
  /** @format int64 */
  total?: number;
}

/** IPage«ConstructionPlanVO对象» */
export interface IPageConstructionPlanVO {
  /** @format int64 */
  current?: number;
  hitCount?: boolean;
  /** @format int64 */
  pages?: number;
  records?: ConstructionPlanVO[];
  searchCount?: boolean;
  /** @format int64 */
  size?: number;
  /** @format int64 */
  total?: number;
}

/** IPage«ConstructionSchemeAuditLinkVO对象» */
export interface IPageConstructionSchemeAuditLinkVO {
  /** @format int64 */
  current?: number;
  hitCount?: boolean;
  /** @format int64 */
  pages?: number;
  records?: ConstructionSchemeAuditLinkVO[];
  searchCount?: boolean;
  /** @format int64 */
  size?: number;
  /** @format int64 */
  total?: number;
}

/** IPage«ConstructionSchemeAuditVO对象» */
export interface IPageConstructionSchemeAuditVO {
  /** @format int64 */
  current?: number;
  hitCount?: boolean;
  /** @format int64 */
  pages?: number;
  records?: ConstructionSchemeAuditVO[];
  searchCount?: boolean;
  /** @format int64 */
  size?: number;
  /** @format int64 */
  total?: number;
}

/** IPage«ConstructionSchemeDeviceVO对象» */
export interface IPageConstructionSchemeDeviceVO {
  /** @format int64 */
  current?: number;
  hitCount?: boolean;
  /** @format int64 */
  pages?: number;
  records?: ConstructionSchemeDeviceVO[];
  searchCount?: boolean;
  /** @format int64 */
  size?: number;
  /** @format int64 */
  total?: number;
}

/** IPage«ConstructionSchemeToolVO对象» */
export interface IPageConstructionSchemeToolVO {
  /** @format int64 */
  current?: number;
  hitCount?: boolean;
  /** @format int64 */
  pages?: number;
  records?: ConstructionSchemeToolVO[];
  searchCount?: boolean;
  /** @format int64 */
  size?: number;
  /** @format int64 */
  total?: number;
}

/** IPage«ConstructionSchmePersonVO对象» */
export interface IPageConstructionSchmePersonVO {
  /** @format int64 */
  current?: number;
  hitCount?: boolean;
  /** @format int64 */
  pages?: number;
  records?: ConstructionSchmePersonVO[];
  searchCount?: boolean;
  /** @format int64 */
  size?: number;
  /** @format int64 */
  total?: number;
}

/** IPage«ZoneVO对象» */
export interface IPageZoneVO {
  /** @format int64 */
  current?: number;
  hitCount?: boolean;
  /** @format int64 */
  pages?: number;
  records?: ZoneVO[];
  searchCount?: boolean;
  /** @format int64 */
  size?: number;
  /** @format int64 */
  total?: number;
}

/**
 * SchemeCheckDTO对象
 * DTO对象
 */
export interface SchemeCheckDTO {
  /** 审核意见 */
  auditComment?: string;
  /** 审核人等信息 */
  auditorId?: string;
  /**
   * 审核结果2审核通过3审核失败
   * @format int32
   */
  checkResult?: number;
  /** 需要变更的设备 */
  needAdjustDeviceList?: ConstructionSchemeDeviceVO[];
  /** 需要变更的人员 */
  needAdjustPersonList?: ConstructionSchmePersonVO[];
  /** 需要变更的流程 */
  needAdjustProcessList?: ConstructionSchemeProcessVO[];
  /** 需要变更的工具 */
  needAdjustToolList?: ConstructionSchemeToolVO[];
  /** 方案编码（FR开头为首轮CP为变更） */
  schemeNo?: string;
}

/**
 * ZoneDTO对象
 * 各级域DTO对象
 */
export interface ZoneDTO {
  /**
   * 是否有效（无心跳则变成失效）
   * @format int32
   */
  active?: number;
  /** 某级平台api调用地址 */
  apiUrl?: string;
  /** 创建人 */
  createBy?: string;
  /**
   * 创建时间
   * @format date-time
   */
  createTime?: string;
  /**
   * 是否是节点自身
   * @format int32
   */
  isSelf?: number;
  /**
   * 所属级别（0省级1市级2站级）
   * @format int32
   */
  level?: number;
  /** 某级平台的上级平台编码code */
  parentZoneCode?: string;
  /** 更新人 */
  updateBy?: string;
  /**
   * 更新时间
   * @format date-time
   */
  updateTime?: string;
  /** 某级平台唯一编码code */
  zoneCode?: string;
  /** 主键id */
  zoneId?: string;
  /** 某级平台的ip地址 */
  zoneIp?: string;
  /** 某级平台名称 */
  zoneName?: string;
}

/**
 * ZoneVO对象
 * 各级域VO对象
 */
export interface ZoneVO {
  /**
   * 是否有效（无心跳则变成失效）
   * @format int32
   */
  active?: number;
  /** 某级平台api调用地址 */
  apiUrl?: string;
  /** 创建人 */
  createBy?: string;
  /**
   * 创建时间
   * @format date-time
   */
  createTime?: string;
  /**
   * 是否是节点自身
   * @format int32
   */
  isSelf?: number;
  /**
   * 所属级别（0省级1市级2站级）
   * @format int32
   */
  level?: number;
  /** 某级平台的上级平台编码code */
  parentZoneCode?: string;
  /** 更新人 */
  updateBy?: string;
  /**
   * 更新时间
   * @format date-time
   */
  updateTime?: string;
  /** 某级平台唯一编码code */
  zoneCode?: string;
  /** 主键id */
  zoneId?: string;
  /** 某级平台的ip地址 */
  zoneIp?: string;
  /** 某级平台名称 */
  zoneName?: string;
}

/**
 * 统一结果对象«ConstructionPlanDTO对象»
 * 统一返回对象
 */
export interface ConstructionPlanDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionPlanDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionPlanSchemeHistoryVO对象»
 * 统一返回对象
 */
export interface ConstructionPlanSchemeHistoryVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionPlanSchemeHistoryVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionPlanVO对象»
 * 统一返回对象
 */
export interface ConstructionPlanVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionPlanVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeAuditLinkDTO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeAuditLinkDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeAuditLinkDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeAuditLinkVO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeAuditLinkVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeAuditLinkVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeAuditLink对象»
 * 统一返回对象
 */
export interface ConstructionSchemeAuditLink {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeAuditLink;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeAuditVO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeAuditVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeAuditVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeDTO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeDeviceDTO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeDeviceDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeDeviceDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeDeviceVO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeDeviceVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeDeviceVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeProcessDTO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeProcessDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeProcessDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeProcessVO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeProcessVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeProcessVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeToolDTO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeToolDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeToolDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeToolVO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeToolVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeToolVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchemeVO对象»
 * 统一返回对象
 */
export interface ConstructionSchemeVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchmePersonDTO对象»
 * 统一返回对象
 */
export interface ConstructionSchmePersonDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchmePersonDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ConstructionSchmePersonVO对象»
 * 统一返回对象
 */
export interface ConstructionSchmePersonVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchmePersonVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«IPage«ConstructionPlanSchemeHistoryVO对象»»
 * 统一返回对象
 */
export interface IPageConstructionPlanSchemeHistoryVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionPlanSchemeHistoryVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«IPage«ConstructionPlanVO对象»»
 * 统一返回对象
 */
export interface IPageConstructionPlanVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionPlanVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«IPage«ConstructionSchemeAuditLinkVO对象»»
 * 统一返回对象
 */
export interface IPageConstructionSchemeAuditLinkVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeAuditLinkVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«IPage«ConstructionSchemeAuditVO对象»»
 * 统一返回对象
 */
export interface IPageConstructionSchemeAuditVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeAuditVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«IPage«ConstructionSchemeDeviceVO对象»»
 * 统一返回对象
 */
export interface IPageConstructionSchemeDeviceVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeDeviceVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«IPage«ConstructionSchemeToolVO对象»»
 * 统一返回对象
 */
export interface IPageConstructionSchemeToolVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeToolVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«IPage«ConstructionSchmePersonVO对象»»
 * 统一返回对象
 */
export interface IPageConstructionSchmePersonVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchmePersonVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«IPage«ZoneVO对象»»
 * 统一返回对象
 */
export interface IPageZoneVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageZoneVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ManagePersonVO»
 * 统一返回对象
 */
export interface ManagePersonVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ManagePersonVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«PersonAttachVO»
 * 统一返回对象
 */
export interface PersonAttachVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: PersonAttachVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«SchemeCheckDTO对象»
 * 统一返回对象
 */
export interface SchemeCheckDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: SchemeCheckDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ZoneDTO对象»
 * 统一返回对象
 */
export interface ZoneDTO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ZoneDTO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«ZoneVO对象»
 * 统一返回对象
 */
export interface ZoneVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ZoneVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«ConstructionPlanVO对象»»
 * 统一返回对象
 */
export interface ConstructionPlanVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionPlanVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«ConstructionSchemeAuditLinkVO对象»»
 * 统一返回对象
 */
export interface ConstructionSchemeAuditLinkVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeAuditLinkVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«ConstructionSchemeVO对象»»
 * 统一返回对象
 */
export interface ConstructionSchemeVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«IPage«ConstructionPlanSchemeHistoryVO对象»»»
 * 统一返回对象
 */
export interface IPageConstructionPlanSchemeHistoryVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionPlanSchemeHistoryVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«IPage«ConstructionPlanVO对象»»»
 * 统一返回对象
 */
export interface IPageConstructionPlanVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionPlanVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«IPage«ConstructionSchemeAuditLinkVO对象»»»
 * 统一返回对象
 */
export interface IPageConstructionSchemeAuditLinkVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeAuditLinkVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«IPage«ConstructionSchemeAuditVO对象»»»
 * 统一返回对象
 */
export interface IPageConstructionSchemeAuditVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeAuditVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«IPage«ConstructionSchemeDeviceVO对象»»»
 * 统一返回对象
 */
export interface IPageConstructionSchemeDeviceVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeDeviceVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«IPage«ConstructionSchemeToolVO对象»»»
 * 统一返回对象
 */
export interface IPageConstructionSchemeToolVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeToolVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«IPage«ConstructionSchmePersonVO对象»»»
 * 统一返回对象
 */
export interface IPageConstructionSchmePersonVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchmePersonVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«IPage«ZoneVO对象»»»
 * 统一返回对象
 */
export interface IPageZoneVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageZoneVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«List«ConstructionSchemeAuditLinkVO对象»»»
 * 统一返回对象
 */
export interface ListConstructionSchemeAuditLinkVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ListConstructionSchemeAuditLinkVO2;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«List«ConstructionSchemeProcessVO对象»»»
 * 统一返回对象
 */
export interface ListConstructionSchemeProcessVO {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ListConstructionSchemeProcessVO2;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«ZoneVO对象»»
 * 统一返回对象
 */
export interface ZoneVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ZoneVO3;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«int»»
 * 统一返回对象
 */
export interface Int {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: Int2;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«object»»
 * 统一返回对象
 */
export interface Object {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: Object2;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«统一结果返回«string»»
 * 统一返回对象
 */
export interface String {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: String2;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/**
 * 统一结果对象«附件对象»
 * 统一返回对象
 */
export interface _ {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: _2;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«ConstructionPlanVO对象» */
export interface ConstructionPlanVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionPlanVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«ConstructionSchemeAuditLinkVO对象» */
export interface ConstructionSchemeAuditLinkVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeAuditLinkVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«ConstructionSchemeVO对象» */
export interface ConstructionSchemeVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«IPage«ConstructionPlanSchemeHistoryVO对象»» */
export interface IPageConstructionPlanSchemeHistoryVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionPlanSchemeHistoryVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«IPage«ConstructionPlanVO对象»» */
export interface IPageConstructionPlanVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionPlanVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«IPage«ConstructionSchemeAuditLinkVO对象»» */
export interface IPageConstructionSchemeAuditLinkVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeAuditLinkVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«IPage«ConstructionSchemeAuditVO对象»» */
export interface IPageConstructionSchemeAuditVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeAuditVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«IPage«ConstructionSchemeDeviceVO对象»» */
export interface IPageConstructionSchemeDeviceVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeDeviceVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«IPage«ConstructionSchemeToolVO对象»» */
export interface IPageConstructionSchemeToolVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchemeToolVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«IPage«ConstructionSchmePersonVO对象»» */
export interface IPageConstructionSchmePersonVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageConstructionSchmePersonVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«IPage«ZoneVO对象»» */
export interface IPageZoneVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: IPageZoneVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«List«ConstructionSchemeAuditLinkVO对象»» */
export interface ListConstructionSchemeAuditLinkVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeAuditLinkVO[];
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«List«ConstructionSchemeProcessVO对象»» */
export interface ListConstructionSchemeProcessVO2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ConstructionSchemeProcessVO[];
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«ZoneVO对象» */
export interface ZoneVO3 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: ZoneVO;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«int» */
export interface Int2 {
  /** 返回code码 */
  code?: string;
  /**
   * 返回数据
   * @format int32
   */
  data?: number;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«object» */
export interface Object2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: object;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 统一结果返回«string» */
export interface String2 {
  /** 返回code码 */
  code?: string;
  /** 返回数据 */
  data?: string;
  /** 返回错误信息 */
  msg?: string;
  /** 请求处理是否成功 */
  success?: boolean;
}

/** 附件对象 */
export interface _2 {
  /** 附件地址 */
  attachAddress?: string;
  /** 附件名称 */
  attachName?: string;
  /**
   *  附件来源 1-手动上传 2-视频图片库
   * @format int32
   */
  attachOrigin?: number;
  /**
   * 附件类型 0：录音 1:图片 2：视频 3：其他
   * @format int32
   */
  attachType?: number;
  /**
   * 业务类型 1:行为安全之星; 2:黑名单 3:预案管理附件 4:应急调度-预案附件 5:应急调度-总结附件 6:项目平面图
   * @format int32
   */
  businessType?: number;
  /**
   * 附件id
   * @format int64
   */
  id?: number;
  /**
   * 记录表id
   * @format int64
   */
  recordId?: number;
  /**
   * 视频图片库id
   * @format int64
   */
  videoPictureStoreId?: number;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "//192.168.3.243:8088",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem)
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Api Documentation
 * @version 1.0
 * @license Apache 2.0 (http://www.apache.org/licenses/LICENSE-2.0)
 * @termsOfService urn:tos
 * @baseUrl //192.168.3.243:8088
 * @contact
 *
 * Api Documentation
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  constructionPlan = {
    /**
     * @description 新增施工计划表
     *
     * @tags 施工计划表模块
     * @name AddConstructionPlanUsingPost
     * @summary 新增施工计划表
     * @request POST:/constructionPlan/addConstructionPlan
     */
    addConstructionPlanUsingPost: (
      dto: ConstructionPlanDTO,
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionPlan/addConstructionPlan`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 批量删除施工计划表
     *
     * @tags 施工计划表模块
     * @name BatchDeleteByIdsUsingGet
     * @summary 批量删除施工计划表
     * @request GET:/constructionPlan/batchDeleteByIds
     */
    batchDeleteByIdsUsingGet: (
      query?: {
        /** deleteIds数组 */
        deleteIds?: string[];
      },
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionPlan/batchDeleteByIds`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 查询施工计划表详情
     *
     * @tags 施工计划表模块
     * @name GetConstructionPlanByIdUsingGet
     * @summary 查询施工计划表详情
     * @request GET:/constructionPlan/getConstructionPlanDetailById
     */
    getConstructionPlanByIdUsingGet: (
      query?: {
        /** 唯一id */
        planId?: string;
      },
      params: RequestParams = {}
    ) =>
      this.request<ConstructionPlanVO2, any>({
        path: `/constructionPlan/getConstructionPlanDetailById`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 查询方案记录
     *
     * @tags 施工计划表模块
     * @name PageUsingGet
     * @summary 查询方案记录
     * @request GET:/constructionPlan/getPlanSchemeHistoryRecord
     */
    pageUsingGet: (
      query?: {
        /** 施工计划planId */
        planId?: string;
        /**
         * pageNo
         * @format int32
         * @default 1
         */
        pageNo?: number;
        /**
         * pageSize
         * @format int32
         * @default 10
         */
        pageSize?: number;
      },
      params: RequestParams = {}
    ) =>
      this.request<IPageConstructionPlanSchemeHistoryVO2, any>({
        path: `/constructionPlan/getPlanSchemeHistoryRecord`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 查询施工计划表列表
     *
     * @tags 施工计划表模块
     * @name PageUsingGet1
     * @summary 分页查询施工计划表列表
     * @request GET:/constructionPlan/page
     */
    pageUsingGet1: (
      query?: {
        /** 模糊查询字段 */
        context?: string;
        /**
         * 企业类型
         * @format int32
         */
        enterpriseType?: number;
        /**
         * 结束时间
         * @format date-time
         */
        planEndTime?: string;
        /**
         * 开始时间
         * @format date-time
         */
        planStartTime?: string;
        /**
         * pageNo
         * @format int32
         * @default 1
         */
        pageNo?: number;
        /**
         * pageSize
         * @format int32
         * @default 10
         */
        pageSize?: number;
      },
      params: RequestParams = {}
    ) =>
      this.request<IPageConstructionPlanVO2, any>({
        path: `/constructionPlan/page`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 更新施工计划表
     *
     * @tags 施工计划表模块
     * @name UpdateConstructionPlanUsingPost
     * @summary 更新施工计划表
     * @request POST:/constructionPlan/updateConstructionPlan
     */
    updateConstructionPlanUsingPost: (
      dto: ConstructionPlanDTO,
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionPlan/updateConstructionPlan`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),
  };
  constructionScheme = {
    /**
     * @description 批量删除方案表
     *
     * @tags 方案表模块
     * @name BatchDeleteBySchemeNosUsingGet
     * @summary 批量删除方案表
     * @request GET:/constructionScheme/batchDeleteBySchemeNos
     */
    batchDeleteBySchemeNosUsingGet: (
      query?: {
        /** deleteNos数组.方案编号 */
        deleteNos?: string[];
      },
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionScheme/batchDeleteBySchemeNos`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 方案审核结果-回调
     *
     * @tags 方案表模块
     * @name CheckResultUsingPost
     * @summary 方案审核结果-回调接口
     * @request POST:/constructionScheme/checkResult
     */
    checkResultUsingPost: (
      checkDTO: SchemeCheckDTO,
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionScheme/checkResult`,
        method: "POST",
        body: checkDTO,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 查询方案表详情
     *
     * @tags 方案表模块
     * @name GetConstructionSchemeBySchemeNoUsingGet
     * @summary 单条查询方案表详情
     * @request GET:/constructionScheme/getConstructionSchemeBySchemeNo
     */
    getConstructionSchemeBySchemeNoUsingGet: (
      query?: {
        /** 方案编号 */
        schemeNo?: string;
      },
      params: RequestParams = {}
    ) =>
      this.request<ConstructionSchemeVO2, any>({
        path: `/constructionScheme/getConstructionSchemeBySchemeNo`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 查询方案审核记录
     *
     * @tags 方案表模块
     * @name GetSchemeAuditLinkHistoryUsingGet
     * @summary 查询某方案的审核记录
     * @request GET:/constructionScheme/getSchemeAuditLinkHistory
     */
    getSchemeAuditLinkHistoryUsingGet: (
      query?: {
        /** 方案编号 */
        schemeNo?: string;
      },
      params: RequestParams = {}
    ) =>
      this.request<ListConstructionSchemeAuditLinkVO, any>({
        path: `/constructionScheme/getSchemeAuditLinkHistory`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 方案保存表
     *
     * @tags 方案表模块
     * @name SaveConstructionSchemeUsingPost
     * @summary 保存-方案保存表
     * @request POST:/constructionScheme/saveConstructionScheme
     */
    saveConstructionSchemeUsingPost: (
      dto: ConstructionSchemeDTO,
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionScheme/saveConstructionScheme`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 上报方案
     *
     * @tags 方案表模块
     * @name SubmitConstructionSchemeUsingPost
     * @summary 上报方案
     * @request POST:/constructionScheme/submitConstructionScheme
     */
    submitConstructionSchemeUsingPost: (
      dto: ConstructionSchemeDTO,
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionScheme/submitConstructionScheme`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),
  };
  constructionSchemeAuditLink = {
    /**
     * @description 新增方案审核链路表
     *
     * @tags 方案审核链路表模块
     * @name AddConstructionSchemeAuditLinkUsingPost
     * @summary 新增方案审核链路表
     * @request POST:/constructionSchemeAuditLink/addConstructionSchemeAuditLink
     */
    addConstructionSchemeAuditLinkUsingPost: (
      dto: ConstructionSchemeAuditLinkDTO,
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionSchemeAuditLink/addConstructionSchemeAuditLink`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 批量新增方案审核链路表
     *
     * @tags 方案审核链路表模块
     * @name BatchAddConstructionSchemeAuditLinkUsingPost
     * @summary 批量新增方案审核链路表
     * @request POST:/constructionSchemeAuditLink/batchAddConstructionSchemeAuditLink
     */
    batchAddConstructionSchemeAuditLinkUsingPost: (
      addList: ConstructionSchemeAuditLinkDTO[],
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionSchemeAuditLink/batchAddConstructionSchemeAuditLink`,
        method: "POST",
        body: addList,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 批量删除方案审核链路表
     *
     * @tags 方案审核链路表模块
     * @name BatchDeleteByIdsUsingGet1
     * @summary 批量删除方案审核链路表
     * @request GET:/constructionSchemeAuditLink/batchDeleteByIds
     */
    batchDeleteByIdsUsingGet1: (
      query?: {
        /** deleteIds数组 */
        deleteIds?: string[];
      },
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionSchemeAuditLink/batchDeleteByIds`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 查询方案审核链路表详情
     *
     * @tags 方案审核链路表模块
     * @name GetConstructionSchemeAuditLinkByIdUsingGet
     * @summary 单条查询方案审核链路表详情
     * @request GET:/constructionSchemeAuditLink/getConstructionSchemeAuditLinkById
     */
    getConstructionSchemeAuditLinkByIdUsingGet: (
      query?: {
        /** 唯一id */
        auditId?: string;
      },
      params: RequestParams = {}
    ) =>
      this.request<ConstructionSchemeAuditLinkVO2, any>({
        path: `/constructionSchemeAuditLink/getConstructionSchemeAuditLinkById`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 查询方案审核链路表列表
     *
     * @tags 方案审核链路表模块
     * @name PageUsingGet2
     * @summary 分页查询方案审核链路表列表
     * @request GET:/constructionSchemeAuditLink/page
     */
    pageUsingGet2: (
      query?: {
        /** 模糊查询字段 */
        context?: string;
        /**
         * 结束时间
         * @format date-time
         */
        endTime?: string;
        /**
         * 开始时间
         * @format date-time
         */
        startTime?: string;
        /**
         * pageNo
         * @format int32
         * @default 1
         */
        pageNo?: number;
        /**
         * pageSize
         * @format int32
         * @default 10
         */
        pageSize?: number;
      },
      params: RequestParams = {}
    ) =>
      this.request<IPageConstructionSchemeAuditLinkVO2, any>({
        path: `/constructionSchemeAuditLink/page`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 更新方案审核链路表
     *
     * @tags 方案审核链路表模块
     * @name UpdateConstructionSchemeAuditLinkUsingPost
     * @summary 更新方案审核链路表
     * @request POST:/constructionSchemeAuditLink/updateConstructionSchemeAuditLink
     */
    updateConstructionSchemeAuditLinkUsingPost: (
      dto: ConstructionSchemeAuditLinkDTO,
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/constructionSchemeAuditLink/updateConstructionSchemeAuditLink`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),
  };
  constructionSchemeDevice = {
    /**
     * @description 查询方案设备表列表
     *
     * @tags 方案设备表模块
     * @name PageDeviceUsingGet
     * @summary 分页查询方案设备表列表
     * @request GET:/constructionSchemeDevice/page
     */
    pageDeviceUsingGet: (
      query?: {
        /** 方案编号 */
        schemeNo?: string;
        /**
         * pageNo
         * @format int32
         * @default 1
         */
        pageNo?: number;
        /**
         * pageSize
         * @format int32
         * @default 10
         */
        pageSize?: number;
      },
      params: RequestParams = {}
    ) =>
      this.request<IPageConstructionSchemeDeviceVO2, any>({
        path: `/constructionSchemeDevice/page`,
        method: "GET",
        query: query,
        ...params,
      }),
  };
  constructionSchemeProcess = {
    /**
     * @description 根据方案编号获取所有流程和工序(整棵树)
     *
     * @tags 方案流程表模块
     * @name GetConstructionSchemeProcessUsingGet
     * @summary 根据方案编号获取所有流程和工序(整棵树)
     * @request GET:/constructionSchemeProcess/getConstructionSchemeProcess
     */
    getConstructionSchemeProcessUsingGet: (
      query?: {
        /** 方案编号 */
        schemeNo?: string;
      },
      params: RequestParams = {}
    ) =>
      this.request<ListConstructionSchemeProcessVO, any>({
        path: `/constructionSchemeProcess/getConstructionSchemeProcess`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 每次添加流程节点都需要获取
     *
     * @tags 方案流程表模块
     * @name GetProcessNoUsingGet
     * @summary 获取流程编号
     * @request GET:/constructionSchemeProcess/getProcessNo
     */
    getProcessNoUsingGet: (params: RequestParams = {}) =>
      this.request<String, any>({
        path: `/constructionSchemeProcess/getProcessNo`,
        method: "GET",
        ...params,
      }),

    /**
     * @description 更新某个节点的完成状态
     *
     * @tags 方案流程表模块
     * @name UpdateNodeProcessStatusUsingPost
     * @summary 更新某个节点的完成状态
     * @request POST:/constructionSchemeProcess/updateNodeProcessStatus
     */
    updateNodeProcessStatusUsingPost: (
      dto: ConstructionSchemeProcessDTO,
      params: RequestParams = {}
    ) =>
      this.request<String, any>({
        path: `/constructionSchemeProcess/updateNodeProcessStatus`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),
  };
  constructionSchemeTool = {
    /**
     * @description 查询方案工具表列表
     *
     * @tags 方案工具表模块
     * @name PageToolUsingGet
     * @summary 分页查询方案工具表列表
     * @request GET:/constructionSchemeTool/page
     */
    pageToolUsingGet: (
      query?: {
        /** 方案编号 */
        schemeNo?: string;
        /**
         * pageNo
         * @format int32
         * @default 1
         */
        pageNo?: number;
        /**
         * pageSize
         * @format int32
         * @default 10
         */
        pageSize?: number;
      },
      params: RequestParams = {}
    ) =>
      this.request<IPageConstructionSchemeToolVO2, any>({
        path: `/constructionSchemeTool/page`,
        method: "GET",
        query: query,
        ...params,
      }),
  };
  constructionSchmePerson = {};
  higherScheme = {};
  zone = {
    /**
     * @description 新增各级域
     *
     * @tags 各级域模块
     * @name AddZoneUsingPost
     * @summary 新增各级域
     * @request POST:/zone/addZone
     */
    addZoneUsingPost: (dto: ZoneDTO, params: RequestParams = {}) =>
      this.request<Object, any>({
        path: `/zone/addZone`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 批量新增各级域
     *
     * @tags 各级域模块
     * @name BatchAddZoneUsingPost
     * @summary 批量新增各级域
     * @request POST:/zone/batchAddZone
     */
    batchAddZoneUsingPost: (addList: ZoneDTO[], params: RequestParams = {}) =>
      this.request<Object, any>({
        path: `/zone/batchAddZone`,
        method: "POST",
        body: addList,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description 批量删除各级域
     *
     * @tags 各级域模块
     * @name BatchDeleteByIdsUsingGet2
     * @summary 批量删除各级域
     * @request GET:/zone/batchDeleteByIds
     */
    batchDeleteByIdsUsingGet2: (
      query?: {
        /** deleteIds数组 */
        deleteIds?: string[];
      },
      params: RequestParams = {}
    ) =>
      this.request<Object, any>({
        path: `/zone/batchDeleteByIds`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 查询各级域详情
     *
     * @tags 各级域模块
     * @name GetZoneByIdUsingGet
     * @summary 单条查询各级域详情
     * @request GET:/zone/getZoneById
     */
    getZoneByIdUsingGet: (
      query?: {
        /** 唯一id */
        zoneId?: string;
      },
      params: RequestParams = {}
    ) =>
      this.request<ZoneVO2, any>({
        path: `/zone/getZoneById`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 查询各级域列表
     *
     * @tags 各级域模块
     * @name PageUsingGet4
     * @summary 分页查询各级域列表
     * @request GET:/zone/page
     */
    pageUsingGet4: (
      query?: {
        /** 模糊查询字段 */
        context?: string;
        /**
         * 结束时间
         * @format date-time
         */
        endTime?: string;
        /**
         * 开始时间
         * @format date-time
         */
        startTime?: string;
        /**
         * pageNo
         * @format int32
         * @default 1
         */
        pageNo?: number;
        /**
         * pageSize
         * @format int32
         * @default 10
         */
        pageSize?: number;
      },
      params: RequestParams = {}
    ) =>
      this.request<IPageZoneVO2, any>({
        path: `/zone/page`,
        method: "GET",
        query: query,
        ...params,
      }),

    /**
     * @description 更新各级域
     *
     * @tags 各级域模块
     * @name UpdateZoneUsingPost
     * @summary 更新各级域
     * @request POST:/zone/updateZone
     */
    updateZoneUsingPost: (dto: ZoneDTO, params: RequestParams = {}) =>
      this.request<Object, any>({
        path: `/zone/updateZone`,
        method: "POST",
        body: dto,
        type: ContentType.Json,
        ...params,
      }),
  };
}
