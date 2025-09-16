export const REPORT_STEPS = [
  {
    label: "GitHub 认证",
    description: "输入您的 GitHub Personal Access Token",
  },
  {
    label: "选择仓库",
    description: "选择要生成周报的仓库",
  },
  {
    label: "获取提交记录",
    description: "设置时间范围并获取提交记录",
  },
  {
    label: "生成周报",
    description: "预览和导出周报",
  },
] as const;

export type SnackbarSeverity = "success" | "error";