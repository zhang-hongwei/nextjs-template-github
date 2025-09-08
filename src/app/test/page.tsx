"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Box,
  Stack,
  Grid,
  Paper,
  Typography,
  FormControl,
  FormLabel,
  OutlinedInput,
  Button,
  Card,
  CardContent,
  CardHeader,
} from "@mui/material";
import Modal from "@/components/modal";
import Select from "@/components/select";
import Table from "@/components/table";
import Toast from "@/components/toast";
import Popover from "@/components/popover";

// 表单验证 schema
const testFormSchema = z.object({
  name: z.string().min(1, "姓名不能为空"),
  email: z.string().email("邮箱格式错误"),
  role: z.string().min(1, "请选择角色"),
  description: z.string().optional(),
});

type TestFormData = z.infer<typeof testFormSchema>;

// 测试数据
const roleOptions = [
  { value: "admin", label: "管理员" },
  { value: "editor", label: "编辑者" },
  { value: "viewer", label: "查看者" },
];

const tableColumns = [
  { key: "name", title: "姓名", width: 120 },
  { key: "email", title: "邮箱", width: 200 },
  { key: "role", title: "角色", width: 100 },
  { key: "status", title: "状态", width: 80 },
];

const tableData = [
  { id: 1, name: "张三", email: "zhangsan@example.com", role: "管理员", status: "活跃" },
  { id: 2, name: "李四", email: "lisi@example.com", role: "编辑者", status: "活跃" },
  { id: 3, name: "王五", email: "wangwu@example.com", role: "查看者", status: "禁用" },
];

export default function TestPage() {
  // 状态管理
  const [modalOpen, setModalOpen] = useState(false);
  const [popoverOpen, setPopoverOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState<number[]>([]);

  // 表单管理
  const { control, handleSubmit, reset, formState: { errors } } = useForm<TestFormData>({
    resolver: zodResolver(testFormSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
      description: "",
    },
  });

  // 表单提交
  const onSubmit = async (data: TestFormData) => {
    Toast.success("表单提交成功！");
    console.log("Form data:", data);
    setModalOpen(false);
    reset();
  };

  // 模拟表格操作
  const handleTableSelect = (selectedKeys: number[]) => {
    setSelectedRows(selectedKeys);
  };

  // Toast 测试函数
  const showToasts = () => {
    Toast.success("成功提示");
    setTimeout(() => Toast.error("错误提示"), 500);
    setTimeout(() => Toast.warning("警告提示"), 1000);
    setTimeout(() => Toast.info("信息提示"), 1500);
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: "auto" }}>
      <Typography variant="h4" sx={{ mb: 4, color: "primary.main" }}>
        组件测试页面
      </Typography>

      {/* 按钮操作区 */}
      <Card sx={{ mb: 4 }}>
        <CardHeader title="操作测试" />
        <CardContent>
          <Stack direction="row" spacing={2} flexWrap="wrap">
            <Button
              variant="contained"
              onClick={() => setModalOpen(true)}
            >
              打开弹窗
            </Button>
            
            <Button
              variant="outlined"
              onClick={showToasts}
            >
              显示Toast
            </Button>

            <Popover
              open={popoverOpen}
              onOpenChange={setPopoverOpen}
              content={
                <Box sx={{ p: 2, width: 200 }}>
                  <Typography variant="body2">这是一个 Popover 示例</Typography>
                  <Button 
                    size="small" 
                    sx={{ mt: 1 }}
                    onClick={() => setPopoverOpen(false)}
                  >
                    关闭
                  </Button>
                </Box>
              }
              trigger="click"
            >
              <Button variant="outlined">
                Popover 测试
              </Button>
            </Popover>

            <Button
              variant="outlined"
              onClick={() => Modal.confirm({
                title: "确认操作",
                content: "这是一个确认对话框，是否继续？",
                onOk: () => Toast.success("用户确认了操作"),
              })}
            >
              确认对话框
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {/* 布局测试 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Stack 布局测试 */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardHeader title="Stack 布局测试" />
            <CardContent>
              <Stack spacing={2}>
                <Paper sx={{ p: 2, bgcolor: "primary.light", color: "white" }}>
                  垂直排列 - 项目 1
                </Paper>
                <Paper sx={{ p: 2, bgcolor: "secondary.light", color: "white" }}>
                  垂直排列 - 项目 2
                </Paper>
              </Stack>

              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Paper sx={{ p: 2, flex: 1, bgcolor: "success.light", color: "white" }}>
                  水平 1
                </Paper>
                <Paper sx={{ p: 2, flex: 1, bgcolor: "warning.light", color: "white" }}>
                  水平 2
                </Paper>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Grid 布局测试 */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Card>
            <CardHeader title="Grid 布局测试" />
            <CardContent>
              <Grid container spacing={2}>
                <Grid size={6}>
                  <Paper sx={{ p: 2, textAlign: "center", bgcolor: "info.light", color: "white" }}>
                    6/12
                  </Paper>
                </Grid>
                <Grid size={6}>
                  <Paper sx={{ p: 2, textAlign: "center", bgcolor: "error.light", color: "white" }}>
                    6/12
                  </Paper>
                </Grid>
                <Grid size={4}>
                  <Paper sx={{ p: 2, textAlign: "center", bgcolor: "grey.400", color: "white" }}>
                    4/12
                  </Paper>
                </Grid>
                <Grid size={8}>
                  <Paper sx={{ p: 2, textAlign: "center", bgcolor: "grey.600", color: "white" }}>
                    8/12
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 表格测试 */}
      <Card sx={{ mb: 4 }}>
        <CardHeader title="Table 组件测试" />
        <CardContent>
          <Table
            columns={tableColumns}
            dataSource={tableData}
            rowKey="id"
            rowSelection={{
              selectedRowKeys: selectedRows,
              onChange: handleTableSelect,
            }}
            pagination={{
              total: tableData.length,
              pageSize: 10,
              current: 1,
            }}
          />
          {selectedRows.length > 0 && (
            <Typography variant="body2" sx={{ mt: 2, color: "primary.main" }}>
              已选择 {selectedRows.length} 行
            </Typography>
          )}
        </CardContent>
      </Card>

      {/* Modal 弹窗 */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="用户信息表单"
        onOk={handleSubmit(onSubmit)}
      >
        <form>
          <Stack spacing={3} sx={{ mt: 2 }}>
            {/* 姓名字段 */}
            <FormControl fullWidth error={!!errors.name}>
              <FormLabel>姓名 *</FormLabel>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    placeholder="请输入姓名"
                    size="small"
                    fullWidth
                    error={!!errors.name}
                  />
                )}
              />
              {errors.name && (
                <Typography variant="caption" color="error">
                  {errors.name.message}
                </Typography>
              )}
            </FormControl>

            {/* 邮箱字段 */}
            <FormControl fullWidth error={!!errors.email}>
              <FormLabel>邮箱 *</FormLabel>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    placeholder="请输入邮箱"
                    type="email"
                    size="small"
                    fullWidth
                    error={!!errors.email}
                  />
                )}
              />
              {errors.email && (
                <Typography variant="caption" color="error">
                  {errors.email.message}
                </Typography>
              )}
            </FormControl>

            {/* 角色选择 */}
            <FormControl fullWidth error={!!errors.role}>
              <FormLabel>角色 *</FormLabel>
              <Controller
                name="role"
                control={control}
                render={({ field }) => (
                  <Select
                    {...field}
                    options={roleOptions}
                    placeholder="请选择角色"
                    error={!!errors.role}
                  />
                )}
              />
              {errors.role && (
                <Typography variant="caption" color="error">
                  {errors.role.message}
                </Typography>
              )}
            </FormControl>

            {/* 描述字段 */}
            <FormControl fullWidth>
              <FormLabel>描述</FormLabel>
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <OutlinedInput
                    {...field}
                    placeholder="请输入描述信息"
                    multiline
                    rows={3}
                    size="small"
                    fullWidth
                  />
                )}
              />
            </FormControl>
          </Stack>
        </form>
      </Modal>
    </Box>
  );
}