# WebSocket Hook 重构总结

## 🎯 **重构目标**

解决 `useWebSocket` 和 `useWebSocketFull` 之间的设计冗余和复杂性问题。

## ❌ **原有问题**

### **1. 功能重叠**
- `useWebSocket`: 基础连接管理
- `useWebSocketFull`: 试图包含所有功能，但实现不完整

### **2. 设计缺陷**
```typescript
// useWebSocketFull 中的问题代码
const client = useMemo((): IWebSocketClient | null => {
    // 这里需要从 webSocket 中获取客户端引用
    // 由于当前的 useWebSocket 没有暴露客户端，我们需要修改它
    // 暂时返回 null，在实际实现中需要调整
    return null; // ❌ 未完成的实现
}, []);
```

### **3. API 复杂性**
- 用户需要在两个相似的 Hook 之间选择
- 维护两套相似的逻辑
- 学习成本高

## ✅ **重构方案**

### **删除 `useWebSocketFull`**

**理由**：
1. **单一职责原则**：每个 Hook 专注做好一件事
2. **组合优于继承**：用户可以根据需要组合不同的 Hook
3. **更好的性能**：避免不必要的功能加载
4. **更清晰的 API**：减少用户的选择困难

### **增强 `useWebSocket`**

添加 `getClient()` 方法，使其能够与其他 Hook 组合使用：

```typescript
const webSocket = useWebSocket({
    config: { url: 'wss://api.example.com/ws' }
});

// 现在可以获取客户端实例
const client = webSocket.getClient();
```

## 🔄 **迁移指南**

### **旧的使用方式**
```typescript
// ❌ 旧方式：使用 useWebSocketFull
const {
    isConnected,
    send,
    messages,
    connectionState
} = useWebSocketFull({
    config: { url: 'wss://api.example.com/ws' },
    messageFilter: (data) => data.type === 'chat',
    maxMessages: 50
});
```

### **新的使用方式**
```typescript
// ✅ 新方式：组合使用
const webSocket = useWebSocket({
    config: { url: 'wss://api.example.com/ws' }
});

const { messages } = useWebSocketMessage({
    client: webSocket.getClient(),
    filter: (data) => data.type === 'chat',
    maxMessages: 50
});

const connectionState = useWebSocketConnectionState(webSocket.getClient());

// 解构需要的功能
const { isConnected, send } = webSocket;
```

## 🎨 **新架构优势**

### **1. 更好的灵活性**
```typescript
// 只需要基础连接
const { isConnected, send } = useWebSocket({ config });

// 需要消息处理
const webSocket = useWebSocket({ config });
const { messages } = useWebSocketMessage({ 
    client: webSocket.getClient() 
});

// 需要状态监控
const webSocket = useWebSocket({ config });
const connectionState = useWebSocketConnectionState(webSocket.getClient());
const messageState = useWebSocketMessageState(webSocket.getClient());
```

### **2. 更好的性能**
- 按需加载功能
- 避免不必要的状态更新
- 更精确的依赖管理

### **3. 更好的可测试性**
- 每个 Hook 职责单一，更容易测试
- 可以独立测试各个功能模块
- 更好的 Mock 支持

### **4. 更好的类型安全**
```typescript
// 类型安全的消息处理
interface ChatMessage {
    type: 'chat';
    message: string;
}

const { messages } = useWebSocketMessage<ChatMessage>({
    client: webSocket.getClient(),
    filter: (data): data is ChatMessage => data.type === 'chat'
});
// messages 现在是 ChatMessage[] 类型
```

## 📊 **Hook 对比表**

| 特性 | 旧设计 | 新设计 |
|------|--------|--------|
| **Hook 数量** | 2个重叠的 Hook | 1个核心 Hook + 组合 |
| **复杂度** | 高（功能耦合） | 低（职责分离） |
| **灵活性** | 低（固定组合） | 高（按需组合） |
| **性能** | 差（全量加载） | 好（按需加载） |
| **可测试性** | 差（耦合度高） | 好（独立测试） |
| **学习成本** | 高（选择困难） | 低（清晰职责） |

## 🚀 **实际应用示例**

### **聊天应用**
```typescript
function ChatApp() {
    // 基础连接
    const webSocket = useWebSocket({
        config: { url: 'wss://chat.example.com/ws' }
    });
    
    // 消息处理
    const { messages, clearMessages } = useWebSocketMessage<ChatMessage>({
        client: webSocket.getClient(),
        filter: (data): data is ChatMessage => data.type === 'chat',
        maxMessages: 100
    });
    
    // 连接状态监控
    const connectionState = useWebSocketConnectionState(webSocket.getClient());
    
    const { isConnected, send } = webSocket;
    
    return (
        <div>
            <div>状态: {isConnected ? '在线' : '离线'}</div>
            <div>重连次数: {connectionState.state.reconnectAttempts}</div>
            <div>消息列表: {messages.length} 条</div>
            <button onClick={() => send({ type: 'chat', message: 'Hello' })}>
                发送消息
            </button>
            <button onClick={clearMessages}>清空消息</button>
        </div>
    );
}
```

### **数据监控**
```typescript
function DataMonitor() {
    // 只需要基础连接，不需要消息历史
    const { isConnected, onMessage } = useWebSocket({
        config: { url: 'wss://metrics.example.com/ws' }
    });
    
    const [latestData, setLatestData] = useState(null);
    
    useEffect(() => {
        return onMessage((data) => {
            if (data.type === 'metric') {
                setLatestData(data);
            }
        });
    }, [onMessage]);
    
    return (
        <div>
            <div>连接: {isConnected ? '正常' : '断开'}</div>
            <div>最新数据: {latestData?.value}</div>
        </div>
    );
}
```

## 📝 **总结**

这次重构通过删除冗余的 `useWebSocketFull` Hook，简化了 API 设计，提高了代码的：

1. **可维护性**：单一职责，更容易维护
2. **可扩展性**：组合模式，更容易扩展
3. **可测试性**：独立模块，更容易测试
4. **性能**：按需加载，更好的性能
5. **用户体验**：清晰的 API，更好的开发体验

新的设计遵循了 React Hook 的最佳实践，提供了更加灵活和强大的 WebSocket 解决方案。
