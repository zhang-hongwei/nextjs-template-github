# WebSocket 架构优化方案

## 🎯 核心问题总结

### 当前架构问题
1. **职责混乱**: 单个类承担过多职责
2. **状态重复**: Hook 和 WebSocket 类都维护状态
3. **扩展性差**: 缺乏插件机制和依赖注入
4. **测试困难**: 直接依赖浏览器 API
5. **配置分散**: 默认值和常量硬编码

## 🏗️ 优化架构设计

### 1. 分层架构

```
┌─────────────────────────────────────┐
│           React Layer               │
│  ┌─────────────┐ ┌─────────────────┐│
│  │   Hooks     │ │    Providers    ││
│  └─────────────┘ └─────────────────┘│
├─────────────────────────────────────┤
│          Service Layer              │
│  ┌─────────────┐ ┌─────────────────┐│
│  │ WebSocket   │ │   Managers      ││
│  │   Client    │ │ (Reconnect,     ││
│  │             │ │  Heartbeat)     ││
│  └─────────────┘ └─────────────────┘│
├─────────────────────────────────────┤
│           Core Layer                │
│  ┌─────────────┐ ┌─────────────────┐│
│  │   Types     │ │     Utils       ││
│  └─────────────┘ └─────────────────┘│
└─────────────────────────────────────┘
```

### 2. 核心类重构

#### WebSocketClient (核心客户端)
```typescript
interface IWebSocketClient {
    connect(): Promise<void>;
    disconnect(): void;
    send(message: any): Promise<SendResult>;
    getState(): WebSocketState;
    subscribe(listener: StateListener): () => void;
}

class WebSocketClient implements IWebSocketClient {
    private connection: IWebSocketConnection;
    private stateManager: IStateManager;
    private eventEmitter: IEventEmitter;
    
    constructor(
        connection: IWebSocketConnection,
        stateManager: IStateManager,
        eventEmitter: IEventEmitter
    ) {
        this.connection = connection;
        this.stateManager = stateManager;
        this.eventEmitter = eventEmitter;
    }
}
```

#### ConnectionManager (连接管理)
```typescript
interface IConnectionManager {
    createConnection(config: WebSocketConfig): IWebSocketConnection;
    handleReconnect(): void;
    startHeartbeat(): void;
    stopHeartbeat(): void;
}

class ConnectionManager implements IConnectionManager {
    private reconnectStrategy: IReconnectStrategy;
    private heartbeatManager: IHeartbeatManager;
    
    constructor(
        reconnectStrategy: IReconnectStrategy,
        heartbeatManager: IHeartbeatManager
    ) {
        this.reconnectStrategy = reconnectStrategy;
        this.heartbeatManager = heartbeatManager;
    }
}
```

### 3. Hook 重构

#### 基础 Hook (useWebSocket)
```typescript
// 只负责基本的连接管理
const useWebSocket = (config: WebSocketConfig) => {
    const clientRef = useRef<IWebSocketClient>();
    const [state, setState] = useState<WebSocketState>();
    
    useEffect(() => {
        const client = createWebSocketClient(config);
        clientRef.current = client;
        
        const unsubscribe = client.subscribe(setState);
        client.connect();
        
        return () => {
            unsubscribe();
            client.disconnect();
        };
    }, [config.url]);
    
    return {
        state,
        send: clientRef.current?.send,
        reconnect: clientRef.current?.reconnect,
        disconnect: clientRef.current?.disconnect
    };
};
```

#### 消息处理 Hook (useWebSocketMessage)
```typescript
// 专门处理消息相关逻辑
const useWebSocketMessage = <T = any>(
    client: IWebSocketClient,
    messageFilter?: (data: any) => data is T
) => {
    const [messages, setMessages] = useState<T[]>([]);
    const [lastMessage, setLastMessage] = useState<T>();
    
    useEffect(() => {
        const unsubscribe = client.onMessage((data) => {
            if (!messageFilter || messageFilter(data)) {
                setLastMessage(data);
                setMessages(prev => [...prev, data]);
            }
        });
        
        return unsubscribe;
    }, [client, messageFilter]);
    
    return { messages, lastMessage };
};
```

### 4. Provider 重构

#### 简化的 Provider
```typescript
interface WebSocketProviderProps {
    children: ReactNode;
    config: WebSocketConfig;
    fallback?: ReactNode;
}

const WebSocketProvider: FC<WebSocketProviderProps> = ({
    children,
    config,
    fallback
}) => {
    const webSocketState = useWebSocket(config);
    
    return (
        <WebSocketErrorBoundary fallback={fallback}>
            <WebSocketContext.Provider value={webSocketState}>
                {children}
            </WebSocketContext.Provider>
        </WebSocketErrorBoundary>
    );
};
```

### 5. 依赖注入和可测试性

#### 工厂模式
```typescript
interface WebSocketFactory {
    createClient(config: WebSocketConfig): IWebSocketClient;
    createConnection(url: string): IWebSocketConnection;
    createReconnectStrategy(config: ReconnectConfig): IReconnectStrategy;
}

class DefaultWebSocketFactory implements WebSocketFactory {
    createClient(config: WebSocketConfig): IWebSocketClient {
        const connection = this.createConnection(config.url);
        const stateManager = new StateManager();
        const eventEmitter = new EventEmitter();
        
        return new WebSocketClient(connection, stateManager, eventEmitter);
    }
    
    // 可以在测试中注入 Mock 实现
    createConnection(url: string): IWebSocketConnection {
        return new BrowserWebSocketConnection(url);
    }
}
```

### 6. 配置管理

#### 常量文件
```typescript
// constants.ts
export const DEFAULT_CONFIG: Required<WebSocketConfig> = {
    reconnect: true,
    maxReconnectAttempts: 5,
    reconnectInterval: 1000,
    heartbeatInterval: 30000,
    protocols: [],
    timeout: 10000
};

export const CLOSE_CODES = {
    NORMAL: 1000,
    GOING_AWAY: 1001,
    PROTOCOL_ERROR: 1002,
    UNSUPPORTED_DATA: 1003
} as const;

export const CONNECTION_STATES = {
    CONNECTING: 'connecting',
    CONNECTED: 'connected',
    DISCONNECTED: 'disconnected',
    RECONNECTING: 'reconnecting',
    ERROR: 'error'
} as const;
```

### 7. 错误处理改进

#### 统一错误处理
```typescript
class WebSocketErrorHandler {
    private logger: ILogger;
    
    constructor(logger: ILogger) {
        this.logger = logger;
    }
    
    handleConnectionError(error: Error, context: string): WebSocketError {
        this.logger.error(`WebSocket connection error in ${context}:`, error);
        return new WebSocketError(
            `Connection failed: ${error.message}`,
            'CONNECTION_ERROR',
            error
        );
    }
    
    handleSendError(error: Error, message: any): WebSocketError {
        this.logger.error('WebSocket send error:', error, { message });
        return new WebSocketError(
            `Send failed: ${error.message}`,
            'SEND_ERROR',
            error
        );
    }
}
```

## 🎯 实施建议

### 阶段 1: 基础重构
1. 提取常量和工具函数
2. 分离核心类职责
3. 改进错误处理

### 阶段 2: 架构重构
1. 实现依赖注入
2. 重构 Hook 设计
3. 简化 Provider

### 阶段 3: 增强功能
1. 添加插件机制
2. 实现消息队列
3. 添加性能监控

## ✅ 预期收益

1. **可维护性**: 清晰的职责分离和模块化设计
2. **可测试性**: 依赖注入和接口抽象
3. **可扩展性**: 插件机制和工厂模式
4. **性能**: 优化的状态管理和消息处理
5. **开发体验**: 更好的类型支持和错误提示
