# 饮食记录App - 使用指南

## 功能介绍

这是一个基于 Next.js 15 + Drizzle ORM + MUI v7 开发的饮食记录应用，帮助用户记录每日饮食、追踪营养摄入、管理健康目标。

### 核心功能

1. **📸 拍照记录**
   - 快速拍照或上传图片记录饮食
   - 自动识别餐别（早餐/午餐/晚餐/加餐）
   - 添加描述、地点、评分
   - 自定义标签分类

2. **📅 时间轴展示**
   - 按时间顺序展示饮食记录
   - 清晰的日期分组
   - 卡片式展示，包含图片、描述、营养信息

3. **📆 日历视图**
   - 月度日历查看饮食记录分布
   - 点击日期查看当天详细记录
   - 直观显示记录密度

4. **📊 营养统计**
   - 每日营养摄入追踪（热量、蛋白质、碳水、脂肪）
   - 设置个人健康目标（减脂/增肌/维持）
   - 进度条展示目标完成情况

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置数据库

创建 `.env` 文件（或修改 `.env.local`）：

```env
# 使用本地PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/meals_db"

# 或使用Neon云数据库（推荐）
DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/meals_db?sslmode=require"

# Clerk认证配置（可选）
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_secret
```

### 3. 运行数据库迁移

```bash
# 生成迁移文件
npm run db:generate

# 执行迁移
npm run db:push

# 可选：打开数据库管理界面
npm run db:studio
```

### 4. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000/meals 开始使用

## 项目结构

```
src/
├── app/
│   ├── meals/                 # 饮食记录主模块
│   │   ├── layout.tsx        # 底部导航布局
│   │   ├── page.tsx          # 时间轴页面
│   │   ├── record/           # 记录页面
│   │   ├── calendar/         # 日历页面
│   │   └── stats/            # 统计页面
│   └── api/
│       ├── meal-records/     # 饮食记录API
│       ├── nutrition-stats/  # 营养统计API
│       └── health-goals/     # 健康目标API
├── database/
│   └── schema/
│       └── mealRecords.ts    # 数据库模型
└── store/
    └── mealRecords/          # Zustand状态管理
```

## 技术栈

- **框架**: Next.js 15 (App Router)
- **数据库**: PostgreSQL + Drizzle ORM
- **UI组件**: MUI v7
- **状态管理**: Zustand
- **认证**: Clerk (可选)
- **日期处理**: date-fns

## 后续扩展建议

### 阶段二：AI功能增强
- 集成AI识别食物种类
- 自动估算热量和营养成分
- 智能饮食建议

### 阶段三：社交功能
- 用户关注系统
- 点赞评论功能
- 美食推荐分享

### 阶段四：数据分析
- 周/月报告生成
- 饮食趋势分析
- 健康改善追踪

## 注意事项

1. **图片存储**：当前使用base64存储图片，生产环境建议使用云存储服务（如AWS S3、Cloudinary）
2. **数据库**：推荐使用Neon等云数据库服务，自动处理备份和扩展
3. **认证**：已集成Clerk认证，需要配置相关密钥
4. **PWA支持**：可添加PWA配置，支持离线使用和安装到手机

## 问题反馈

如有问题或建议，请在项目issues中提出。