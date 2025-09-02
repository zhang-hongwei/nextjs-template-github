import React from "react";
import { DynamicForm, FieldConfig } from "./index";
import { z } from "zod";

// 示例：用户注册表单配置
const userFormConfig: FieldConfig[] = [
  {
    name: "username",
    label: "用户名",
    type: "text",
    colSpan: 1,
    required: true,
    placeholder: "请输入用户名",
    description: "用户名必须唯一",
  },
  {
    name: "email",
    label: "邮箱",
    type: "text",
    colSpan: 1,
    required: true,
    placeholder: "请输入邮箱地址",
  },
  {
    name: "role",
    label: "角色",
    type: "select",
    colSpan: 1,
    required: true,
    options: [
      { label: "管理员", value: "admin" },
      { label: "普通用户", value: "user" },
      { label: "访客", value: "guest" },
    ],
  },
  {
    name: "permissions",
    label: "权限设置",
    type: "checkbox",
    colSpan: 2,
    options: [
      { label: "读取权限", value: "read" },
      { label: "写入权限", value: "write" },
      { label: "删除权限", value: "delete" },
    ],
    dependencies: ["role"],
    visibleWhen: (values) => values.role === "admin",
    description: "管理员可以设置详细权限",
  },
  {
    name: "department",
    label: "部门",
    type: "select",
    colSpan: 1,
    options: [
      { label: "技术部", value: "tech" },
      { label: "市场部", value: "marketing" },
      { label: "人事部", value: "hr" },
    ],
    dependencies: ["role"],
    visibleWhen: (values) => values.role !== "guest",
  },
  {
    name: "startDate",
    label: "入职日期",
    type: "date",
    colSpan: 1,
    dependencies: ["role"],
    visibleWhen: (values) => values.role !== "guest",
  },
  {
    name: "isActive",
    label: "激活状态",
    type: "switch",
    colSpan: 1,
    defaultValue: true,
  },
  {
    name: "bio",
    label: "个人简介",
    type: "textarea",
    colSpan: 2,
    placeholder: "请输入个人简介",
    dependencies: ["role"],
    visibleWhen: (values) => values.role === "admin",
  },
];

// 联动示例：国家-城市
const locationFormConfig: FieldConfig[] = [
  {
    name: "country",
    label: "国家",
    type: "select",
    colSpan: 1,
    required: true,
    options: [
      { label: "中国", value: "china" },
      { label: "美国", value: "usa" },
      { label: "日本", value: "japan" },
    ],
  },
  {
    name: "city",
    label: "城市",
    type: "select",
    colSpan: 1,
    required: true,
    dependencies: ["country"],
    visibleWhen: (values) => !!values.country,
    optionsWhen: (values) => {
      const cityOptions = {
        china: [
          { label: "北京", value: "beijing" },
          { label: "上海", value: "shanghai" },
          { label: "深圳", value: "shenzhen" },
        ],
        usa: [
          { label: "纽约", value: "newyork" },
          { label: "洛杉矶", value: "losangeles" },
          { label: "芝加哥", value: "chicago" },
        ],
        japan: [
          { label: "东京", value: "tokyo" },
          { label: "大阪", value: "osaka" },
          { label: "京都", value: "kyoto" },
        ],
      };
      return cityOptions[values.country as keyof typeof cityOptions] || [];
    },
  },
];

// Zod 验证模式
const userSchema = z.object({
  username: z.string().min(3, "用户名至少3个字符"),
  email: z
    .string()
    .min(1, "邮箱不能为空")
    .pipe(z.email("请输入有效的邮箱地址")),
  role: z.string().min(1, "请选择角色"),
  permissions: z.array(z.string()).optional(),
  department: z.string().optional(),
  startDate: z.string().optional(),
  isActive: z.boolean().default(true),
  bio: z.string().optional(),
});

export const FormExample: React.FC = () => {
  const handleUserSubmit = (data: any) => {
    console.log("用户表单提交:===》〉》", data);
  };

  const handleLocationSubmit = (data: any) => {
    console.log("地址表单提交:", data);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>用户注册表单示例</h2>
      <DynamicForm
        fields={userFormConfig}
        schema={userSchema}
        onSubmit={handleUserSubmit}
        columns={2}
        spacing={3}
        defaultValues={{
          isActive: true,
          role: "user",
        }}
      />

      <div style={{ marginTop: "40px" }}>
        <h2>联动表单示例 - 国家城市</h2>
        <DynamicForm
          fields={locationFormConfig}
          onSubmit={handleLocationSubmit}
          columns={2}
          spacing={3}
        />
      </div>
    </div>
  );
};
