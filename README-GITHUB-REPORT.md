# GitHub 周报生成器

一个基于 Next.js + MUI + Zustand 开发的 GitHub 提交记录周报生成工具，帮助团队和个人快速生成美观的代码提交周报。

## 🌟 主要功能

### 1. GitHub 认证
- 支持 GitHub Personal Access Token 认证
- Token 安全存储在浏览器本地，不上传服务器
- 自动验证 Token 有效性

### 2. 仓库管理
- 自动获取用户有权限的仓库列表
- 支持仓库搜索和筛选
- 支持多仓库同时选择
- 支持手动添加仓库（格式：owner/repo）

### 3. 提交记录获取
- 灵活的时间范围选择：
  - 本周（周一到周日）
  - 上周
  - 自定义日期范围
- 高级配置选项：
  - 包含/排除合并提交
  - 按作者分组
  - 按日期分组

### 4. 周报生成
- 自动生成结构化的 Markdown 周报
- 包含统计概览、仓库分布、作者贡献等
- 支持实时预览和在线编辑
- 响应式设计，支持移动端

### 5. 导出与分享
- **下载格式**：
  - Markdown (.md)
  - 纯文本 (.txt)
  - PDF（即将支持）
- **复制功能**：
  - 复制完整内容
  - 复制摘要信息
- **社交分享**：
  - Twitter、LinkedIn、Facebook
  - 系统原生分享（移动端）

## 🚀 快速开始

### 前置要求
1. 获取 GitHub Personal Access Token：
   - 访问 [GitHub Settings → Tokens](https://github.com/settings/tokens/new)
   - 点击 "Generate new token (classic)"
   - 选择权限：`repo`（完整仓库访问权限）
   - 复制生成的 token

### 使用步骤
1. 访问应用主页
2. 点击 "GitHub 周报生成器"
3. 按照引导完成以下步骤：
   - **步骤 1**：输入 GitHub Token 进行认证
   - **步骤 2**：选择要统计的仓库
   - **步骤 3**：设置时间范围和高级配置
   - **步骤 4**：生成并预览周报，导出或分享

## 📋 周报示例

生成的周报包含以下内容：

```markdown
# 周报 - 2025-W38

## 时间范围
**开始日期**: 2025-09-15
**结束日期**: 2025-09-21
**仓库**: owner/repo1, owner/repo2

## 提交汇总
- **总提交数**: 42
- **参与人数**: 5
- **涉及仓库**: 3

## 仓库统计
- **owner/repo1**: 25 次提交
- **owner/repo2**: 17 次提交

## 开发者提交详情

### 张三
**提交数**: 15

#### 2025-09-15
- feat: 新增用户登录功能 ([a1b2c3d](https://github.com/...))
- fix: 修复密码验证问题 ([e4f5g6h](https://github.com/...))

#### 2025-09-16
- docs: 更新 README 文档 ([i7j8k9l](https://github.com/...))
```

## 🛠️ 技术栈

- **前端框架**: Next.js 15 + React 19
- **UI 组件库**: Material-UI v7
- **状态管理**: Zustand 5.0
- **类型检查**: TypeScript + Zod
- **GitHub API**: @octokit/rest
- **Markdown 渲染**: react-markdown + remark-gfm
- **日期处理**: Day.js

## 📁 项目结构

```
src/
├── app/github-report/         # 主页面
├── components/
│   ├── github/               # GitHub 相关组件
│   │   ├── TokenInput.tsx    # Token 输入组件
│   │   ├── RepoSelector.tsx  # 仓库选择器
│   │   └── CommitFetcher.tsx # 提交记录获取
│   └── report/              # 报告相关组件
│       ├── ReportPreview.tsx # 报告预览
│       └── ExportButtons.tsx # 导出按钮
├── lib/
│   ├── github/              # GitHub API 封装
│   │   ├── client.ts        # API 客户端
│   │   └── api.ts          # 工具函数
│   └── export/             # 导出功能
│       └── markdown.ts     # Markdown 导出
├── store/slices/           # Zustand store
│   ├── authSlice.ts        # 认证状态
│   ├── repoSlice.ts        # 仓库状态
│   └── reportSlice.ts      # 报告状态
└── types/                  # 类型定义
    ├── github.ts           # GitHub 类型
    └── report.ts           # 报告类型
```

## 🔒 安全性

- **Token 安全**: GitHub Token 仅存储在浏览器本地存储中，不会传输到任何服务器
- **权限最小化**: 只需要 `repo` 权限即可正常使用
- **无服务器依赖**: 纯前端应用，无需担心服务器数据泄露

## 🎯 使用场景

- **团队周报**: 快速生成团队周报，展示开发进度
- **个人总结**: 记录个人代码贡献，用于绩效评估
- **项目回顾**: 分析项目开发活跃度和参与度
- **开源贡献**: 展示开源项目贡献情况

## 🚀 部署说明

本应用为纯前端应用，可以部署到任何静态托管服务：

```bash
# 安装依赖
pnpm install

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start
```

## 📝 注意事项

1. **Token 权限**: 确保 GitHub Token 具有 `repo` 权限
2. **API 限制**: GitHub API 有速率限制，大量仓库可能需要等待
3. **浏览器兼容**: 建议使用现代浏览器（Chrome、Firefox、Safari、Edge）
4. **网络要求**: 需要稳定的网络连接访问 GitHub API

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建特性分支：`git checkout -b feature/new-feature`
3. 提交更改：`git commit -m 'Add new feature'`
4. 推送分支：`git push origin feature/new-feature`
5. 提交 Pull Request

## 📄 许可证

本项目采用 MIT 许可证，详见 [LICENSE](LICENSE) 文件。

---

如有问题或建议，欢迎通过 Issue 反馈！