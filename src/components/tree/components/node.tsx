import React, { useState, useRef, useEffect } from "react";
import {
  ChevronUp,
  ChevronDown,
  Folder,
  File,
  Plus,
  Trash2,
  FilePenLine,
  GripVertical,
} from "lucide-react";
import NodeIconToggle from "./NodeIconToggle";
import NodeButton from "./NodeButton";
import getNodeButtonConfig from "./nodeButtonConfig";

const Node = ({ node, style, dragHandle, ...reset }: any) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.data.name);
  const [isSubmitting, setIsSubmitting] = useState(false); // 添加提交状态
  const isSubmittingRef = useRef(false); // 使用ref避免闭包问题
  const inputRef = useRef<HTMLInputElement>(null);

  // 监听节点的编辑状态
  useEffect(() => {
    if (node.isEditing) {
      setIsEditing(true);
      setEditValue(node.data.name);
    }
  }, [node.isEditing, node.data.name]);

  // 当进入编辑模式时，聚焦到输入框
  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  // 提交编辑 - 防止重复提交
  const handleSubmitEdit = () => {
    if (isSubmittingRef.current) return; // 防止重复提交

    if (editValue.trim() !== "" && editValue.trim() !== node.data.name) {
      isSubmittingRef.current = true;
      setIsSubmitting(true);
      console.log("Node submitting:", editValue.trim());
      node.submit(editValue.trim());
    }
    setIsEditing(false);
    setTimeout(() => {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }, 100); // 重置提交状态
  };

  // 取消编辑
  const handleCancelEdit = () => {
    if (isSubmittingRef.current) return; // 防止在提交过程中取消

    setIsEditing(false);
    setEditValue(node.data.name);
    isSubmittingRef.current = false;
    setIsSubmitting(false);
    node.reset();
  };

  // 处理键盘事件
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      handleSubmitEdit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      handleCancelEdit();
    }
  };

  // 处理失去焦点 - 只在不是通过Enter键提交时才处理
  const handleBlur = () => {
    // 延迟处理，让Enter键事件先执行
    setTimeout(() => {
      if (!isSubmittingRef.current && isEditing) {
        handleSubmitEdit();
      }
    }, 50);
  };

  // hover 状态控制
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="custom-node"
      style={style}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        // node.toggle()
      }}
    >
      {/* 拖拽手柄区域 */}
      <div
        ref={!isEditing ? dragHandle : undefined}
        style={{
          display: "flex",
          alignItems: "center",
          cursor: !isEditing ? "grab" : "default",
          minWidth: "20px",
        }}
        onMouseDown={!isEditing ? undefined : (e) => e.stopPropagation()}
      >
        <NodeIconToggle
          isLeaf={node.isLeaf}
          isOpen={node?.isOpen}
          onToggle={(e: any) => {
            e.stopPropagation();
            node.toggle();
          }}
        />
        {/* 可选：添加拖拽图标 */}
        {/* {!isEditing && isHovered && (
          <GripVertical
            size={12}
            style={{
              color: '#ccc',
              marginLeft: '2px',
              cursor: 'grab'
            }}
          />
        )} */}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "4px",
          flex: 1,
        }}
      >
        {/* 节点名称或编辑输入框 */}
        <div style={{ flex: 1 }}>
          {isEditing ? (
            <input
              ref={inputRef}
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleBlur}
              onKeyDown={handleKeyDown}
              style={{
                width: "100%",
                padding: "2px 4px",
                fontSize: "14px",
                border: "1px solid #ccc",
                borderRadius: "2px",
                outline: "none",
              }}
              onClick={(e) => e.stopPropagation()}
              onMouseDown={(e) => {
                e.stopPropagation(); // 阻止拖拽冒泡
              }}
              onMouseMove={(e) => e.stopPropagation()} // 阻止拖拽冒泡
              onMouseUp={(e) => e.stopPropagation()} // 阻止拖拽冒泡
              onDragStart={(e) => e.preventDefault()} // 防止拖拽开始
              draggable={false} // 明确禁用拖拽
            />
          ) : (
            <span
              style={{
                userSelect: "none", // 防止文本选择
                cursor: "pointer",
              }}
            >
              {node.data.name}
            </span>
          )}
        </div>

        {/* 只有 hover 时渲染按钮 */}
        {isHovered && (
          <div className="button-container">
            {getNodeButtonConfig(node).map((btn, idx) => (
              <NodeButton
                key={btn.title}
                icon={btn.icon}
                onClick={btn.onClick}
                title={btn.title}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Node;
