"use client";

import React, { useRef, useEffect, useState } from "react";
import { Timeline } from "vis-timeline/standalone";
import { DataSet } from "vis-data";
import {
  Box,
  Container,
  Stack,
  Button,
  Typography,
  Paper,
  FormControl,
  FormLabel,
  OutlinedInput,
  Select,
  MenuItem,
  Chip,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from "@mui/icons-material";
import Modal from "@/components/modal";
import Toast from "@/components/toast";
import "./timeline.css";

// 时间线项目接口
interface TimelineItem {
  id: number;
  content: string;
  start: string;
  end?: string;
  type?: "box" | "point" | "range";
  className?: string;
}

export default function TimelinePage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const timelineInstance = useRef<Timeline | null>(null);
  const itemsDataSetRef = useRef<DataSet<TimelineItem> | null>(null);

  // 状态管理
  const [items, setItems] = useState<TimelineItem[]>([
    { id: 1, content: "item 1", start: "2014-04-20" },
    { id: 2, content: "item 2", start: "2014-04-14" },
    { id: 3, content: "item 3", start: "2014-04-18" },
    {
      id: 4,
      content: "item 4",
      start: "2014-04-16",
      end: "2014-04-19",
      type: "range",
    },
    { id: 5, content: "item 5", start: "2014-04-25" },
    { id: 6, content: "item 6", start: "2014-04-27", type: "point" },
  ]);

  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // 表单状态
  const [formData, setFormData] = useState({
    content: "",
    start: "",
    end: "",
    type: "box" as "box" | "point" | "range",
  });

  // Initialize timeline
  useEffect(() => {
    if (!timelineRef.current) return;
    if (timelineInstance.current) return;

    // 创建数据集
    itemsDataSetRef.current = new DataSet(items);

    // 时间线配置
    const options = {
      height: "350px",
      stack: true,
      editable: {
        add: false, // 禁用直接添加，通过按钮控制
        updateTime: true,
        remove: false, // 禁用直接删除，通过按钮控制
      },
      showCurrentTime: false,
      zoomable: true,
      moveable: true,
      selectable: true,
      multiselect: false,
    };

    // 创建时间线实例
    timelineInstance.current = new Timeline(
      timelineRef.current,
      itemsDataSetRef.current,
      options
    );

    // 选择事件监听
    timelineInstance.current.on("select", (properties) => {
      const selectedIds = properties.items;
      if (selectedIds.length > 0) {
        const item = items.find((i) => i.id === parseInt(selectedIds[0]));
        setSelectedItem(item || null);
      } else {
        setSelectedItem(null);
      }
    });

    // 时间更新事件监听
    timelineInstance.current.on("changed", () => {
      if (itemsDataSetRef.current) {
        const updatedItems = itemsDataSetRef.current.get() as TimelineItem[];
        setItems(updatedItems);
      }
    });

    return () => {
      if (timelineInstance.current) {
        timelineInstance.current.destroy();
        timelineInstance.current = null;
      }
    };
  }, []); // 空依赖数组，只在组件挂载时执行一次

  // CRUD 操作函数
  const handleAdd = () => {
    setFormData({
      content: "",
      start: new Date().toISOString().split("T")[0], // 默认今天
      end: "",
      type: "box",
    });
    setIsAddModalOpen(true);
  };

  const handleEdit = () => {
    if (!selectedItem) return;
    setFormData({
      content: selectedItem.content,
      start: selectedItem.start,
      end: selectedItem.end || "",
      type: selectedItem.type || "box",
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = () => {
    if (!selectedItem) return;

    Modal.confirm({
      content: `确定要删除事件 "${selectedItem.content}" 吗？`,
      onOk: () => {
        // 从数据集中移除
        if (itemsDataSetRef.current) {
          itemsDataSetRef.current.remove(selectedItem.id);
          setItems((prev) =>
            prev.filter((item) => item.id !== selectedItem.id)
          );
          setSelectedItem(null);
          Toast.success("事件删除成功");
        }
      },
    });
  };

  const handleSaveAdd = () => {
    if (!formData.content.trim() || !formData.start) {
      Toast.error("请填写完整信息");
      return;
    }

    const newItem: TimelineItem = {
      id: Date.now(), // 简单的ID生成
      content: formData.content,
      start: formData.start,
      end: formData.end || undefined,
      type: formData.type,
    };

    // 添加到数据集
    if (itemsDataSetRef.current) {
      itemsDataSetRef.current.add(newItem);
      setItems((prev) => [...prev, newItem]);
      setIsAddModalOpen(false);
      Toast.success("事件添加成功");
    }
  };

  const handleSaveEdit = () => {
    if (!selectedItem || !formData.content.trim() || !formData.start) {
      Toast.error("请填写完整信息");
      return;
    }

    const updatedItem: TimelineItem = {
      ...selectedItem,
      content: formData.content,
      start: formData.start,
      end: formData.end || undefined,
      type: formData.type,
    };

    // 更新数据集
    if (itemsDataSetRef.current) {
      itemsDataSetRef.current.update(updatedItem);
      setItems((prev) =>
        prev.map((item) => (item.id === selectedItem.id ? updatedItem : item))
      );
      setSelectedItem(updatedItem);
      setIsEditModalOpen(false);
      Toast.success("事件更新成功");
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="h4" component="h1">
            简单时间线 - 完整CRUD功能
          </Typography>

          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAdd}
            >
              添加事件
            </Button>

            <Button
              variant="outlined"
              startIcon={<EditIcon />}
              onClick={handleEdit}
              disabled={!selectedItem}
            >
              编辑
            </Button>

            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={handleDelete}
              disabled={!selectedItem}
            >
              删除
            </Button>
          </Stack>
        </Stack>

        {/* Timeline Container */}
        <Paper
          elevation={2}
          sx={{
            p: 2,
            border: "1px solid",
            borderColor: "divider",
            borderRadius: 2,
          }}
        >
          <div ref={timelineRef} style={{ width: "100%" }} />
        </Paper>

        {/* 选中项目信息 */}
        {selectedItem && (
          <Paper elevation={1} sx={{ p: 2, bgcolor: "primary.50" }}>
            <Typography variant="h6" gutterBottom color="primary">
              选中事件详情
            </Typography>
            <Stack direction="row" spacing={2} flexWrap="wrap">
              <Chip label={`ID: ${selectedItem.id}`} />
              <Chip label={`内容: ${selectedItem.content}`} color="primary" />
              <Chip label={`开始: ${selectedItem.start}`} />
              {selectedItem.end && <Chip label={`结束: ${selectedItem.end}`} />}
              <Chip
                label={`类型: ${selectedItem.type || "box"}`}
                color="secondary"
              />
            </Stack>
          </Paper>
        )}

        {/* 统计信息 */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            统计信息
          </Typography>
          <Stack direction="row" spacing={4}>
            <Box textAlign="center">
              <Typography variant="h4" color="primary">
                {items.length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                总事件数
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" color="success.main">
                {items.filter((item) => item.type === "range").length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                时间段事件
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" color="warning.main">
                {items.filter((item) => item.type === "point").length}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                时间点事件
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* 操作说明 */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            操作说明
          </Typography>
          <Stack spacing={1}>
            <Typography variant="body2">
              • 🎯 点击时间线上的事件可以选中
            </Typography>
            <Typography variant="body2">
              • ➕ 点击"添加事件"按钮新建事件
            </Typography>
            <Typography variant="body2">
              • ✏️ 选中事件后可以编辑和删除
            </Typography>
            <Typography variant="body2">• 🖱️ 可以拖拽事件来调整时间</Typography>
            <Typography variant="body2">
              • 🔍 支持鼠标滚轮缩放和拖拽移动
            </Typography>
          </Stack>
        </Paper>
      </Stack>

      {/* 添加事件Modal */}
      <Modal
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="添加新事件"
        onOk={handleSaveAdd}
      >
        <Stack spacing={3}>
          <FormControl fullWidth>
            <FormLabel>事件名称 *</FormLabel>
            <OutlinedInput
              value={formData.content}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, content: e.target.value }))
              }
              placeholder="请输入事件名称"
              size="small"
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>开始时间 *</FormLabel>
            <OutlinedInput
              type="date"
              value={formData.start}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, start: e.target.value }))
              }
              size="small"
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>结束时间</FormLabel>
            <OutlinedInput
              type="date"
              value={formData.end}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, end: e.target.value }))
              }
              size="small"
              placeholder="可选，不填则为时间点事件"
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>事件类型</FormLabel>
            <Select
              value={formData.type}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  type: e.target.value as "box" | "point" | "range",
                }))
              }
              size="small"
            >
              <MenuItem value="box">盒子事件</MenuItem>
              <MenuItem value="point">时间点事件</MenuItem>
              <MenuItem value="range">时间段事件</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Modal>

      {/* 编辑事件Modal */}
      <Modal
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="编辑事件"
        onOk={handleSaveEdit}
      >
        <Stack spacing={3}>
          <FormControl fullWidth>
            <FormLabel>事件名称 *</FormLabel>
            <OutlinedInput
              value={formData.content}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, content: e.target.value }))
              }
              placeholder="请输入事件名称"
              size="small"
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>开始时间 *</FormLabel>
            <OutlinedInput
              type="date"
              value={formData.start}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, start: e.target.value }))
              }
              size="small"
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>结束时间</FormLabel>
            <OutlinedInput
              type="date"
              value={formData.end}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, end: e.target.value }))
              }
              size="small"
              placeholder="可选，不填则为时间点事件"
            />
          </FormControl>

          <FormControl fullWidth>
            <FormLabel>事件类型</FormLabel>
            <Select
              value={formData.type}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  type: e.target.value as "box" | "point" | "range",
                }))
              }
              size="small"
            >
              <MenuItem value="box">盒子事件</MenuItem>
              <MenuItem value="point">时间点事件</MenuItem>
              <MenuItem value="range">时间段事件</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Modal>
    </Container>
  );
}
