# WebSocket 库 API 参考

## 📚 目录

- [核心 Hook](#核心-hook)
- [Provider 组件](#provider-组件)
- [工具函数](#工具函数)
- [类型定义](#类型定义)
- [常量](#常量)

## 🎯 核心 Hook

### useWebSocket

基础 WebSocket 连接管理 Hook。

```typescript
function useWebSocket(options: UseWebSocketOptions): UseWebSocketReturn
```

#### 参数

```typescript
interface UseWebSocketOptions {
    config: WebSocketConfig;
    enabled?: boolean;      // 是否启用，默认 true
    autoConnect?: boolean;  // 是否自动连接，默认 true
}
```

#### 返回值

```typescript
interface UseWebSocketReturn {
    // 状态
    state: WebSocketState;
    isConnected: boolean;
    isReconnecting: boolean;
    connectionState: string;
    error: Error | null;
    
    // 方法
    connect: (options?: ConnectionOptions) => Promise<void>;
    disconnect: (code?: number, reason?: string) => void;
    reconnect: () => Promise<void>;
    send: (message: any) => Promise<SendResult>;
    sendRaw: (data: string | ArrayBuffer | Blob) => Promise<SendResult>;
    
    // 事件监听
    onMessage: (listener: MessageListener) => () => void;
    onStateChange: (listener: StateListener) => () => void;
    
    // 工具
    getMetrics: () => Record<string, number>;
}
```

#### 示例

```typescript
const webSocket = useWebSocket({
    config: {
        url: 'wss://api.example.com/ws',
        reconnect: true,
        maxReconnectAttempts: 5
    },
    enabled: true,
    autoConnect: true
});

// 监听消息
useEffect(() => {
    return webSocket.onMessage((data) => {
        console.log('收到消息:', data);
    });
}, [webSocket.onMessage]);

// 发送消息
const handleSend = async () => {
    const result = await webSocket.send({ type: 'ping' });
    if (!result.success) {
        console.error('发送失败:', result.error);
    }
};
```

---

### useWebSocketMessage

专门处理消息相关逻辑的 Hook。

```typescript
function useWebSocketMessage<T = any>(
    options: UseWebSocketMessageOptions<T>
): UseWebSocketMessageReturn<T>
```

#### 参数

```typescript
interface UseWebSocketMessageOptions<T> {
    client: IWebSocketClient | null;
    filter?: (data: any) => data is T;
    maxMessages?: number;       // 最大消息数，默认 100
    enableHistory?: boolean;    // 启用历史记录，默认 true
}
```

#### 返回值

```typescript
interface UseWebSocketMessageReturn<T> {
    messages: T[];
    lastMessage: T | null;
    messageHistory: T[];
    messageStats: {
        totalReceived: number;
        totalSent: number;
        averageSize: number;
    };
    
    // 方法
    clearMessages: () => void;
    addMessage: (message: T) => void;
    removeMessage: (index: number) => void;
    getMessageById: (id: string) => T | null;
}
```

#### 示例

```typescript
interface ChatMessage {
    id: string;
    user: string;
    message: string;
    timestamp: number;
}

const {
    messages,
    lastMessage,
    clearMessages,
    messageStats
} = useWebSocketMessage<ChatMessage>({
    client: webSocketClient,
    filter: (data): data is ChatMessage => 
        data && typeof data.id === 'string' && typeof data.message === 'string',
    maxMessages: 50,
    enableHistory: true
});
```

---

### useWebSocketState

细粒度的状态管理 Hook。

```typescript
function useWebSocketState<T = WebSocketState>(
    options: UseWebSocketStateOptions<T>
): UseWebSocketStateReturn<T>
```

#### 参数

```typescript
interface UseWebSocketStateOptions<T> {
    client: IWebSocketClient | null;
    selector?: (state: WebSocketState) => T;
    equalityFn?: (a: T, b: T) => boolean;
}
```

#### 返回值

```typescript
interface UseWebSocketStateReturn<T> {
    state: T;
    isLoading: boolean;
}
```

#### 专用 Hook

```typescript
// 连接状态
const connectionState = useWebSocketConnectionState(client);
// 返回: { isConnected, isReconnecting, connectionState, reconnectAttempts, ... }

// 消息状态
const messageState = useWebSocketMessageState(client);
// 返回: { messagesSent, messagesReceived, lastMessage }

// 错误状态
const errorState = useWebSocketErrorState(client);
// 返回: { lastError, hasError, clearError }
```

---

### useWebSocketFull

组合所有功能的完整 Hook。

```typescript
function useWebSocketFull<T = any>(
    options: UseWebSocketFullOptions<T>
): UseWebSocketFullReturn<T>
```

#### 参数

```typescript
interface UseWebSocketFullOptions<T> {
    config: WebSocketConfig;
    enabled?: boolean;
    autoConnect?: boolean;
    messageFilter?: (data: any) => data is T;
    maxMessages?: number;
    enableHistory?: boolean;
}
```

#### 返回值

包含 `useWebSocket` 和 `useWebSocketMessage` 的所有返回值，以及额外的状态信息。

---

## 🏗️ Provider 组件

### WebSocketProvider

提供全局 WebSocket 连接的 Context Provider。

```typescript
interface WebSocketProviderProps {
    children: ReactNode;
    config?: WebSocketConfig;
    url?: string;           // 简化配置，只需要 URL
    enabled?: boolean;
    autoConnect?: boolean;
    fallback?: ReactNode;   // 错误时的回退 UI
    onError?: (error: Error) => void;
}
```

#### 示例

```typescript
<WebSocketProvider
    config={{
        url: 'wss://api.example.com/ws',
        reconnect: true,
        heartbeatInterval: 30000
    }}
    enabled={true}
    autoConnect={true}
    onError={(error) => console.error('WebSocket 错误:', error)}
>
    <App />
</WebSocketProvider>

// 或者简化配置
<WebSocketProvider url="wss://api.example.com/ws">
    <App />
</WebSocketProvider>
```

---

### useWebSocketContext

获取 WebSocket Context 的 Hook。

```typescript
function useWebSocketContext(): WebSocketContextValue
```

#### 返回值

```typescript
interface WebSocketContextValue {
    // 状态
    state: WebSocketState;
    isConnected: boolean;
    isReconnecting: boolean;
    connectionState: string;
    error: Error | null;
    
    // 连接管理
    connect: (options?: ConnectionOptions) => Promise<void>;
    disconnect: (code?: number, reason?: string) => void;
    reconnect: () => Promise<void>;
    
    // 消息发送
    send: (message: any) => Promise<SendResult>;
    sendRaw: (data: string | ArrayBuffer | Blob) => Promise<SendResult>;
    
    // 监听器管理
    addMessageListener: (listener: MessageListener) => () => void;
    removeMessageListener: (listener: MessageListener) => void;
    addStateListener: (listener: StateListener) => () => void;
    removeStateListener: (listener: StateListener) => void;
    
    // 工具方法
    getMetrics: () => Record<string, number>;
    getClient: () => IWebSocketClient | null;
}
```

#### 示例

```typescript
function MyComponent() {
    const { isConnected, send, addMessageListener } = useWebSocketContext();
    
    useEffect(() => {
        const removeListener = addMessageListener((data) => {
            console.log('收到消息:', data);
        });
        return removeListener;
    }, [addMessageListener]);
    
    return (
        <button 
            onClick={() => send({ message: 'Hello' })}
            disabled={!isConnected}
        >
            发送消息
        </button>
    );
}
```

---

### WebSocketErrorBoundary

WebSocket 错误边界组件。

```typescript
interface WebSocketErrorBoundaryProps {
    children: ReactNode;
    fallback?: ReactNode | ((error: Error) => ReactNode);
    onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
    resetOnPropsChange?: boolean;
    resetKeys?: any[];
}
```

#### 示例

```typescript
<WebSocketErrorBoundary
    fallback={(error) => (
        <div>
            <h3>WebSocket 连接出现问题</h3>
            <p>{error.message}</p>
            <button onClick={() => window.location.reload()}>
                重新加载
            </button>
        </div>
    )}
    onError={(error, errorInfo) => {
        console.error('WebSocket 错误:', error, errorInfo);
        // 发送错误报告
    }}
>
    <WebSocketProvider config={{ url: 'wss://api.example.com/ws' }}>
        <App />
    </WebSocketProvider>
</WebSocketErrorBoundary>
```

---

## 🔧 工具函数

### URL 工具

```typescript
// URL 验证
isValidWebSocketUrl(url: string): boolean

// URL 标准化
normalizeWebSocketUrl(url: string): string

// URL 解析
parseWebSocketUrl(url: string): ParsedWebSocketUrl

// URL 构建
buildWebSocketUrl(options: WebSocketUrlOptions): string

// 安全检查
isSecureWebSocketUrl(url: string): boolean

// 域名提取
getWebSocketDomain(url: string): string

// 端口提取
getWebSocketPort(url: string): number

// URL 比较
compareWebSocketUrls(url1: string, url2: string): boolean

// 查询参数处理
extractQueryParams(url: string): Record<string, string>
addQueryParams(url: string, params: Record<string, string>): string
removeQueryParams(url: string, keys: string[]): string

// 本地检查
isLocalWebSocketUrl(url: string): boolean
```

### 消息工具

```typescript
// 消息序列化
serializeMessage(message: any, options?: SerializationOptions): string

// 消息反序列化
deserializeMessage(data: string, options?: SerializationOptions): any

// 消息验证
validateMessage(data: any, schema?: any): boolean

// 心跳消息
createHeartbeatMessage(): any
createPingMessage(): any
createPongMessage(): any
isHeartbeatMessage(data: any): boolean
isPingMessage(data: any): boolean
isPongMessage(data: any): boolean

// 消息 ID
generateMessageId(): string

// 消息大小
getMessageSize(message: any): number

// 批处理
createBatchMessage(messages: any[]): BatchMessage
parseBatchMessage(batchMessage: BatchMessage): any[]

// 过滤器
createTypeFilter(type: string): MessageFilter
createPropertyFilter(property: string, value: any): MessageFilter
combineFilters(...filters: MessageFilter[]): MessageFilter

// 转换器
createPropertyMapper(mapping: Record<string, string>): MessageTransformer

// 验证器
createSchemaValidator(schema: any): MessageValidator

// 统计收集器
createMessageStatsCollector(): MessageStatsCollector
```

### 便捷创建函数

```typescript
// 快速连接
quickConnect(url: string, onMessage?: MessageListener): IWebSocketClient

// 环境特定客户端
createDevWebSocketClient(url: string, options?: any): IWebSocketClient
createProdWebSocketClient(url: string, options?: any): IWebSocketClient
createTestWebSocketClient(url: string, options?: any): IWebSocketClient

// 工厂函数
createWebSocketClient(config: WebSocketConfig): IWebSocketClient
createWebSocketClientWithPreset(
    preset: 'development' | 'production' | 'testing',
    config: WebSocketConfig
): IWebSocketClient
```

---

## 📋 类型定义

### 核心类型

```typescript
// WebSocket 配置
interface WebSocketConfig {
    url: string;
    protocols?: string[];
    reconnect?: boolean;
    maxReconnectAttempts?: number;
    reconnectInterval?: number;
    heartbeatInterval?: number;
    connectionTimeout?: number;
    enableLogging?: boolean;
    logLevel?: LogLevel;
    
    // 事件回调
    onOpen?: (event: Event) => void;
    onClose?: (event: CloseEvent) => void;
    onMessage?: (data: any) => void;
    onError?: (error: Error) => void;
    onStateChange?: (state: WebSocketState) => void;
}

// WebSocket 状态
interface WebSocketState {
    isConnected: boolean;
    isReconnecting: boolean;
    connectionState: ConnectionState;
    reconnectAttempts: number;
    connectedAt: Date | null;
    disconnectedAt: Date | null;
    messagesSent: number;
    messagesReceived: number;
    lastMessage: any;
    lastError: Error | null;
}

// 发送结果
interface SendResult {
    success: boolean;
    error?: Error;
    timestamp: Date;
}

// 连接选项
interface ConnectionOptions {
    timeout?: number;
    retries?: number;
}

// 监听器类型
type MessageListener = (data: any) => void;
type StateListener = (state: WebSocketState) => void;
```

### Hook 类型

```typescript
// useWebSocket 选项
interface UseWebSocketOptions {
    config: WebSocketConfig;
    enabled?: boolean;
    autoConnect?: boolean;
}

// useWebSocketMessage 选项
interface UseWebSocketMessageOptions<T> {
    client: IWebSocketClient | null;
    filter?: (data: any) => data is T;
    maxMessages?: number;
    enableHistory?: boolean;
}

// useWebSocketState 选项
interface UseWebSocketStateOptions<T> {
    client: IWebSocketClient | null;
    selector?: (state: WebSocketState) => T;
    equalityFn?: (a: T, b: T) => boolean;
}
```

---

## 📊 常量

### 连接状态

```typescript
const CONNECTION_STATES = {
    CONNECTING: 'connecting',
    CONNECTED: 'connected',
    DISCONNECTING: 'disconnecting',
    DISCONNECTED: 'disconnected',
    RECONNECTING: 'reconnecting'
} as const;

type ConnectionState = typeof CONNECTION_STATES[keyof typeof CONNECTION_STATES];
```

### 关闭代码

```typescript
const CLOSE_CODES = {
    NORMAL_CLOSURE: 1000,
    GOING_AWAY: 1001,
    PROTOCOL_ERROR: 1002,
    UNSUPPORTED_DATA: 1003,
    // ... 更多代码
} as const;
```

### 错误类型

```typescript
const ERROR_TYPES = {
    CONNECTION_ERROR: 'connection_error',
    TIMEOUT_ERROR: 'timeout_error',
    PROTOCOL_ERROR: 'protocol_error',
    AUTHENTICATION_ERROR: 'authentication_error'
} as const;
```

### 日志级别

```typescript
const LOG_LEVELS = {
    DEBUG: 'debug',
    INFO: 'info',
    WARN: 'warn',
    ERROR: 'error'
} as const;
```

### 事件名称

```typescript
const EVENTS = {
    OPEN: 'open',
    CLOSE: 'close',
    MESSAGE: 'message',
    ERROR: 'error',
    STATE_CHANGE: 'state_change'
} as const;
```

---

## 🔗 相关链接

- [使用说明](./README.md)
- [快速开始](./QUICK_START.md)
- [示例代码](./examples/)
- [测试用例](./tests/)
