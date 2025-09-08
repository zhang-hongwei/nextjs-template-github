import { Metadata } from "next";
import ExampleComponent from "@/components/Example";

export const metadata: Metadata = {
  title: "组件示例 - 常用组件展示",
  description: "项目中常用组件的使用示例和展示页面",
};

export default function ExamplePage() {
  return <ExampleComponent />;
}