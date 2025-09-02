# WebSocket 优雅降级使用指南

## 🎯 **问题解决**

解决了 WebSocket 不是必需功能时，Provider 应该能够优雅地处理没有配置的情况，而不是抛出错误导致白屏的问题。

## ✅ **新的设计**

### **1. 可选配置**

现在 `WebSocketProvider` 可以在没有配置的情况下正常工作：

```typescript
// ✅ 有配置 - 正常提供 WebSocket 功能
<WebSocketProvider 
    config={{ url: 'wss://api.example.com/ws' }}
    enabled={true}
>
    <App />
</WebSocketProvider>

// ✅ 简化配置 - 只需要 URL
<WebSocketProvider 
    url="wss://api.example.com/ws"
    enabled={true}
>
    <App />
</WebSocketProvider>

// ✅ 无配置 - 优雅降级，不提供 WebSocket 功能但不会报错
<WebSocketProvider enabled={false}>
    <App />
</WebSocketProvider>

// ✅ 完全无配置 - 也能正常工作
<WebSocketProvider>
    <App />
</WebSocketProvider>
```

### **2. 你的实际使用场景**

```typescript
// 你的 layout 代码 - 现在完全安全
return (
    <Suspense>
        <WebSocketProvider
            enabled={false}  // 可以动态控制是否启用
            url={process.env.NEXT_PUBLIC_WEBSOCKET_URL}  // 可能为 undefined
        >
            <GlobalStoreProvider>
                <ThemeRegistry>
                    <QueryClientContext>
                        {children}
                    </QueryClientContext>
                    <NProgressDone />
                </ThemeRegistry>
            </GlobalStoreProvider>
        </WebSocketProvider>
    </Suspense>
);
```

## 🔧 **三种使用 WebSocket 的方式**

### **1. useWebSocketContext - 严格模式**

```typescript
import { useWebSocketContext } from '@/components/layout/websocket';

function StrictComponent() {
    // ⚠️ 如果没有有效的 WebSocket 配置，会抛出错误
    const { isConnected, send } = useWebSocketContext();
    
    return (
        <div>
            <p>连接状态: {isConnected ? '已连接' : '未连接'}</p>
            <button onClick={() => send({ message: 'Hello' })}>
                发送消息
            </button>
        </div>
    );
}
```

**适用场景**：WebSocket 是必需功能的组件

### **2. useOptionalWebSocketContext - 可选模式**

```typescript
import { useOptionalWebSocketContext } from '@/components/layout/websocket';

function OptionalComponent() {
    const webSocket = useOptionalWebSocketContext();
    
    if (!webSocket) {
        // WebSocket 不可用，显示降级 UI
        return <div>WebSocket 功能不可用</div>;
    }
    
    const { isConnected, send } = webSocket;
    
    return (
        <div>
            <p>连接状态: {isConnected ? '已连接' : '未连接'}</p>
            <button onClick={() => send({ message: 'Hello' })}>
                发送消息
            </button>
        </div>
    );
}
```

**适用场景**：WebSocket 是可选功能的组件

### **3. useSafeWebSocketContext - 安全模式（推荐）**

```typescript
import { useSafeWebSocketContext } from '@/components/layout/websocket';

function SafeComponent() {
    const { 
        isAvailable, 
        isConnected, 
        send, 
        onMessage 
    } = useSafeWebSocketContext();
    
    useEffect(() => {
        if (isAvailable) {
            return onMessage((data) => {
                console.log('收到消息:', data);
            });
        }
    }, [isAvailable, onMessage]);
    
    const handleSend = async () => {
        const result = await send({ message: 'Hello' });
        if (!result.success) {
            console.log('发送失败:', result.error?.message);
        }
    };
    
    return (
        <div>
            <p>WebSocket: {isAvailable ? '可用' : '不可用'}</p>
            {isAvailable && (
                <p>连接状态: {isConnected ? '已连接' : '未连接'}</p>
            )}
            <button onClick={handleSend}>
                发送消息 {!isAvailable && '(模拟)'}
            </button>
        </div>
    );
}
```

**适用场景**：需要优雅降级的组件（推荐）

## 🎨 **实际应用示例**

### **聊天功能 - 优雅降级**

```typescript
import { useSafeWebSocketContext } from '@/components/layout/websocket';

function ChatComponent() {
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    
    const { 
        isAvailable, 
        isConnected, 
        send, 
        onMessage 
    } = useSafeWebSocketContext();
    
    useEffect(() => {
        if (isAvailable) {
            return onMessage((data) => {
                if (data.type === 'chat') {
                    setMessages(prev => [...prev, data]);
                }
            });
        }
    }, [isAvailable, onMessage]);
    
    const sendMessage = async () => {
        if (!inputMessage.trim()) return;
        
        const message = {
            type: 'chat',
            message: inputMessage,
            timestamp: Date.now()
        };
        
        if (isAvailable) {
            // 真实发送
            const result = await send(message);
            if (result.success) {
                setInputMessage('');
            } else {
                alert('发送失败: ' + result.error?.message);
            }
        } else {
            // 模拟发送（本地显示）
            setMessages(prev => [...prev, { ...message, user: '我' }]);
            setInputMessage('');
        }
    };
    
    return (
        <div className="chat-container">
            <div className="status-bar">
                {isAvailable ? (
                    <span className={isConnected ? 'online' : 'offline'}>
                        {isConnected ? '在线' : '离线'}
                    </span>
                ) : (
                    <span className="offline">离线模式</span>
                )}
            </div>
            
            <div className="messages">
                {messages.map((msg, index) => (
                    <div key={index} className="message">
                        <strong>{msg.user}:</strong> {msg.message}
                    </div>
                ))}
            </div>
            
            <div className="input-area">
                <input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder={isAvailable ? "输入消息..." : "离线模式 - 仅本地显示"}
                />
                <button onClick={sendMessage}>
                    发送 {!isAvailable && '(本地)'}
                </button>
            </div>
        </div>
    );
}
```

### **通知系统 - 条件渲染**

```typescript
import { useOptionalWebSocketContext } from '@/components/layout/websocket';

function NotificationBell() {
    const webSocket = useOptionalWebSocketContext();
    const [notifications, setNotifications] = useState([]);
    
    useEffect(() => {
        if (webSocket) {
            return webSocket.onMessage((data) => {
                if (data.type === 'notification') {
                    setNotifications(prev => [data, ...prev].slice(0, 10));
                }
            });
        }
    }, [webSocket]);
    
    // 如果 WebSocket 不可用，不显示通知铃铛
    if (!webSocket) {
        return null;
    }
    
    return (
        <div className="notification-bell">
            🔔
            {notifications.length > 0 && (
                <span className="badge">{notifications.length}</span>
            )}
        </div>
    );
}
```

## 🚀 **最佳实践**

### **1. 环境变量配置**

```typescript
// .env.local
NEXT_PUBLIC_WEBSOCKET_URL=wss://api.example.com/ws

// .env.development
NEXT_PUBLIC_WEBSOCKET_URL=ws://localhost:8080/ws

// .env.production
NEXT_PUBLIC_WEBSOCKET_URL=wss://api.example.com/ws
```

### **2. 动态启用/禁用**

```typescript
function App() {
    const [wsEnabled, setWsEnabled] = useState(
        process.env.NODE_ENV === 'production'
    );
    
    return (
        <WebSocketProvider
            url={process.env.NEXT_PUBLIC_WEBSOCKET_URL}
            enabled={wsEnabled}
        >
            <div>
                <label>
                    <input
                        type="checkbox"
                        checked={wsEnabled}
                        onChange={(e) => setWsEnabled(e.target.checked)}
                    />
                    启用 WebSocket
                </label>
                <MyApp />
            </div>
        </WebSocketProvider>
    );
}
```

### **3. 错误处理**

```typescript
<WebSocketProvider
    url={process.env.NEXT_PUBLIC_WEBSOCKET_URL}
    enabled={true}
    onError={(error) => {
        console.error('WebSocket 错误:', error);
        // 可以发送错误报告
        // analytics.track('websocket_error', { error: error.message });
    }}
>
    <App />
</WebSocketProvider>
```

## 📊 **对比表**

| Hook | 无配置时行为 | 适用场景 | 错误处理 |
|------|-------------|----------|----------|
| `useWebSocketContext` | 抛出错误 | WebSocket 必需 | 需要错误边界 |
| `useOptionalWebSocketContext` | 返回 null | WebSocket 可选 | 手动检查 null |
| `useSafeWebSocketContext` | 返回安全默认值 | 优雅降级 | 内置安全处理 |

## 🎉 **总结**

现在你的 WebSocket Provider 可以：

1. ✅ **安全处理无配置情况** - 不会导致白屏
2. ✅ **提供多种使用模式** - 严格、可选、安全
3. ✅ **支持优雅降级** - 功能不可用时仍能正常工作
4. ✅ **保持向后兼容** - 现有代码无需修改
5. ✅ **灵活配置** - 支持动态启用/禁用

这样的设计确保了 WebSocket 功能的可选性，同时保证了应用的稳定性！
