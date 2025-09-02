# WebSocket 库快速开始

## 🚀 5分钟上手

### 1. 基础使用

```typescript
import { useWebSocket } from '@/components/layout/websocket';

function MyComponent() {
    const { isConnected, send, onMessage } = useWebSocket({
        config: { url: 'wss://api.example.com/ws' }
    });

    useEffect(() => {
        return onMessage((data) => console.log('收到:', data));
    }, [onMessage]);

    return (
        <div>
            <p>状态: {isConnected ? '已连接' : '未连接'}</p>
            <button onClick={() => send({ message: 'Hello' })}>
                发送消息
            </button>
        </div>
    );
}
```

### 2. 全局使用 (推荐)

```typescript
// App.tsx
import { WebSocketProvider } from '@/components/layout/websocket';

function App() {
    return (
        <WebSocketProvider config={{ url: 'wss://api.example.com/ws' }}>
            <MyApp />
        </WebSocketProvider>
    );
}

// 任何子组件
import { useWebSocketContext } from '@/components/layout/websocket';

function ChatComponent() {
    const { isConnected, send, onMessage } = useWebSocketContext();

    useEffect(() => {
        return onMessage((data) => {
            console.log('收到消息:', data);
        });
    }, [onMessage]);

    return (
        <button
            onClick={() => send({ type: 'chat', message: 'Hi!' })}
            disabled={!isConnected}
        >
            发送消息
        </button>
    );
}
```

## 📋 常用配置

### 基础配置

```typescript
const config = {
    url: 'wss://api.example.com/ws',
    reconnect: true,                    // 自动重连
    maxReconnectAttempts: 5,           // 最大重连次数
    reconnectInterval: 1000,           // 重连间隔(ms)
    heartbeatInterval: 30000,          // 心跳间隔(ms)
};
```

### 事件处理

```typescript
const config = {
    url: 'wss://api.example.com/ws',
    onOpen: () => console.log('连接成功'),
    onClose: () => console.log('连接关闭'),
    onError: (error) => console.error('连接错误:', error),
    onMessage: (data) => console.log('收到消息:', data),
};
```

## 🎯 核心 Hook

### useWebSocket - 基础连接

```typescript
const {
    isConnected,     // 是否连接
    send,           // 发送消息
    onMessage,      // 监听消息
    connect,        // 手动连接
    disconnect,     // 断开连接
    reconnect,      // 重新连接
    error          // 错误信息
} = useWebSocket({ config });
```

### useWebSocketMessage - 消息处理

```typescript
const {
    messages,        // 消息列表
    lastMessage,     // 最新消息
    clearMessages,   // 清空消息
    messageStats     // 消息统计
} = useWebSocketMessage({
    client,
    maxMessages: 100,
    enableHistory: true
});
```

### 组合使用 - 完整功能

```typescript
// 基础连接
const webSocket = useWebSocket({
    config: { url: 'wss://api.example.com/ws' }
});

// 消息处理
const { messages } = useWebSocketMessage({
    client: webSocket.getClient(),
    filter: (data) => data.type === 'chat',
    maxMessages: 50
});

// 连接状态
const connectionState = useWebSocketConnectionState(webSocket.getClient());

// 现在你有了所有功能
const { isConnected, send } = webSocket;
```

## 🛡️ 错误处理

### 错误边界

```typescript
import { WebSocketErrorBoundary } from '@/components/layout/websocket';

<WebSocketErrorBoundary
    fallback={<div>连接出现问题</div>}
    onError={(error) => console.error(error)}
>
    <WebSocketProvider config={{ url: 'wss://api.example.com/ws' }}>
        <App />
    </WebSocketProvider>
</WebSocketErrorBoundary>
```

### 手动错误处理

```typescript
const { error, isConnected } = useWebSocket({ config });

useEffect(() => {
    if (error) {
        console.error('WebSocket 错误:', error);
        // 显示错误提示
    }
}, [error]);
```

## 📊 实用示例

### 聊天应用

```typescript
function ChatApp() {
    const [message, setMessage] = useState('');
    const { isConnected, send } = useWebSocketContext();
    const { messages } = useWebSocketMessage({
        client: null, // 从 context 获取
        filter: (data) => data.type === 'chat'
    });

    const sendMessage = () => {
        if (message.trim()) {
            send({ type: 'chat', message, user: 'me' });
            setMessage('');
        }
    };

    return (
        <div>
            <div className="messages">
                {messages.map((msg, i) => (
                    <div key={i}>{msg.user}: {msg.message}</div>
                ))}
            </div>
            <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button onClick={sendMessage} disabled={!isConnected}>
                发送
            </button>
        </div>
    );
}
```

### 实时数据

```typescript
function DataMonitor() {
    const { messages } = useWebSocketMessage({
        client: null,
        filter: (data) => data.type === 'metric',
        maxMessages: 20
    });

    const latestData = messages[messages.length - 1];

    return (
        <div>
            <h3>实时数据</h3>
            {latestData && (
                <div>
                    <p>值: {latestData.value}</p>
                    <p>时间: {new Date(latestData.timestamp).toLocaleString()}</p>
                </div>
            )}
        </div>
    );
}
```

### 通知系统

```typescript
function NotificationBell() {
    const [notifications, setNotifications] = useState([]);
    const { addMessageListener } = useWebSocketContext();

    useEffect(() => {
        return addMessageListener((data) => {
            if (data.type === 'notification') {
                setNotifications(prev => [data, ...prev].slice(0, 10));
            }
        });
    }, [addMessageListener]);

    return (
        <div className="notification-bell">
            🔔 {notifications.length > 0 && (
                <span className="badge">{notifications.length}</span>
            )}
        </div>
    );
}
```

## 🔧 便捷函数

### 快速连接

```typescript
import { quickConnect } from '@/components/layout/websocket';

// 一行代码创建连接
const client = quickConnect('wss://api.example.com/ws', (data) => {
    console.log('收到消息:', data);
});
```

### 环境配置

```typescript
import { 
    createDevWebSocketClient,
    createProdWebSocketClient 
} from '@/components/layout/websocket';

// 开发环境（详细日志）
const devClient = createDevWebSocketClient('wss://dev-api.example.com/ws');

// 生产环境（性能优化）
const prodClient = createProdWebSocketClient('wss://api.example.com/ws');
```

## 💡 最佳实践

### ✅ 推荐做法

```typescript
// 1. 使用 Provider 进行全局管理
<WebSocketProvider config={{ url: 'wss://api.example.com/ws' }}>
    <App />
</WebSocketProvider>

// 2. 正确清理监听器
useEffect(() => {
    const unsubscribe = onMessage(handleMessage);
    return unsubscribe; // 自动清理
}, [onMessage]);

// 3. 使用错误边界
<WebSocketErrorBoundary>
    <WebSocketProvider>
        <App />
    </WebSocketProvider>
</WebSocketErrorBoundary>

// 4. 限制消息数量
const { messages } = useWebSocketMessage({
    client,
    maxMessages: 100, // 防止内存泄漏
    enableHistory: false // 如果不需要历史记录
});
```

### ❌ 避免做法

```typescript
// ❌ 不要在每次渲染时创建新连接
function BadComponent() {
    const ws = useWebSocket({ config: { url: 'wss://...' } }); // 每次都创建新连接
}

// ❌ 不要忘记清理监听器
useEffect(() => {
    onMessage(handleMessage); // 没有返回清理函数
}, []);

// ❌ 不要无限制地存储消息
const { messages } = useWebSocketMessage({
    client,
    // 没有设置 maxMessages，可能导致内存泄漏
});
```

## 🐛 常见问题

### Q: 连接失败怎么办？
```typescript
// 检查 URL 格式
import { isValidWebSocketUrl } from '@/components/layout/websocket';
console.log(isValidWebSocketUrl('wss://api.example.com/ws')); // true

// 监听错误
const { error } = useWebSocket(config);
console.log('错误信息:', error);
```

### Q: 如何处理重连？
```typescript
const config = {
    url: 'wss://api.example.com/ws',
    reconnect: true,
    maxReconnectAttempts: 10,    // 增加重连次数
    reconnectInterval: 2000,     // 调整重连间隔
};
```

### Q: 消息太多怎么办？
```typescript
const { messages } = useWebSocketMessage({
    client,
    maxMessages: 50,             // 限制消息数量
    filter: (data) => data.important, // 过滤重要消息
});
```

## 📚 更多资源

- 📖 [完整文档](./README.md)
- 🔧 [API 参考](./types/)
- 🧪 [测试示例](./tests/)
- 🌟 [高级用法](./examples/)

---

**快速开始完成！** 🎉 现在你可以在项目中使用 WebSocket 库了。
