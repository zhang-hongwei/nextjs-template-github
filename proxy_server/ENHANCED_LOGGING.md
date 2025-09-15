# 增强的代理服务器日志

## 🎯 新增功能

### 1. 详细的错误信息
- **时间戳**：每个日志都包含时间戳
- **错误类型**：显示具体的错误代码（如 ECONNREFUSED, ETIMEDOUT 等）
- **目标地址**：显示失败的完整请求地址
- **错误建议**：提供针对性的解决方案

### 2. 完整的请求/响应日志
- **请求日志**：显示所有代理请求的详细信息
- **响应日志**：显示响应状态码和内容类型
- **状态码着色**：成功(绿色)、重定向(黄色)、错误(红色)

### 3. 调试模式
```bash
# 开启详细调试信息（显示请求头）
DEBUG_PROXY=true npm run server:city
```

## 🔍 日志示例

### 正常请求
```
[14:30:15] [PROXY] GET /api/v1/user/info → http://192.168.3.242:8088/user/info
[14:30:15] [RESPONSE] 200 /api/v1/user/info (application/json)
```

### 错误请求
```
[14:30:20] ERROR  API代理失败
  ❌ 错误类型: ECONNREFUSED
  🎯 请求地址: http://192.168.3.242:8088/user/info
  📝 错误详情: connect ECONNREFUSED 192.168.3.242:8088
  🔧 可能原因: 目标服务器拒绝连接，请检查服务器是否启动
```

## 📋 常见错误类型及解决方案

| 错误代码 | 含义 | 解决方案 |
|---------|------|----------|
| `ECONNREFUSED` | 连接被拒绝 | 检查目标服务器是否启动 |
| `ENOTFOUND` | 域名解析失败 | 检查域名/IP地址是否正确 |
| `ETIMEDOUT` | 连接超时 | 检查网络连接或服务器响应速度 |
| `ECONNRESET` | 连接被重置 | 可能是服务器主动断开连接 |
| `Parse Error` | 解析错误 | 目标服务返回了非HTTP格式数据 |
| `Invalid response status` | 无效状态码 | 目标服务返回错误状态 |

## 🚀 启动命令

```bash
# 基础启动
npm run server:city

# 开启调试模式
DEBUG_PROXY=true npm run server:city

# 切换服务器级别
SERVER_LEVEL=province npm start
```

## 📊 输出格式

### 成功响应
- 绿色显示 200-299 状态码
- 显示响应内容类型

### 重定向响应  
- 黄色显示 300-399 状态码

### 错误响应
- 红色显示 400+ 状态码
- 详细的错误分析和建议

## 🔧 配置选项

### 环境变量
- `SERVER_LEVEL`: 服务器级别 (station/city/province)
- `DEBUG_PROXY`: 开启调试模式 (true/false)
- `PORT`: 服务器端口 (默认: 3001)

### 日志级别
- 普通模式：显示基本请求/响应信息
- 调试模式：额外显示请求头信息