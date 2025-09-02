# WebSocket 库设计决策

## 📋 API 统一化决策

### 🔍 **问题识别**

在初始设计中，我们发现了 API 不一致的问题：

```typescript
// 方式一：useWebSocket Hook
const { onMessage } = useWebSocket(config);
useEffect(() => {
    return onMessage((data) => console.log(data));
}, [onMessage]);

// 方式二：useWebSocketContext Hook
const { addMessageListener } = useWebSocketContext();
useEffect(() => {
    const removeListener = addMessageListener((data) => console.log(data));
    return removeListener;
}, [addMessageListener]);
```

### ❌ **问题分析**

1. **API 不一致**：同样的功能有两种不同的命名方式
2. **用户困惑**：开发者不知道该使用哪一个
3. **维护复杂**：需要维护两套相似的逻辑
4. **学习成本**：增加了 API 的复杂度

### ✅ **解决方案**

**统一使用 `onMessage` 风格的 API**

#### **理由**

1. **React 生态一致性**：
   - `onMessage` 符合 React Hook 的命名习惯
   - 类似于 `onClick`、`onChange` 等事件处理器命名
   - 与 React 的事件系统保持一致

2. **简洁性**：
   - 更短的方法名
   - 更直观的语义
   - 减少认知负担

3. **函数式编程友好**：
   - 返回清理函数，符合 React Hook 模式
   - 更容易与 `useEffect` 配合使用

#### **统一后的 API**

```typescript
// ✅ 推荐：统一的 API
const { onMessage, onStateChange } = useWebSocketContext();

useEffect(() => {
    return onMessage((data) => {
        console.log('收到消息:', data);
    });
}, [onMessage]);

useEffect(() => {
    return onStateChange((state) => {
        console.log('状态变化:', state);
    });
}, [onStateChange]);
```

#### **向后兼容**

为了不破坏现有代码，我们保留了旧的 API 但标记为废弃：

```typescript
interface WebSocketContextValue {
    // ✅ 推荐使用
    onMessage: (listener: MessageListener) => () => void;
    onStateChange: (listener: StateListener) => () => void;
    
    // ⚠️ 已废弃，但仍可使用
    /** @deprecated 使用 onMessage 替代 */
    addMessageListener: (listener: MessageListener) => () => void;
    /** @deprecated 使用 onStateChange 替代 */
    addStateListener: (listener: StateListener) => () => void;
}
```

## 🎯 **最佳实践**

### **推荐用法**

```typescript
function MyComponent() {
    const { isConnected, send, onMessage } = useWebSocketContext();
    
    // ✅ 推荐：使用 onMessage
    useEffect(() => {
        return onMessage((data) => {
            if (data.type === 'chat') {
                console.log('聊天消息:', data.message);
            }
        });
    }, [onMessage]);
    
    return (
        <button 
            onClick={() => send({ type: 'ping' })}
            disabled={!isConnected}
        >
            发送 Ping
        </button>
    );
}
```

### **迁移指南**

如果你正在使用旧的 API，可以按以下方式迁移：

```typescript
// ❌ 旧的方式
const { addMessageListener, removeMessageListener } = useWebSocketContext();

useEffect(() => {
    const removeListener = addMessageListener((data) => {
        console.log(data);
    });
    return removeListener;
}, [addMessageListener]);

// ✅ 新的方式
const { onMessage } = useWebSocketContext();

useEffect(() => {
    return onMessage((data) => {
        console.log(data);
    });
}, [onMessage]);
```

## 🔄 **其他设计决策**

### **1. Hook 优先设计**

我们选择 Hook 优先的设计，而不是类组件：

**理由**：
- React 生态趋势
- 更好的代码复用
- 更简洁的状态管理
- 更好的 TypeScript 支持

### **2. TypeScript 优先**

所有 API 都有完整的 TypeScript 类型定义：

**理由**：
- 编译时错误检查
- 更好的开发体验
- 自动补全和文档
- 类型安全

### **3. 错误边界集成**

内置错误边界支持：

**理由**：
- WebSocket 连接容易出错
- 提供优雅的错误处理
- 避免整个应用崩溃
- 更好的用户体验

### **4. 性能优化**

内置多种性能优化：

- 消息队列和批处理
- 状态选择器避免不必要的重渲染
- 自动清理和内存管理
- 连接池支持

### **5. 可扩展性**

设计时考虑了扩展性：

- 插件机制
- 中间件支持
- 自定义重连策略
- 工厂模式

## 📊 **API 对比表**

| 功能 | 旧 API | 新 API | 状态 |
|------|--------|--------|------|
| 消息监听 | `addMessageListener` | `onMessage` | ✅ 推荐 |
| 状态监听 | `addStateListener` | `onStateChange` | ✅ 推荐 |
| 移除监听 | `removeMessageListener` | 返回清理函数 | ✅ 推荐 |
| 连接管理 | `connect/disconnect` | `connect/disconnect` | ✅ 保持 |
| 消息发送 | `send/sendRaw` | `send/sendRaw` | ✅ 保持 |

## 🚀 **未来计划**

### **短期目标**
- [ ] 完善文档和示例
- [ ] 添加更多单元测试
- [ ] 性能基准测试

### **中期目标**
- [ ] 插件生态系统
- [ ] 更多重连策略
- [ ] 消息压缩支持

### **长期目标**
- [ ] WebRTC 支持
- [ ] 服务端推送集成
- [ ] 离线消息队列

## 💡 **贡献指南**

如果你想为这个库贡献代码：

1. **遵循 API 一致性**：新的 API 应该与现有的命名约定保持一致
2. **TypeScript 优先**：所有新功能都需要完整的类型定义
3. **测试覆盖**：新功能需要相应的单元测试
4. **文档更新**：更新相关文档和示例

## 📝 **变更日志**

### v2.0.0
- ✅ 统一 API 命名（`onMessage` vs `addMessageListener`）
- ✅ 添加向后兼容性
- ✅ 完善 TypeScript 类型定义
- ✅ 优化性能和内存管理

### v1.x.x
- 初始版本
- 基础 WebSocket 功能
- Hook 和 Provider 支持

---

这些设计决策确保了 API 的一致性、可用性和可维护性。如果你有任何建议或问题，欢迎提出讨论！
