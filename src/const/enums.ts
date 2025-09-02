import { PresetStatusColorType } from 'antd/lib/_util/colors';
import { CSSProperties } from 'react';

export const formatEnumsForTable = (m: Map<any, string>) => {
  const ret: any = {};
  m.forEach((value, key) => {
    ret[key] = value;
  });
  return ret;
};

export const ALARM_TYPE_LIST = new Map([
  [4, '未戴安全帽'],
  [5, '未穿工作服'],
  [6, '打电话'],
  [7, '吸烟报警'],
  [8, '烟火报警'],
  [16, '睡岗'],
  [17, '离岗'],
  [18, '通道占用'],
  [19, '物品遗失'],
  [20, '区域入侵'],
  [21, '电动车进电梯'],
  [22, '消防通道占用'],
]);

// 设备来源
export const DEVICE_SOURCE = new Map([
  [0, 'Uface'],
  [1, '智诺'],
  [2, '腾达设备'],
  [3, '视频监控'],
  [4, '门禁'],
  [5, 'E905(门磁控制器)'],
  [6, '海康塔吊'],
  [7, '海康环境监测'],
  [8, '升降机 '],
  [9, 'NVR'],
  [10, '手持机'],
  [11, '车辆冲洗设备'],
  [12, '测温设备'],
  [520004, '携稳塔吊'],
  [500004, '携稳环境监测'],
  [510004, '携稳升降机'],
  [101, '安全帽'],
]);

// 企业类型
export const ENTERPRISE_TYPE = new Map([
  [0, '甲方单位'],
  [1, '监理单位'],
  [13, '承建单位']
]);
// export const ENTERPRISE_TYPE = new Map([
//   [1, '监理单位'],
//   [2, '建设单位'],
//   [3, '施工单位'],
//   [4, '专业分包'],
//   [5, '劳务公司'],
//   [6, '设备分包'],
//   [7, '材料分包'],
//   [8, '后勤分包'],
//   [9, '特殊设备'],
//   [10, '勘察单位'],
//   [11, '设计单位'],
//   [12, '其他'],
// ]);

// 账号类型
export const USER_TYPE_ENUM = new Map([
  [1, '施工单位'],
  [6, '建设单位'],
  [3, '劳务公司'],
  [4, '住建局'],
  [5, '人社局'],
  [9, '项目层'],
  [8, '代理商'],
  [10, '二级代理'],
  [7, '监理单位'],
]);

export enum USER_TYPE {
  '施工单位' = 1,
  '建设单位' = 6,
  '劳务公司' = 3,
  '住建局' = 4,
  '人社局' = 5,
  '项目层' = 9,
  '代理商' = 8,
  '二级代理' = 10,
  '监理单位' = 7,
}

// 项目进度
export const PROJECT_PROGRESS = new Map([
  [1, '筹备'],
  [2, '在建'],
  [3, '完工'],
  [4, '停工'],
]);

// 身份
export const IDENTITY_TYPE = new Map([
  [97, '安管人员'],
  [98, '工人'],
  [99, '管理人员'],
]);

// 项目详情 申报项目进度
export const PROJECT_INFO_DECLARE_PROGRESS = new Map<
  number,
  {
    text: string;
    color: string;
  }
>([
  [1, { text: '筹备', color: '#FFA42E' }],
  [2, { text: '在建', color: '#4766FF' }],
  [3, { text: '完工', color: '#46CF84' }],
  [4, { text: '停工', color: '#C7C7C7' }],
]);

// 申报项目进度
export const PROJECT_DECLARE_PROGRESS = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [1, { text: '筹备', status: 'warning' }],
  [2, { text: '在建', status: 'processing' }],
  [3, { text: '完工', status: 'success' }],
  [4, { text: '停工', status: 'default' }],
]);

export const PLAIN_OPTIONS = new Map([
  ['envelop', '包住'],
  ['baoChi', '包吃'],
  ['weekend', '周末双休'],
  ['doublePay', '年底双薪'],
  ['FiveInsurancesAndOneFund', '五险一金'],
  ['wordsComplement', '话补'],
  ['overtimePremium', '加班补助'],
  ['freeTraining', '免费培训'],
  ['housingSubsidy', '房补'],
  ['travelAllowance', '交通补助'],
  ['coverall', '工作服'],
  ['articles', '劳保用品'],
  ['hyperthermia', '高温补贴'],
  ['seniority', '工龄补贴'],
  ['Holidays', '节假日发放现金和礼品'],
]);

// 项目状态
export const PROJECT_STATUS = new Map([
  [1, '完工'],
  [2, '停工'],
]);

// 项目整改星级
export const RECTIFICATION_STAR = new Map([
  [1, '一星'],
  [2, '二星'],
  [3, '三星'],
  [4, '四星'],
  [5, '五星'],
]);
// 项目整改隐患级别  hiddenLevel
export const RECTIFICATION_HIDDENLEVEL = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [1, { text: '全部', status: 'error' }],
  [2, { text: '重大风险', status: 'error' }],
  [3, { text: '较大风险', status: 'warning' }],
  [4, { text: '一般风险', status: 'processing' }],
  [5, { text: '低风险', status: 'default' }],
]);

// 项目整改进度状态  progressStatus
export const RECTIFICATION_PROGRESSSTATUS = new Map([
  [1, '待整改'],
  [2, '整改未完成'],
  [3, '整改完成'],
  [4, '待复检'],
  [5, '复检合格'],
  [6, '复检不合格'],
]);

export const PAYROLL_BANK = new Map([
  [0, '杭州招商银行系统'],
  [1, '薪莫愁云代发系统'],
]);

export const RECTIFICATION_STATUS = [
  {
    status: '待整改',
    type: 'rgba(255,164,46,0.05)',
    color: 'rgb(255, 164, 46)',
    border: '1px solid rgb(255, 164, 46, 0.3)',
  },
  {
    status: '整改未完成',
    type: 'rgba(255,71,90,0.05)',
    color: '#FF475A',
    border: '1px solid rgb(255, 71, 90,0.3)',
  },
  {
    status: '整改完成',
    type: 'rgba(79,115,255,0.05)',
    color: '#4F73FF',
    border: '1px solid rgb(79, 115, 255,0.3)',
  },
  {
    status: '待复检',
    type: 'rgba(132,117,255,0.05)',
    color: '#8475FF',
    border: '1px solid rgb(132, 117, 255,0.3)',
  },
  {
    status: '复检合格',
    type: 'rgba(70,207,132,0.05)',
    color: '#46CF84',
    border: '1px solid rgb(70, 207, 132,0.3)',
  },
  {
    status: '复检不合格',
    type: 'rgba(255,71,90,0.05)',
    color: '#FF475A',
    border: '1px solid rgb(255, 71, 90, 0.3)',
  },
];

// 项目活动类型
export const PROJECT_ACTIVITY_TYPE = new Map([
  [1, '勘查'],
  [2, '设计'],
  [3, '施工总承包'],
  [4, '施工专业承包'],
  [5, '施工劳务'],
  [6, '监理'],
  [7, '工程总承包'],
  [8, '项目管理'],
  [9, '其他'],
]);

// 项目分类
export const PROJECT_TYPE = new Map([
  [1, '房屋建筑工程'],
  [2, '市政工程'],
  [3, '机电安装工程'],
  [4, '铁路工程'],
  [5, '公路工程'],
  [6, '港口与航道工程'],
  [7, '水利水电工程'],
  [8, '电力工程'],
  [9, '矿山工程'],
  [10, '冶炼工程'],
  [11, '化工石油工程'],
  [12, '通信工程'],
  [13, '人防工程'],
  [14, '消防工程'],
  [15, '其他'],
]);

// 建设规模
export const PROJECT_SIZE = new Map([
  [1, '大型'],
  [2, '中型'],
  [3, '小型'],
]);

// 建筑性质
export const PROJECT_NATURE = new Map([
  [1, '新建'],
  [2, '改建'],
  [3, '扩建'],
  [4, '恢复'],
  [5, '迁建'],
  [6, '拆除'],
  [7, '其他'],
]);

// 人员类型
export const PERSON_TYPE = new Map([
  [1, '农民工'],
  [2, '非农民工'],
]);

// 是否有重大病史
export const IS_MEDICAL_HISTORY = new Map([
  [1, '是'],
  [0, '否'],
]);

// 政治面貌
export const POLITICAL_FACE = new Map([
  [1, '群众'],
  [2, '团员'],
  [3, '党员'],
]);

// 户口性质
export const RESIDENCE_NATURE = new Map([
  [1, '非农户口'],
  [2, '农业户口'],
]);

// 婚姻状况
export const IS_MARRIED = new Map([
  [0, '未婚'],
  [1, '已婚'],
]);

// 是否加入工会
export const IS_JOIN_GUILD = new Map([
  [1, '是'],
  [0, '否'],
]);

// 年龄
export const AGE_LIST = new Map([
  ['0-29', '30岁以下'],
  ['30-39', '30-39'],
  ['40-49', '40-49'],
  ['50-59', '50-59'],
  ['60-200', '60岁以上'],
]);

// 学历
export const QUALIFICATION = new Map([
  [1, '初中'],
  [2, '高中'],
  [3, '大专'],
  [4, '大学'],
  [5, '硕士'],
  [6, '博士'],
]);

// 学位
export const ACADEMIC_DEGREE = new Map([
  [1, '学士'],
  [2, '硕士'],
  [3, '博士'],
]);

// 是否购买工伤意外保险
export const IS_ACCIDENT_INSURANCE = new Map([
  [1, '是'],
  [0, '否'],
]);

// 是否参与安全教育
export const IS_EDUCATION = new Map([
  [1, '是'],
  [0, '否'],
]);

// 安全教育结果
export const EDUCATION_RESULT = new Map([
  [1, '合格'],
  [2, '不合格'],
  [3, '未培训'],
]);

// 是否体检
export const IS_CHECK = new Map([
  [1, '是'],
  [0, '否'],
]);

export const ATTENDANCE_TYPE_LIST = new Map([
  [0, '正常'],
  [1, '考勤中'],
  [2, '异常'],
  [3, '迟到'],
  [4, '早退'],
  [5, '迟到且早退'],
]);

// 角色
export const ROLE = new Map([
  [1, '项目经理'],
  [2, '工程经理'],
  // [3, '项目监理'],
  [4, '资料员'],
  [5, '劳务员'],
  // [6, '项目工长'],
  [7, '材料员'],
  [8, '一般作业人员'],
  [9, '总监理工程师'],
  [10, '副总监理工程师'],
  [11, '安全监理工程师'],
  [12, '专业监理工程师'],
  [13, '监理工程师'],
  [14, '监理员'],
  [15, '监理安全员'],
  [16, '项目总工程师'],
  [17, '项目技术负责人'],
  [18, '项目工程师'],
  [19, '项目管理员'],
  [20, '项目副经理'],
  [21, '项目总监'],
  [22, '施工员'],
  [23, '质量员'],
  [24, '安全员'],
  [25, '标准员'],
  [26, '机械员'],
  [27, '总监理工程师代表'],
  [28, '测量员'],
  [29, '试验员'],
  [30, '造价员'],
  [31, '质量负责人'],
  [32, '安全负责人'],
  [33, '技术负责人'],
  [34, '生产经理'],
  [35, '物资材料工程师'],
  // [36, '其它'],
  [37, '特殊作业人员'],
  [38, '监管人员'],
  [999, '其他'],
]);

// 工种
export const WORK_TYPE = new Map([
  [1, '管理人员'],
  [2, '普工'],
  [3, '木工'],
  [4, '抹灰工'],
  [5, '钢筋工'],
  [6, '混凝土工'],
  [7, '泥工'],
  [8, '幕墙制作工'],
  [9, '金属工'],
  [10, '装饰装修工'],
  [11, '模板工'],
  [12, '建筑电工'],
  [13, '砌筑工'],
  [14, '架子工'],
  [15, '机械设备安装工'],
  [16, '通风工'],
  [17, '安装起重工'],
  [18, '安装钳工'],
  [19, '电气设备安装调试工'],
  [20, '管道工'],
  [21, '变电安装工'],
  [22, '司泵工'],
  [23, '挖掘铲运和桩工机械司机'],
  [24, '桩机操作工'],
  [25, '起重信号工'],
  [26, '建筑起重机械安装拆卸工'],
  [27, '室内成套设施安装工'],
  [28, '建筑门窗幕墙安装工'],
  [29, '防水工'],
  [30, '石工'],
  [31, '电焊工'],
  [32, '爆破工'],
  [33, '除尘工'],
  [34, '测量放线工'],
  [35, '线路架设工'],
  [36, '古建筑传统石工'],
  [37, '古建筑传统瓦工'],
  [38, '古建筑传统彩画工'],
  [39, '古建筑传统木工'],
  [40, '古建筑传统油工'],
  [41, '杂工'],
  [42, '升降机司机'],
  [43, '物料提升机司机'],
  [44, '高处作业吊篮安装拆卸工'],
  [45, '建筑起重机械安装质量检测工(塔式起重机)'],
  [46, '建筑起重机械安装质量检测工(施工升降机)'],
  [50, '水电工'],
  [51, '塔吊司机'],
  [52, '其他'],
]);

// 工种
export const WORK_TYPE_LEVEL = new Map([
  [1, '高'],
  [2, '中'],
  [3, '低'],
]);

// 人员状态（1，3都可视为进场）
export const PERSON_STATUS = new Map([
  [1, { text: '在场', status: 'success', }],
  [2, { text: '离场', status: 'error', }],
]);

export const BLACK_STATUS = new Map([
  [0, { text: '在场', status: 'success', }],
  [1, { text: '离场', status: 'error', }],
]);

export const PRESENCE_STATUS = new Map([
  [1, { text: '离场', status: 'error', }],
  [2, { text: '在场', status: 'success', }],
  [0, { text: '无', status: 'processing', }],
]);

// 性别
export const GENDER = new Map([
  [1, '男'],
  [2, '女'],
]);

// 设备识别方式
export const DEVICE_REC_TYPE = new Map([
  [1, '本地识别'],
  [2, '云端识别'],
]);

// 设备在线状态
export const DEVICE_ONLINE_STATE = new Map([
  [2, '在线'],
  [3, '离线'],
]);

// 设备进出门标识
export const DEVICE_DOOR_TYPE = new Map([
  [1, '进门'],
  [2, '出门'],
]);

// 分包类型
export const SUBCONTRACT_TYPE = new Map([
  [1, '专业分包'],
  [2, '劳务分包'],
]);

// 单位类型
export const UNIT_TYPE = new Map([
  [1, '勘察测量'],
  [2, '管理单位'],
  [3, '设计单位'],
  [4, '智能化工程'],
  [5, '体育工艺工程'],
  [6, '机电工程'],
  [7, '景观工程'],
  [8, '消防工程'],
  [9, '项目管理'],
  [10, '造价咨询'],
  [11, '建设单位'],
  [12, '机电总承包单位'],
  [13, '房建总承包单位'],
  [14, '市政总承包单位'],
  [15, '勘察审查'],
  [16, '第三方监测'],
  [17, '监理单位'],
  [18, '政府机构'],
  [19, '其他'],
]);

// 合同状态
export const PROTOCOL_STATUS = new Map([
  [1, '待发送'],
  [2, '签署中'],
  [3, '已完成'],
  [4, '已过期'],
  [5, '已拒签'],
  [6, '已上传'],
]);

// !! 结算进度状态
export const SETTLEMENT_STATUS = new Map([
  [1, '结算中'],
  [2, '待审核'],
  [3, '审核中'],
  [4, '审核不通过'],
  [5, '发放中'],
  [6, '发放失败'],
  [7, '银行审批完成'],
  [100, '完成'],
]);

// 文件类型
export const FILE_TYPE = {
  acceptanceLetter: '勘察/设计/施工/监理单位中标通知书',
  constructionContract: '施工合同',
  contingencyPlan: '应急预案清单',
  examinationReport: '施工图实际文件审查报告',
  productionCommitment: '建设/施工/监理法定代表人及项目负责人安全生产承诺书',
  registForm: '建设工程质量安全监督注册登记表',
  supervisionContract: '监理合同',
  usingPlan: '安全防护/文明施工措施费用使用计划',
  relatedInsurance: '工伤保险凭证',
};

// 审批状态
export const DECLARE_DETAIL_STATUS = new Map([
  [1, { text: '待审批', type: 'warning' }],
  [2, { text: '审批通过', type: 'success' }],
  [3, { text: '审批不通过', type: 'error' }],
]);

export const DECLARE_STATUS = {
  1: {
    status: '待审批',
    color: '#FFA42E',
  },
  2: {
    status: '审批通过',
    color: '#0CC991',
  },
  3: {
    status: '审批不通过',
    color: '#FF475A',
  },
};

export const SALARY_PAYOFF_STATUS = new Map([
  [0, '未发放'],
  [1, '已发放'],
  [2, '发放失败'],
]);

export const TEMPLATE_TAG_LIST = [
  { key: 'personName', value: '姓名' },
  { key: 'sex', value: '性别' },
];

// ** 合同类型
export const PROTOCOL_LIST = new Map([[1, '劳动合同']]);

// 审核类型
export const AUDIT_TYPE = new Map([
  [1, '工资单'],
  [2, '合同'],
]);

// 审核状态
export const APPROVE_TAGS = new Map([
  [1, '待审核'],
  [2, '审核通过'],
  [3, '审核不通过'],
  [4, '审核已终止'],
]);
// 审批状态
export const APPROVE_TYPE = new Map([
  [1, '待审批'],
  [2, '通过'],
  [3, '不通过'],
]);

// 定位终端类型
export const CARLOCATE_TYPE = new Map([
  [0, '车载定位终端'],
  [1, '非车载定位终端'],
]);
// 积分类型
export const CREDITS_TYPE = new Map([
  [0, '全部类型'],
  [1, '正向激励'],
  [2, '负面处罚'],
]);

// 积分类型-详情
export const COUNT_TYPE = new Map([
  [0, '全部类型'],
  [1, '正向激励'],
  [2, '负面处罚'],
  [3, '物品兑换'],
]);

export const RULE_LIST = {
  1: {
    title: '按照考勤分布计算工时',
    text: [
      '根据最早上班打卡与最晚下班打卡进行工时统计，如果最晚下班时间迟于正常下班时间，以正常下班时间为工时统计的截止时间（不统计延后15分钟时间）',
      '中午12点以前算上午打卡,12点以后至正常下班时间(延后15分钟)为下午打卡,其他为加班打卡',
      '仅上午或下午打卡(间隔为1小时),且考勤有至少有一对进出, 记 0.5 工',
      '上午打卡 -> 下午打卡 且无迟到或早退的记 1 工',
      '上午打卡 -> 下午打卡 -> 加班打卡 且无迟到或早退记 1.5 工',
      '下午打卡 -> 加班打卡 记 1 工',
      '上午迟到打卡 -> 下午正常下班 记0.5工',
      '上午正常打卡 -> 下午早退 记0.5工',
      '上午迟到打卡 ->下午早退  记0工',
      '加班打卡（累计时长大于等于1小时） 记 0.5 工',
    ],
  },
  2: {
    title: '按照考勤组数计算工时',
    text: [
      '任意时间中最早进入与最晚出门记录时差做为工时统计，无迟到早退规则',
      '最早上班打卡与最晚下班打卡 时长必须 大于等1小时可进行记工统计',
      '上班打卡+下班打卡算1组考勤',
      '全天考勤次数大于或等于设定的考勤组数,记 1 工',
      '该规则无加班统计',
    ],
  },
  3: {
    title: '按照考勤时间计算工时',
    text: [
      '任意时间中最早进入与最晚出门记录时差做为工时统计',
      '系统将正全勤时间平分为2部分，分别按0.5工与1工进行统计，例如设置正全勤时间为8小时，最早进入与最晚出门时差在0-4小时范围，记0工，4-8小时范围内，记0.5工，超过8小时，记1工。',
    ],
  },
  4: {
    title: '按照早中晚考勤计算工时（严格上下班，一天4次）',
    text: [
      '上午上班有效时间 = 上午上班开始时间 ----> 午休结束时间',
      '下午上班有效时间 = 午休开始时间 ----> 晚饭结束时间',
      '加班有效时间 = 晚饭开始时间 ----> 加班下班时间的开始时间',
      '上午上班有效时间、下午上班有效时间、加班有效时间均按一组进出进行统计，不符合一组进出记录的均无效',
      '任意不在规定时间段内的打卡无效',
      '各组进出记录 上班和下班打卡时长必须大于30分钟才有效',
      '上午上下班时间段有进出场,下午上下班时间段有进出场, 记 1 工',
      '上午上下班时间段有进出场, 记 0.5 工',
      '下午上下班时间段有进出场, 记 0.5 工',
      '无迟到早退规则',
    ],
  },
  5: {
    title: '自定义考勤',
    text: [
      '自定义设置最晚上班时间和正常下班时间，上班时间前2小时和下班时间后2小时为有效打卡',
      '可设置的最大上班时长为12小时， 例如 设置最晚上班时间 7:00  最早下班时间18:00  加上前后延时2小时， 一天的最大有效工时为16小时',
      '任意时间中，最早进入与最晚出门记录时差做为工作时长，正常下班时间必须在最晚上班时间之后',
      '大于等于最大工时或正常下班时间1小时后算加班，记0.5工',
      '规则中()内数字可自定义设置',
      '规则修改后，次日生效',
    ],
  },
};

export enum RULE_TYPE {
  '按照考勤分布计算工时' = 1,
  '按照考勤组数计算工时' = 2,
  '按照考勤时间计算工时' = 3,
  '按照早中晚考勤计算工时' = 4,
  '自定义考勤' = 5,
}

export const JUDGE_LIST = new Map([
  [0, '否'],
  [1, '是'],
]);

// 专户银行类型
export const ACCOUNT_TYPE = new Map([
  [1, '中兴银行'],
  [2, '招商银行'],
  [3, '兴业银行'],
]);

// 工人银行类型
export const WORKER_BANK_LIST = new Map([
  [1, '中兴银行'],
  [2, '招商银行'],
  [3, '兴业银行'],
  [4, '中国建设银行'],
  [5, '中国交通银行'],
  [6, '中国农业银行'],
  [7, '浦发银行'],
  [8, '民生银行'],
  [9, '中国银行'],
  [10, '深发展银行'],
  [11, '华夏银行'],
  [12, '光大银行'],
  [13, '广发银行'],
  [14, '中国工商银行'],
  [15, '杭州银行'],
  [16, '中银富登村镇银行'],
  [17, '宁波余姚农村合作银行营业部'],
  [18, '北京银行'],
  [19, '邮政储蓄银行'],
  [20, '江苏银行'],
  [21, '北京农商行'],
  [22, '渤海银行'],
  [23, '浙江泰隆商业银行'],
  [24, '上海农商行'],
  [25, '宁波银行'],
  [26, '苏州银行'],
  [27, '杭州联合银行'],
  [28, '鄞州银行'],
  [29, '包商银行'],
  [30, '稠州银行'],
  [31, '上海银行'],
  [32, '浙江省农村信用社联合社'],
  [33, '南京银行'],
  [34, '广东发展银行'],
  [35, '徽商银行'],
  [36, '温州银行'],
  [37, '台州银行'],
  [38, '平安银行'],
  [39, '哈尔滨银行'],
  [40, '余杭农村商业银行'],
  [41, '天津银行'],
  [42, '河北银行股份有限公司'],
  [43, '邯郸银行股份有限公司'],
  [44, '邢台银行股份有限公司'],
  [45, '保定银行股份有限公司'],
  [46, '张家口市商业银行股份有限公司'],
  [47, '承德银行股份有限公司'],
  [48, '沧州银行股份有限公司'],
  [49, '廊坊银行'],
  [50, '衡水银行股份有限公司'],
  [51, '晋商银行股份有限公司'],
  [52, '晋城银行'],
  [53, '晋中银行'],
  [54, '内蒙古银行股份有限公司'],
  [55, '乌海银行股份有限公司'],
  [56, '鄂尔多斯银行股份有限公司'],
  [57, '盛京银行'],
  [58, '鞍山银行股份有限公司'],
  [59, '锦州银行'],
  [60, '葫芦岛银行股份有限公司'],
  [61, '营口沿海银行股份有限公司'],
  [62, '阜新银行'],
  [63, '辽阳银行'],
  [64, '吉林银行'],
  [65, '龙江银行股份有限公司'],
  [66, '江苏长江商业银行'],
  [67, '宁波通商银行股份有限公司'],
  [68, '嘉兴银行'],
  [69, '湖州银行股份有限公司'],
  [70, '绍兴银行'],
  [71, '金华银行股份有限公司'],
  [72, '浙江民泰商业银行股份有限公司'],
  [73, '福建海峡银行股份有限公司'],
  [74, '厦门银行股份有限公司'],
  [75, '泉州银行股份有限公司'],
  [76, '南昌银行'],
  [77, '九江银行股份有限公司'],
  [78, '赣州银行股份有限公司'],
  [79, '上饶银行'],
  [80, '齐鲁银行'],
  [81, '青岛银行'],
  [82, '齐商银行'],
  [83, '枣庄银行股份有限公司'],
  [84, '东营银行股份有限公司'],
  [85, '烟台银行股份有限公司'],
  [86, '潍坊银行'],
  [87, '济宁银行股份有限公司'],
  [88, '泰安市商业银行'],
  [89, '莱商银行'],
  [90, '威海市商业银行'],
  [91, '德州银行股份有限公司'],
  [92, '临商银行股份有限公司'],
  [93, '日照银行股份有限公司'],
  [94, '郑州银行'],
  [95, '中原银行'],
  [96, '洛阳银行'],
  [97, '平顶山银行股份有限公司'],
  [98, '汉口银行'],
  [99, '湖北银行股份有限公司'],
  [100, '华融湘江银行股份有限公司'],
  [101, '长沙银行股份有限公司'],
  [102, '广州银行股份有限公司'],
  [103, '珠海华润银行'],
  [104, '广东华兴银行股份有限公司'],
  [105, '广东南粤银行股份有限公司'],
  [106, '东莞银行股份有限公司'],
  [107, '广西北部湾银行'],
  [108, '柳州银行'],
  [109, '桂林银行股份有限公司'],
  [110, '成都银行'],
  [111, '重庆银行'],
  [112, '自贡市商业银行'],
  [113, '攀枝花市商业银行'],
  [114, '泸州市商业银行'],
  [115, '德阳银行股份有限公司'],
  [116, '绵阳市商业银行'],
  [117, '遂宁市商业银行'],
  [118, '乐山市商业银行'],
  [119, '宜宾市商业银行'],
  [120, '南充市商业银行股份有限公司'],
  [121, '贵阳银行股份有限公司'],
  [122, '贵州银行股份有限公司'],
  [123, '曲靖市商业银行'],
  [124, '玉溪市商业银行'],
  [125, '西安银行股份有限公司'],
  [126, '长安银行股份有限公司'],
  [127, '兰州银行股份有限公司'],
  [128, '甘肃银行股份有限公司'],
  [129, '青海银行股份有限公司'],
  [130, '宁夏银行'],
  [131, '乌鲁木齐市商业银行'],
  [132, '昆仑银行股份有限公司'],
  [133, '无锡农村商业银行股份有限公司'],
  [134, '江苏江阴农村商业银行股份有限公司'],
  [135, '江苏江南农村商业银行股份有限公司'],
  [136, '太仓农村商业银行'],
  [137, '昆山农村商业银行'],
  [138, '吴江农村商业银行'],
  [139, '张家港农村商业银行'],
  [140, '广州农村商业银行股份有限公司'],
  [141, '广东顺德农村商业银行股份有限公司'],
  [142, '海口联合农村商业银行股份有限公司'],
  [143, '成都农村商业银行股份有限公司'],
  [144, '重庆农村商业银行股份有限公司'],
  [145, '天津农商银行'],
  [146, '北京顺义银座村镇银行股份有限公司'],
  [147, '江西赣州银座村镇银行股份有限公司'],
  [148, '重庆三峡银行'],
  [149, '深圳前海微众银行'],
  [150, '吉林农村信用社'],
  [151, '江苏省农村信用社联合社'],
  [152, '安徽省农村信用社联合社'],
  [153, '福建省农村信用社'],
  [154, '山东省农联社'],
  [155, '湖北农信'],
  [156, '武汉农村商业银行股份有限公司'],
  [157, '广东省农村信用社联合社'],
  [158, '深圳农村商业银行股份有限公司'],
  [159, '东莞农村商业银行股份有限公司'],
  [160, '广西农村信用社'],
  [161, '海南省农村信用社'],
  [162, '四川省联社'],
  [163, '云南省农村信用社'],
  [164, '宁夏黄河农村商业银行股份有限公司'],
  [165, '国家开发银行'],
  [166, '中信银行'],
  [167, '恒丰银行'],
  [168, '浙商银行'],
  [169, '厦门国际银行'],
  [170, '华一银行'],
  [171, '河南省农村信用社联合社'],
  [172, '宁波甬城农村商业银行股份有限公司'],
  [175, '湖南农村信用合作社'],
]);

// 分行
export const BANK_CODE_LIST = new Map([
  [10, '北京'],
  [12, '离岸分行'],
  [13, '总行离岸中心'],
  [20, '广州'],
  [21, '上海'],
  [22, '天津'],
  [23, '重庆'],
  [24, '沈阳'],
  [25, '南京'],
  [27, '武汉'],
  [28, '成都'],
  [29, '西安'],
  [35, '太原'],
  [37, '郑州'],
  [38, '石家在'],
  [39, '唐山'],
  [41, '大连'],
  [43, '长春'],
  [45, '哈尔滨'],
  [47, '呼和浩特'],
  [51, '银川'],
  [52, '苏州'],
  [53, '青岛'],
  [54, '宁波'],
  [55, '合肥'],
  [56, '济南'],
  [57, '杭州'],
  [58, '温州'],
  [59, '福州'],
  [60, '泉州'],
  [62, '无锡'],
  [63, '南通'],
  [65, '烟台'],
  [69, '东莞'],
  [71, '圉宁'],
  [72, '西宁'],
  [73, '长沙'],
  [75, '深圳'],
  [77, '佛山'],
  [79, '南昌'],
  [85, '贵阳'],
  [87, '昆明'],
  [89, '海口'],
  [91, '乌鲁木齐'],
  [92, '厦门'],
  [93, '兰州'],
  [97, '香港'],
  [3, '总行会计部'],
  [1, '总行'],
]);

// 文章分类
export const ARTICLE_TYPE = new Map([
  [1, '党规党章'],
  [2, '重要讲话'],
  [3, '中央精神'],
  [4, '个人提升'],
  [5, '正能量'],
  // [6, '党建活动'],
]);

// 文档分类
export const DOCUMENT_TYPE = new Map([
  [1, '消息公告'],
  [2, '科学施工'],
  [3, '政策文件'],
]);

// 党建活动状态
export const PARTY_STATUSTIME = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [0, { text: '未开始', status: 'warning' }],
  [1, { text: '进行中', status: 'processing' }],
  [2, { text: '已结束', status: 'default' }],
]);
// 党员类型
export const MEMBER_TYPE = new Map([
  [1, '正式党员'],
  [2, '预备党员'],
]);
// 高支模监测状态
export const POINT_STATUS = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [1, { text: '正常', status: 'success' }],
  [2, { text: '离线', status: 'default' }],
  [3, { text: '报警', status: 'error' }],
  [4, { text: '预警', status: 'warning' }],
]);

// 黑名单 类型
export const BLACK_LIST_TYPE = new Map([
  [1, '打架'],
  [2, '偷窃'],
  [3, '恶意讨薪'],
  [4, '欠薪'],
  [5, '其他'],
]);

// 黑名单 状态
export const BLACK_LIST_STATUS = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [1, { text: '在库', status: 'success' }],
  [2, { text: '已移除', status: 'warning' }],
]);

// 预案等级
export const PLAN_LEVEL = new Map([
  [1, '一级'],
  [2, '二级'],
  [3, '三级'],
  [4, '四级'],
  [5, '五级'],
]);
// 预案状态
export const PLAN_STATUS = new Map([
  [1, '进行中'],
  [2, '未开始'],
  [3, '已结束'],
]);

// 通道设备状态
export const CHANNEL_STATUS = new Map([
  [1, '在线'],
  [2, '离线'],
]);

export const CHANNEL_STATUS_COLOR = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [1, { text: '在线', status: 'success' }],
  [2, { text: '离线', status: 'default' }],
]);

// 挖掘机状态
export const EXCAVATOR_STATUS_COLOR = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [1, { text: '作业中', status: 'success' }],
  [2, { text: '未作业', status: 'default' }],
  [3, { text: '休息中', status: 'processing' }],
]);

// 电焊机状态
export const WELDING_STATUS_COLOR = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [1, { text: '作业中', status: 'success' }],
  [2, { text: '未作业', status: 'default' }],
]);

// 审核状态
export const APPROVE_COLOR = new Map<
  number,
  {
    text: string;
    status: any;
  }
>([
  [0, { text: '审核不通过', status: '#FF475A' }],
  [1, { text: '审核通过', status: '#46CF84' }],
  [2, { text: '审核中', status: '#FFA42E' }],
]);

export const ALL_APPROVE_TYPE = new Map([
  [1, '新增'],
  [2, '编辑'],
  [3, '删除'],
]);

export const WORKER_APPROVE_TYPE = new Map([
  [1, '新增'],
  [2, '编辑'],
  [3, '删除'],
  [4, '复职'],
]);

// 挖掘机状态
export const EXCAVATOR_DRIVER_STATUS_COLOR = new Map<
  number,
  {
    text: string;
    status: any;
  }
>([
  [1, { text: '在线', status: '#45cf85' }],
  [0, { text: '离线', status: '#c7c7c7' }],
]);

export const BIND_STATUS = new Map([
  [1, '已绑定'],
  [0, '未绑定'],
]);

// 设置情况
export const SET_STATUS = new Map([
  [0, { text: '辅助设备待绑定', status: 'default', }],
  [1, { text: '已完成设置', status: 'success' }],
]);

export const BIND_TYPE = new Map([
  [1, '挖掘机'],
  [2, '吊机'],
  [5, '移动升降机'],
]);

export const BIND_DEVICE_TYPE = new Map([
  [23, '车载定位终端'],
  [30, '非车载定位终端'],
]);

export const BLUETOOTH_TYPE = new Map([
  [1, 23],
  [2, 23],
  [5, 23],
  [4, 30],
  [6, 30],
  [7, 30],
  [8, 30],
]);

export const BIND_TYPE_ALL = new Map([
  [1, '挖掘机'],
  [2, '吊机'],
  [5, '移动升降机'],
  [4, '安全帽'],
  [6, '电焊机'],
  [7, '切割机'],
  [8, '气瓶'],
]);

export const BIND2_TYPE = new Map([
  [4, '安全帽'],
  [6, '电焊机'],
  [7, '切割机'],
  [8, '气瓶'],
]);

// 范围类型
export const RANGE_TYPE = new Map([
  [0, '手动设置半径'],
  [1, '平面图设置范围'],
]);

// 设备状态
export const DEVICE_STATUS = new Map([
  [1, '在线'],
  [0, '离线'],
]);

// 设备状态
export const NUT_DEVICE_STATUS = new Map([
  [0, '在线'],
  [1, '离线'],
]);

// 预警状态
export const WARN_STATUS = new Map([
  [0, '正常'],
  [1, '预警'],
]);

// 预警状态
export const WARN_STATUS_SELECT = new Map([
  [1, '其他'],
  [0, '预警'],
]);

// 通道使用状态
export const CHANNEL_USE_STATUS = new Map([
  [1, '启用'],
  [2, '禁用'],
]);

// 项目详情 申报项目进度
export const LINE_STATUS = new Map<
  number,
  {
    text: string;
    status: PresetStatusColorType;
  }
>([
  [1, { text: '已开启', status: 'success' }],
  [0, { text: '已关闭', status: 'default' }],
]);

// 是否有云台(视频监控)
export const IS_CLOUD_PLATFORM = new Map([
  [1, '有'],
  [2, '无'],
]);

// 警告状态
export const ALARM_STATUS = new Map([
  [1, '报警'],
  [2, '预警'],
]);

// 警告状态-卸料
export const ALARM_DISCHARGE_STATUS = new Map([
  [1, '重量预警'],
  [2, '重量报警'],
  [3, '偏置报警'],
]);

// 处理状态
export const DONE_STATUS = new Map([
  [0, '未处理'],
  [2, '误报'],
  [1, '人工复核'],
  [4, '现场解除'],
]);

export const TEMPRATURE_STATUS = new Map([
  [0, '正常'],
  [1, '异常'],
]);

export const HEALTH_CODE_STATUS = new Map([
  ['00', '绿码'],
  ['10', '红码'],
  ['01', '黄码'],
]);

export const HEALTH_VACC_STATUS = {
  0: '无记录',
  1: '第一针',
  2: '第二针',
  3: '第三针',
  98: '部分接种',
  99: '完成接种',
};

export const RECT_MODE_STATUS = new Map([
  [1, '人像识别'],
  [2, '刷卡'],
  [3, '脸&卡双重认证'],
  [4, '人证比对'],
]);

// BIM/项目平面图可操作设备类型 - 查询用. 不需要 id 为 7 的 值
export const BIM_DEVICE_TYPE = new Map([
  [2, '塔吊'],
  [4, '升降机'],
  [11, '卸料平台'],
  [6, '视频监控'],
  [18, '临边防护'],
]);

// 表格展示用
export const TABLE_BIM_DEVICE_TYPE = new Map([
  [2, '塔吊'],
  [4, '升降机'],
  [11, '卸料平台'],
  [6, '视频监控'],
  [7, '视频监控'],
  [18, '临边防护'],
]);

// 机械使用状态
export const USE_STATUS = new Map([
  [1, '使用中'],
  [2, '已拆除'],
]);

// 设备是否有效
export const GAS_STATUS = new Map<
number,
{
  text: string;
  status: PresetStatusColorType;
}
>([
  [0, { text: '有效', status: 'success' }],
  [1, { text: '无效', status: 'default' }]
]);

// 设备是否有效-描述
export const GAS_TEXT_STATUS = new Map([
  [0, '有效'],
  [1, '失效'],
]);
// export const GAS_TEXT_STATUS = new Map<
// number,
// {
//   text: string;
//   status: PresetStatusColorType;
// }
// >([
//   [0, { text: '有效', status: 'success' }],
//   [1, { text: '失效', status: 'default' }]
// ]);

// 设备类型
export const DEVICE_TYPE = new Map([
  [1, '塔吊'],
  [2, '升降机'],
]);
// 机械使用状态
export const REPAIR_RESULT = new Map([
  [0, '正常'],
  [1, '不停机维修'],
  [2, '停机维修'],
]);

// 气瓶类型
export const AIRBOTTLE_RESULT = new Map([
  [38, '氧气瓶'],
  [39, '乙炔瓶'],
]);

// 教育类型
export const EDU_TYPE = new Map([
  ['003001', '安全教育'],
  ['003002', '入场教育'],
  ['003003', '退场教育'],
  ['003004', '技能培训'],
  ['000001', '企业培训'],
  ['000002', '项目培训'],
  ['000003', '班组培训'],
  ['000004', 'VR教育'],
  ['000005', '其它'],
]);

export const DEVICE_STATUS_ENUM = {
  1: '使用中',
  2: '已拆除',
};

// 安全等级
export const SAFE_LEAVEL = new Map([
  [1, '一级'],
  [2, '二级'],
  [3, '三级'],
  [4, '四级'],
  [5, '五级'],
]);

export const BIM_TYPE = new Map([
  [1, '建筑模型'],
  [2, '电气模型'],
  [3, '排水模型'],
  [4, '暖通模型'],
  [5, '机电模型'],
  [6, '其他模型'],
]);

// 规则设置-参建单位类型
export const ENTERPRISE_TYPE_List = new Map([
  [2, '建设单位'],
  [3, '施工单位'],
  [1, '监理单位'],
  [4, '专业分包'],
]);

// 合同类型
export const CONTRACTTYPE = new Map([
  [1, '固定期限合同'],
  [2, '以完成一定工作为期限的合同'],
]);

// 签约方式
export const SIGNINGMETHOD = new Map([
  [1, '电子合同'],
  [2, '上传合同'],
]);

// 生效状态
export const EFFECTSTATUS = new Map([
  [0, '未生效'],
  [1, '已生效'],
  [2, '已失效'],
]);

// 过期时间
export const EXPIRETIMETYPE = new Map([
  [0, '7天内过期'],
  [1, '15天内过期'],
  [2, '30天内过期'],
]);

// 有无电子签章
export const HAVESEAL = new Map([
  [0, '有'],
  [1, '无'],
]);

// 隐患统计
export const DANGER_TYPE = new Map([
  [1, '房建工程'],
  [2, '安全检查'],
]);

export const QR_STATUS_MAP = {
  '00': '绿码',
  10: '红码',
  '01': '黄码',
};

export const QR_STATUS_MAP_COLOR = {
  '00': '#46CF84 ',
  10: '#FF475A',
  '01': '#FFA42E',
};

// 人员类型
export const PEOPLE_TYPE = new Map([
  [0, '项目出勤率'],
  [1, '施工作业人员'],
  [2, '施工单位管理人员'],
  [3, '建设单位管理人员'],
  [4, '监管单位管理人员'],
  [5, '其他单位管理人员'],
]);

// 人员状态2

export const PEOPLE_STATUS = new Map([
  [1, { text: '在场', status: 'success' }],
  [2, { text: '离场', status: 'error' }],
  [3, { text: '休息', status: 'warning' }],
]);

export const VIDEO_DEVICE_TAG = new Map([
  ['1', '防疫设备'],
  ['2', '视频监控'],
  // [3, '安全帽视频'],
  ['4', '吊钩视频'],
  ['5', '人数清点'],
]);

export const VIDEO_DEVICE_TAG_SELECT = new Map([
  ['0', '全部类型'],
  ['1', '防疫设备'],
  ['2', '视频监控'],
  ['3', '安全帽视频'],
  ['4', '吊钩视频'],
  ['5', '人数清点'],
]);

// 核酸间隔
export const EPIDEMIC_INTERVAL_LIST = new Map([
  [1, '24小时（1天）'],
  [2, '48小时（2天）'],
  [3, '72小时（3天）'],
  [4, '96小时（4天）'],
  [5, '120小时（5天）'],
  [6, '144小时（6天）'],
  [7, '168小时（7天）'],
  [8, '不检测'],
]);

// 打卡间隔
export const HEALTH_INTERVAL_LIST = new Map([
  [0, '每天需打卡'],
  [1, '间隔1天'],
  [2, '间隔2天'],
  [3, '间隔3天'],
  [4, '间隔4天'],
  [5, '间隔5天'],
  [6, '间隔6天'],
  [7, '不打卡'],
]);

// 防疫健康码颜色
export const EPIDEMIC_HEALTH_CODE_LIST = new Map([
  [
    0,
    {
      text: '绿',
      label: '绿',
      url: 'https://fe-cloud.uni-ubi.com/image/1649843776704-健康码-绿.png?x-oss-process=img/q/80',
      color: '#27AE64',
      textColor: '#4A4A4A',
    },
  ],
  [
    1,
    {
      text: '黄',
      label: '黄',
      url: 'https://fe-cloud.uni-ubi.com/image/1649843776701-健康码-黄.png?x-oss-process=img/q/80',
      color: '#FFBF00',
      textColor: '#FFBF00',
    },
  ],
  [
    2,
    {
      text: '红',
      label: '红',
      url: 'https://fe-cloud.uni-ubi.com/image/1649843776697-健康码-红.png?x-oss-process=img/q/80',
      color: '#FF0000',
      textColor: '#FF0000',
    },
  ],
  [
    3,
    {
      text: '未报',
      label: '未报',
      url: 'https://fe-cloud.uni-ubi.com/image/1649843776697-健康码-红.png?x-oss-process=img/q/80',
      color: '#FF0000',
    },
  ],
]);

// 防疫
export const EPIDEMIC_HEALTH_STATUS_LIST = new Map([
  [
    0,
    {
      text: '正常',
      label: '正常（≤37.3℃）',
      textColor: '#4A4A4A',
    },
  ],
  [
    1,
    {
      text: '异常',
      label: '发烧（>37.3℃）',
      textColor: '#FF0000',
    },
  ],
]);

// 防疫 疫苗接种
export const EPIDEMIC_INOCULATION_LIST = new Map([
  [0, '未接种'],
  [1, '第一针'],
  [2, '第二针'],
  [3, '第三针'],
  [4, '已完成'],
  [5, '部分接种'],
]);

// 防疫 核酸结果
export const EPIDEMIC_NUCLEICACID_RESULT_LIST = new Map([
  [
    0,
    {
      text: '阴性',
      label: '阴性',
      color: '#27AE64',
      textColor: '#4A4A4A',
    },
  ],
  [
    1,
    {
      text: '阳性',
      label: '阳性',
      color: '#FF0000',
      textColor: '#FF0000',
    },
  ],
]);

// 防疫 行程码
export const EPIDEMIC_IS_RISK_AREA_LIST = new Map([
  [
    1,
    {
      text: '正常',
      label: '未到中高风险区域',
      url: 'https://fe-cloud.uni-ubi.com/image/1649843776707-行程码-绿.png?x-oss-process=img/q/80',
      color: '#27AE64',
      textColor: '#4A4A4A',
    },
  ],
  [
    0,
    {
      text: '异常',
      label: '到过中高风险区域',
      url: 'https://fe-cloud.uni-ubi.com/image/1649843776706-行程码-黄.png?x-oss-process=img/q/80',
      color: '#FFBF00',
      textColor: '#FF0000',
    },
  ],
]);

// 防疫 异常状态
export const EPIDEMIC_UNUSUAL_TYPE_LIST = new Map([
  [1, '健康码'],
  [2, '健康状态'],
  [3, '行程码'],
  [4, '核酸状态'],
]);

// 预警时间
export const PRE_TIME = new Map([
  [60, '1分钟'],
  [120, '2分钟'],
  [180, '3分钟'],
  [240, '4分钟'],
  [300, '5分钟'],
  [600, '10分钟'],
  [1200, '20分钟'],
  [1800, '30分钟'],
]);

// 告警时间
export const ALARM_TIME = new Map([
  [0, '及时'],
  [10, '10s'],
  [20, '20s'],
  [30, '30s'],
  [60, '1分钟'],
  [120, '2分钟'],
  [180, '3分钟'],
  [240, '4分钟'],
  [300, '5分钟'],
  [600, '10分钟'],
  [1200, '20分钟'],
  [1800, '30分钟'],
]);

export const PRE_ALARM_VALUE = new Map([
  [0, '不预警'],
  [40, '40MA'],
  [45, '45MA'],
  [50, '50MA'],
  [55, '55MA'],
  [60, '60MA'],
  [65, '65MA'],
  [70, '70MA'],
  [75, '75MA'],
  [80, '80MA'],
]);

export const ALARMING_VALUE = new Map([
  [0, '不报警'],
  [40, '40MA'],
  [45, '45MA'],
  [50, '50MA'],
  [55, '55MA'],
  [60, '60MA(建议值)'],
  [65, '65MA'],
  [70, '70MA'],
  [75, '75MA'],
  [80, '80MA'],
]);

export const PRE_TEMP_ALARM_VALUE = new Map([
  [0, '不预警'],
  [50, '50℃'],
  [55, '55℃'],
  [60, '60℃'],
  [65, '65℃'],
  [70, '70℃'],
  [75, '75℃'],
  [80, '80℃'],
  [85, '85℃'],
  [90, '90℃'],
  [95, '95℃'],
  [100, '100℃'],
]);

export const TEMP_ALARM_VALUE = new Map([
  [0, '不报警'],
  [50, '50℃'],
  [55, '55℃'],
  [60, '60℃'],
  [65, '65℃'],
  [70, '70℃'],
  [75, '75℃'],
  [80, '80℃(建议值)'],
  [85, '85℃'],
  [90, '90℃'],
  [95, '95℃'],
  [100, '100℃'],
]);

export const ACCESS_TYPE_APP = new Map([
  [1, '数智建平台'],
  [2, '微信项目小程序'],
]);

// 塔吊工作循环状态
export const CIRCLE_STATUS = new Map([
  [0, '静止'],
  [1, '上升'],
  [2, '下降'],
  [3, '左转'],
  [4, '右转'],
  [5, '向后'],
  [6, '向前'],
]);

// 二维码题目类型
export const QUESTION_TYPE = new Map([
  [1, '单选'],
  [2, '多选'],
]);

// 二维码题目类型
export const SCORE_RULE_TYPE = new Map([
  [1, '自定义'],
  [2, 'Wi-Fi教育'],
  [3, '二维码教育'],
]);

export const G_ELLIPSIS: CSSProperties = {
  display: 'block',
  overflow: 'hidden', // 超出的文本隐藏
  textOverflow: 'ellipsis', // 溢出用省略号显示
  whiteSpace: 'nowrap', // 溢出不换行
};

// 出入库类型
export const INOUT_TYPE = new Map([
  [1, '出库'],
  [2, '入库'],
]);



// 完成状态（0未开始、1进行中、2已完成）
export const PROCESS_STATUS = new Map<
  number,
  {
    text: string;
    status: any;
  }
>([
  [0, { text: '未开始', status: 'rgb(71, 102, 255)' }],
  [1, { text: '进行中', status: 'rgb(255, 164, 46)' }],
  [2, { text: '已完成', status: 'rgb(255, 71, 90)' }],
]);
