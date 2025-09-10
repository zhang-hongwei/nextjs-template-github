# 📊 数据库设置指南

## 🏠 本地 PostgreSQL 安装与配置

### macOS 安装

```bash
# 使用 Homebrew 安装 PostgreSQL
brew install postgresql@14

# 启动 PostgreSQL 服务
brew services start postgresql@14

# 创建数据库用户和数据库
psql postgres
```

```sql
-- 在 psql 中执行
CREATE USER postgres WITH PASSWORD 'password';
ALTER USER postgres CREATEDB;
CREATE DATABASE nextjs_template_dev OWNER postgres;
CREATE DATABASE nextjs_template_test OWNER postgres;
\q
```

### Windows 安装

1. 下载 PostgreSQL 安装包：https://www.postgresql.org/download/windows/
2. 安装时设置用户名 `postgres`，密码 `password`
3. 默认端口 `5432`

### Linux (Ubuntu) 安装

```bash
# 安装 PostgreSQL
sudo apt update
sudo apt install postgresql postgresql-contrib

# 设置 postgres 用户密码
sudo -u postgres psql
```

```sql
-- 在 psql 中执行
ALTER USER postgres PASSWORD 'password';
CREATE DATABASE nextjs_template_dev OWNER postgres;
CREATE DATABASE nextjs_template_test OWNER postgres;
\q
```

## 🚀 数据库初始化

```bash
# 1. 安装依赖
pnpm install

# 2. 生成数据库迁移文件
pnpm db:generate

# 3. 执行数据库迁移
pnpm db:migrate

# 4. 可选：填充种子数据
pnpm db:seed
```

## 🔄 切换到远程数据库

如需使用 Supabase 或其他远程数据库：

```bash
# 编辑 .env.development
# 注释本地数据库
# DATABASE_URL=postgresql://postgres:password@localhost:5432/nextjs_template_dev

# 启用远程数据库
REMOTE_DATABASE_URL=your_remote_database_url
```

## 🛠️ 常用命令

```bash
# 查看数据库状态
pnpm db:studio

# 重置数据库
pnpm db:push

# 生成新的迁移
pnpm db:generate

# 执行迁移
pnpm db:migrate
```

## 🔍 故障排除

### 连接失败
- 确保 PostgreSQL 服务正在运行
- 检查用户名、密码、数据库名是否正确
- 确认端口 5432 未被占用

### 权限问题
```sql
-- 赋予用户更多权限
ALTER USER postgres WITH SUPERUSER;
```

### 重置数据库
```bash
# 删除并重新创建数据库
dropdb nextjs_template_dev
createdb nextjs_template_dev -O postgres
```