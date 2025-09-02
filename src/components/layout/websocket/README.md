# WebSocket 库使用说明

## 📖 概述

这是一个专为 React + TypeScript 项目设计的企业级 WebSocket 封装库，提供了完整的 Hook 生态系统、Context Provider 支持和错误处理机制。

## 🚀 快速开始

### 基础使用

```typescript
import { useWebSocket } from '@/components/layout/websocket';

function MyComponent() {
    const { isConnected, send, onMessage } = useWebSocket({
        config: { 
            url: 'wss://api.example.com/ws',
            reconnect: true,
            maxReconnectAttempts: 5
        }
    });

    useEffect(() => {
        const unsubscribe = onMessage((data) => {
            console.log('收到消息:', data);
        });
        return unsubscribe;
    }, [onMessage]);

    const handleSendMessage = () => {
        send({ type: 'chat', message: 'Hello World!' });
    };

    return (
        <div>
            <p>连接状态: {isConnected ? '已连接' : '未连接'}</p>
            <button onClick={handleSendMessage} disabled={!isConnected}>
                发送消息
            </button>
        </div>
    );
}
```

### Provider 全局使用

```typescript
// App.tsx
import { WebSocketProvider } from '@/components/layout/websocket';

function App() {
    return (
        <WebSocketProvider 
            config={{ 
                url: process.env.NEXT_PUBLIC_WEBSOCKET_URL,
                reconnect: true,
                heartbeatInterval: 30000
            }}
            enabled={true}
            autoConnect={true}
        >
            <MyApp />
        </WebSocketProvider>
    );
}

// 在任何子组件中使用
import { useWebSocketContext } from '@/components/layout/websocket';

function ChatComponent() {
    const { isConnected, send, onMessage } = useWebSocketContext();

    useEffect(() => {
        return onMessage((data) => {
            console.log('全局消息:', data);
        });
    }, [onMessage]);

    return (
        <div>
            <p>全局连接状态: {isConnected ? '在线' : '离线'}</p>
        </div>
    );
}
```

## 🎯 核心 Hook

### 1. useWebSocket - 基础连接管理

```typescript
const webSocket = useWebSocket({
    config: {
        url: 'wss://api.example.com/ws',
        reconnect: true,
        maxReconnectAttempts: 5,
        reconnectInterval: 1000,
        heartbeatInterval: 30000,
        onOpen: () => console.log('连接已建立'),
        onClose: () => console.log('连接已关闭'),
        onError: (error) => console.error('连接错误:', error)
    },
    enabled: true,
    autoConnect: true
});

// 返回值
const {
    // 状态
    state,           // 完整的连接状态
    isConnected,     // 是否已连接
    isReconnecting,  // 是否正在重连
    connectionState, // 连接状态字符串
    error,           // 错误信息
    
    // 方法
    connect,         // 手动连接
    disconnect,      // 断开连接
    reconnect,       // 重新连接
    send,            // 发送消息
    sendRaw,         // 发送原始数据
    
    // 事件监听
    onMessage,       // 消息监听
    onStateChange,   // 状态变化监听
    
    // 工具
    getMetrics       // 获取性能指标
} = webSocket;
```

### 2. useWebSocketMessage - 消息处理

```typescript
const messageHook = useWebSocketMessage({
    client: webSocketClient,
    filter: (data) => data.type === 'chat', // 消息过滤
    maxMessages: 100,                       // 最大消息数
    enableHistory: true                     // 启用历史记录
});

const {
    messages,        // 消息列表
    lastMessage,     // 最新消息
    messageHistory,  // 消息历史
    clearMessages,   // 清空消息
    addMessage,      // 添加消息
    removeMessage,   // 删除消息
    messageStats     // 消息统计
} = messageHook;
```

### 3. useWebSocketState - 状态管理

```typescript
// 连接状态监听
const connectionState = useWebSocketConnectionState(client);
console.log(connectionState.state); // { isConnected, isReconnecting, ... }

// 消息状态监听
const messageState = useWebSocketMessageState(client);
console.log(messageState.state); // { messagesSent, messagesReceived, ... }

// 错误状态监听
const errorState = useWebSocketErrorState(client);
console.log(errorState); // { lastError, hasError, clearError }
```

### 4. 组合使用多个 Hook

```typescript
// 推荐：按需组合不同的 Hook
const webSocket = useWebSocket({
    config: { url: 'wss://api.example.com/ws' },
    enabled: true,
    autoConnect: true
});

const { messages, lastMessage, clearMessages } = useWebSocketMessage({
    client: webSocket.getClient(),
    filter: (data) => data.type === 'notification',
    maxMessages: 50,
    enableHistory: true
});

const connectionState = useWebSocketConnectionState(webSocket.getClient());
const messageState = useWebSocketMessageState(webSocket.getClient());

// 现在你有了所有功能，但更加灵活
const {
    isConnected,
    send,
    disconnect,
    onMessage
} = webSocket;
```

## 🔧 配置选项

### WebSocketConfig

```typescript
interface WebSocketConfig {
    url: string;                    // WebSocket 服务器地址
    protocols?: string[];           // 子协议
    reconnect?: boolean;            // 是否自动重连
    maxReconnectAttempts?: number;  // 最大重连次数
    reconnectInterval?: number;     // 重连间隔(ms)
    heartbeatInterval?: number;     // 心跳间隔(ms)
    connectionTimeout?: number;     // 连接超时(ms)
    enableLogging?: boolean;        // 启用日志
    logLevel?: LogLevel;           // 日志级别
    
    // 事件回调
    onOpen?: (event: Event) => void;
    onClose?: (event: CloseEvent) => void;
    onMessage?: (data: any) => void;
    onError?: (error: Error) => void;
    onStateChange?: (state: WebSocketState) => void;
}
```

### 重连策略

```typescript
// 指数退避策略（默认）
const config = {
    url: 'wss://api.example.com/ws',
    reconnect: true,
    reconnectStrategy: 'exponential', // 1s, 2s, 4s, 8s, 16s...
    maxReconnectAttempts: 5
};

// 线性退避策略
const config = {
    url: 'wss://api.example.com/ws',
    reconnect: true,
    reconnectStrategy: 'linear',      // 1s, 2s, 3s, 4s, 5s...
    maxReconnectAttempts: 5
};

// 固定间隔策略
const config = {
    url: 'wss://api.example.com/ws',
    reconnect: true,
    reconnectStrategy: 'fixed',       // 固定 3s 间隔
    reconnectInterval: 3000,
    maxReconnectAttempts: 5
};
```

## 🛡️ 错误处理

### 错误边界

```typescript
import { WebSocketErrorBoundary } from '@/components/layout/websocket';

function App() {
    return (
        <WebSocketErrorBoundary
            fallback={(error) => (
                <div>WebSocket 连接出现问题: {error.message}</div>
            )}
            onError={(error, errorInfo) => {
                console.error('WebSocket 错误:', error, errorInfo);
            }}
        >
            <WebSocketProvider config={{ url: 'wss://api.example.com/ws' }}>
                <MyApp />
            </WebSocketProvider>
        </WebSocketErrorBoundary>
    );
}
```

### 手动错误处理

```typescript
const { error, isConnected } = useWebSocket({
    config: {
        url: 'wss://api.example.com/ws',
        onError: (error) => {
            console.error('连接错误:', error);
            // 自定义错误处理逻辑
        }
    }
});

// 在组件中处理错误
useEffect(() => {
    if (error) {
        console.error('WebSocket 错误:', error);
        // 显示错误提示
    }
}, [error]);
```

## 📊 性能监控

```typescript
const { getMetrics } = useWebSocket({
    config: { url: 'wss://api.example.com/ws' }
});

// 获取性能指标
const metrics = getMetrics();
console.log(metrics);
// {
//   messagesSent: 10,
//   messagesReceived: 15,
//   reconnectAttempts: 2,
//   connectionTime: 1500,
//   lastPingTime: 50
// }

// 实时性能监控
const performanceMetrics = useWebSocketPerformanceState(client);
console.log(performanceMetrics); // 实时更新的性能数据
```

## 🎨 高级用法

### 类型安全的消息处理

```typescript
interface ChatMessage {
    type: 'chat';
    user: string;
    message: string;
    timestamp: number;
}

interface NotificationMessage {
    type: 'notification';
    title: string;
    content: string;
}

type AppMessage = ChatMessage | NotificationMessage;

const { messages } = useTypedWebSocketMessage<AppMessage>(
    client,
    (data): data is AppMessage => {
        return data && typeof data.type === 'string' && 
               ['chat', 'notification'].includes(data.type);
    }
);

// messages 现在是类型安全的 AppMessage[]
```

### 消息队列和批处理

```typescript
const messageQueue = useWebSocketMessageQueue({
    client,
    batchSize: 10,           // 批处理大小
    flushInterval: 1000,     // 刷新间隔
    maxQueueSize: 100        // 最大队列大小
});

// 添加消息到队列
messageQueue.enqueue({ type: 'chat', message: 'Hello' });
messageQueue.enqueue({ type: 'chat', message: 'World' });

// 手动刷新队列
messageQueue.flush();
```

### 状态历史和回滚

```typescript
const stateHistory = useWebSocketStateHistory(client, 20); // 保留20个历史状态

const {
    history,           // 状态历史数组
    historySize,       // 历史大小
    clearHistory,      // 清空历史
    getStateAt,        // 获取指定位置的状态
    getPreviousState   // 获取上一个状态
} = stateHistory;

// 获取5秒前的状态
const previousState = getPreviousState();
console.log('上一个状态:', previousState);
```

## 🔌 便捷函数

### 快速连接

```typescript
import { quickConnect } from '@/components/layout/websocket';

// 快速创建连接
const client = quickConnect('wss://api.example.com/ws', (data) => {
    console.log('收到消息:', data);
});

// 客户端会自动连接并启用重连
```

### 环境特定客户端

```typescript
import { 
    createDevWebSocketClient,
    createProdWebSocketClient,
    createTestWebSocketClient 
} from '@/components/layout/websocket';

// 开发环境客户端（启用详细日志）
const devClient = createDevWebSocketClient('wss://dev-api.example.com/ws');

// 生产环境客户端（优化性能）
const prodClient = createProdWebSocketClient('wss://api.example.com/ws');

// 测试环境客户端（禁用重连）
const testClient = createTestWebSocketClient('wss://test-api.example.com/ws');
```

## 📝 最佳实践

### 1. 连接管理

```typescript
// ✅ 推荐：使用 Provider 进行全局管理
<WebSocketProvider config={{ url: 'wss://api.example.com/ws' }}>
    <App />
</WebSocketProvider>

// ✅ 推荐：在组件卸载时清理监听器
useEffect(() => {
    const unsubscribe = onMessage(handleMessage);
    return unsubscribe; // 自动清理
}, [onMessage]);

// ❌ 避免：在每次渲染时创建新的连接
```

### 2. 错误处理

```typescript
// ✅ 推荐：使用错误边界
<WebSocketErrorBoundary>
    <WebSocketProvider>
        <App />
    </WebSocketProvider>
</WebSocketErrorBoundary>

// ✅ 推荐：监听错误状态
const { error } = useWebSocket(config);
useEffect(() => {
    if (error) {
        // 处理错误
    }
}, [error]);
```

### 3. 性能优化

```typescript
// ✅ 推荐：使用消息过滤
const { messages } = useWebSocketMessage({
    client,
    filter: (data) => data.type === 'important', // 只处理重要消息
    maxMessages: 50 // 限制消息数量
});

// ✅ 推荐：使用状态选择器
const connectionInfo = useWebSocketState({
    client,
    selector: (state) => ({
        isConnected: state.isConnected,
        reconnectAttempts: state.reconnectAttempts
    })
});
```

## 🐛 故障排除

### 常见问题

1. **连接失败**
   ```typescript
   // 检查 URL 格式
   const isValid = isValidWebSocketUrl('wss://api.example.com/ws');
   
   // 检查网络连接
   const { error } = useWebSocket(config);
   console.log('连接错误:', error);
   ```

2. **重连问题**
   ```typescript
   // 调整重连策略
   const config = {
       url: 'wss://api.example.com/ws',
       reconnect: true,
       maxReconnectAttempts: 10,
       reconnectInterval: 2000
   };
   ```

3. **消息丢失**
   ```typescript
   // 启用消息队列
   const messageQueue = useWebSocketMessageQueue({
       client,
       maxQueueSize: 200,
       persistQueue: true // 持久化队列
   });
   ```

### 调试技巧

```typescript
// 启用详细日志
const config = {
    url: 'wss://api.example.com/ws',
    enableLogging: true,
    logLevel: 'DEBUG'
};

// 监控性能指标
const metrics = useWebSocketPerformanceState(client);
console.log('性能指标:', metrics);

// 查看连接状态历史
const stateHistory = useWebSocketStateHistory(client);
console.log('状态历史:', stateHistory.history);
```

## 📚 API 参考

完整的 API 文档请参考各个模块的 TypeScript 类型定义，所有接口都有详细的 JSDoc 注释。

## 🔄 版本信息

当前版本：2.0.0

## 🌟 实际应用示例

### 聊天应用

```typescript
import { useWebSocket, useWebSocketMessage } from '@/components/layout/websocket';

interface ChatMessage {
    id: string;
    user: string;
    message: string;
    timestamp: number;
}

function ChatApp() {
    const [inputMessage, setInputMessage] = useState('');
    const [user] = useState('User_' + Math.random().toString(36).substr(2, 9));

    // 基础连接
    const webSocket = useWebSocket({
        config: {
            url: 'wss://chat.example.com/ws',
            reconnect: true,
            heartbeatInterval: 30000
        }
    });

    // 消息处理
    const { messages } = useWebSocketMessage<ChatMessage>({
        client: webSocket.getClient(),
        filter: (data): data is ChatMessage =>
            data && typeof data.id === 'string' && typeof data.message === 'string',
        maxMessages: 100,
        enableHistory: true
    });

    const { isConnected, send } = webSocket;

    const sendMessage = async () => {
        if (!inputMessage.trim() || !isConnected) return;

        const message: ChatMessage = {
            id: Date.now().toString(),
            user,
            message: inputMessage.trim(),
            timestamp: Date.now()
        };

        const result = await send(message);
        if (result.success) {
            setInputMessage('');
        } else {
            console.error('发送失败:', result.error);
        }
    };

    return (
        <div className="chat-app">
            <div className="status-bar">
                状态: {isConnected ? '在线' : '离线'}
                {connectionState.isReconnecting && ' (重连中...)'}
            </div>

            <div className="messages">
                {messages.map((msg) => (
                    <div key={msg.id} className="message">
                        <strong>{msg.user}:</strong> {msg.message}
                        <small>{new Date(msg.timestamp).toLocaleTimeString()}</small>
                    </div>
                ))}
            </div>

            <div className="input-area">
                <input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="输入消息..."
                    disabled={!isConnected}
                />
                <button onClick={sendMessage} disabled={!isConnected}>
                    发送
                </button>
            </div>
        </div>
    );
}
```

### 实时数据监控

```typescript
import { useWebSocket, useWebSocketMessage } from '@/components/layout/websocket';

interface MetricData {
    type: 'metric';
    name: string;
    value: number;
    timestamp: number;
    unit: string;
}

function RealTimeMonitor() {
    const { isConnected, connectionState } = useWebSocket({
        config: {
            url: 'wss://metrics.example.com/ws',
            reconnect: true,
            maxReconnectAttempts: 10,
            heartbeatInterval: 15000
        }
    });

    const { messages: metrics, messageStats } = useWebSocketMessage<MetricData>({
        client: null, // 从 context 获取
        filter: (data): data is MetricData => data?.type === 'metric',
        maxMessages: 50
    });

    const latestMetrics = useMemo(() => {
        const latest: Record<string, MetricData> = {};
        metrics.forEach(metric => {
            if (!latest[metric.name] || metric.timestamp > latest[metric.name].timestamp) {
                latest[metric.name] = metric;
            }
        });
        return Object.values(latest);
    }, [metrics]);

    return (
        <div className="monitor-dashboard">
            <div className="connection-info">
                <span className={`status ${isConnected ? 'online' : 'offline'}`}>
                    {isConnected ? '在线' : '离线'}
                </span>
                <span>重连次数: {connectionState.reconnectAttempts}</span>
                <span>消息数: {messageStats.totalReceived}</span>
            </div>

            <div className="metrics-grid">
                {latestMetrics.map((metric) => (
                    <div key={metric.name} className="metric-card">
                        <h3>{metric.name}</h3>
                        <div className="value">
                            {metric.value} {metric.unit}
                        </div>
                        <div className="timestamp">
                            {new Date(metric.timestamp).toLocaleString()}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
```

### 通知系统

```typescript
import { useWebSocketContext } from '@/components/layout/websocket';

interface Notification {
    id: string;
    type: 'info' | 'warning' | 'error' | 'success';
    title: string;
    message: string;
    timestamp: number;
    read: boolean;
}

function NotificationSystem() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const { addMessageListener } = useWebSocketContext();

    useEffect(() => {
        const removeListener = addMessageListener((data) => {
            if (data.type === 'notification') {
                const notification: Notification = {
                    id: data.id || Date.now().toString(),
                    type: data.level || 'info',
                    title: data.title,
                    message: data.message,
                    timestamp: data.timestamp || Date.now(),
                    read: false
                };

                setNotifications(prev => [notification, ...prev].slice(0, 20));

                // 显示浏览器通知
                if (Notification.permission === 'granted') {
                    new Notification(notification.title, {
                        body: notification.message,
                        icon: '/notification-icon.png'
                    });
                }
            }
        });

        return removeListener;
    }, [addMessageListener]);

    const markAsRead = (id: string) => {
        setNotifications(prev =>
            prev.map(n => n.id === id ? { ...n, read: true } : n)
        );
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <div className="notification-system">
            <div className="notification-header">
                <h3>通知 {unreadCount > 0 && <span className="badge">{unreadCount}</span>}</h3>
                <button onClick={clearAll}>清空</button>
            </div>

            <div className="notification-list">
                {notifications.map((notification) => (
                    <div
                        key={notification.id}
                        className={`notification ${notification.type} ${notification.read ? 'read' : 'unread'}`}
                        onClick={() => markAsRead(notification.id)}
                    >
                        <div className="notification-title">{notification.title}</div>
                        <div className="notification-message">{notification.message}</div>
                        <div className="notification-time">
                            {new Date(notification.timestamp).toLocaleString()}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
```

## 🔧 自定义 Hook 开发

### 创建专用 Hook

```typescript
// hooks/useGameWebSocket.ts
import { useWebSocket, useWebSocketMessage } from '@/components/layout/websocket';

interface GameMessage {
    type: 'game_state' | 'player_action' | 'game_event';
    data: any;
    playerId?: string;
}

export function useGameWebSocket(gameId: string, playerId: string) {
    const webSocket = useWebSocket({
        config: {
            url: `wss://game.example.com/ws/${gameId}`,
            reconnect: true,
            onOpen: () => {
                // 加入游戏
                send({ type: 'join_game', playerId });
            }
        }
    });

    const { messages: gameMessages } = useWebSocketMessage<GameMessage>({
        client: null,
        filter: (data): data is GameMessage =>
            data && ['game_state', 'player_action', 'game_event'].includes(data.type)
    });

    const sendPlayerAction = useCallback((action: any) => {
        return webSocket.send({
            type: 'player_action',
            data: action,
            playerId
        });
    }, [webSocket.send, playerId]);

    const gameState = useMemo(() => {
        const stateMessage = gameMessages
            .filter(msg => msg.type === 'game_state')
            .pop();
        return stateMessage?.data || null;
    }, [gameMessages]);

    return {
        ...webSocket,
        gameMessages,
        gameState,
        sendPlayerAction
    };
}
```

### 创建中间件

```typescript
// middleware/authMiddleware.ts
export function createAuthMiddleware(getToken: () => string) {
    return {
        beforeConnect: (config: WebSocketConfig) => {
            const token = getToken();
            return {
                ...config,
                url: `${config.url}?token=${token}`
            };
        },

        beforeSend: (message: any) => {
            return {
                ...message,
                timestamp: Date.now(),
                token: getToken()
            };
        },

        afterReceive: (data: any) => {
            if (data.type === 'auth_error') {
                // 处理认证错误
                window.location.href = '/login';
            }
            return data;
        }
    };
}

// 使用中间件
const authMiddleware = createAuthMiddleware(() => localStorage.getItem('token'));

const webSocket = useWebSocket({
    config: {
        url: 'wss://api.example.com/ws',
        middleware: [authMiddleware]
    }
});
```

## 📊 性能优化建议

### 1. 消息处理优化

```typescript
// ✅ 使用 useMemo 缓存处理结果
const processedMessages = useMemo(() => {
    return messages
        .filter(msg => msg.type === 'important')
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, 10);
}, [messages]);

// ✅ 使用防抖处理频繁消息
const debouncedHandler = useMemo(
    () => debounce((data) => {
        // 处理消息
    }, 100),
    []
);

useEffect(() => {
    const unsubscribe = onMessage(debouncedHandler);
    return unsubscribe;
}, [onMessage, debouncedHandler]);
```

### 2. 连接池管理

```typescript
// 对于多个 WebSocket 连接的场景
const connectionPool = useWebSocketPool(
    { reconnect: true },
    [
        'wss://api1.example.com/ws',
        'wss://api2.example.com/ws',
        'wss://api3.example.com/ws'
    ],
    {
        maxActiveConnections: 2,
        loadBalancing: 'round-robin'
    }
);

// 使用负载均衡发送消息
const sendBalanced = connectionPool.sendBalanced;
```

### 3. 内存管理

```typescript
// ✅ 限制消息历史大小
const { messages } = useWebSocketMessage({
    client,
    maxMessages: 100, // 限制最大消息数
    enableHistory: false // 如果不需要历史记录，禁用它
});

// ✅ 定期清理
useEffect(() => {
    const interval = setInterval(() => {
        clearMessages(); // 定期清理消息
    }, 5 * 60 * 1000); // 每5分钟清理一次

    return () => clearInterval(interval);
}, [clearMessages]);
```

## 🧪 测试指南

### 单元测试

```typescript
// __tests__/useWebSocket.test.ts
import { renderHook, act } from '@testing-library/react';
import { useWebSocket } from '@/components/layout/websocket';

describe('useWebSocket', () => {
    it('should connect successfully', async () => {
        const { result } = renderHook(() =>
            useWebSocket({
                config: { url: 'ws://localhost:8080' }
            })
        );

        await act(async () => {
            await result.current.connect();
        });

        expect(result.current.isConnected).toBe(true);
    });

    it('should handle reconnection', async () => {
        const { result } = renderHook(() =>
            useWebSocket({
                config: {
                    url: 'ws://localhost:8080',
                    reconnect: true,
                    maxReconnectAttempts: 3
                }
            })
        );

        // 模拟连接断开
        act(() => {
            result.current.disconnect();
        });

        // 验证重连逻辑
        expect(result.current.isReconnecting).toBe(true);
    });
});
```

### 集成测试

```typescript
// __tests__/WebSocketProvider.test.tsx
import { render, screen } from '@testing-library/react';
import { WebSocketProvider, useWebSocketContext } from '@/components/layout/websocket';

function TestComponent() {
    const { isConnected } = useWebSocketContext();
    return <div>{isConnected ? 'Connected' : 'Disconnected'}</div>;
}

describe('WebSocketProvider', () => {
    it('should provide context to children', () => {
        render(
            <WebSocketProvider config={{ url: 'ws://localhost:8080' }}>
                <TestComponent />
            </WebSocketProvider>
        );

        expect(screen.getByText('Disconnected')).toBeInTheDocument();
    });
});
```

## 📄 许可证

MIT License
