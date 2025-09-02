import { GlobalState } from "./types";
import { Note } from "@/components/icons";

export const globalInitialState: GlobalState = {
  // 导航相关
  navItems: [
    {
      key: "safety",
      icon: Note,
      label: "记录页面",
      href: "/safety-education",
    },
    {
      key: "record",
      icon: Note,
      label: "消息中心",
      href: "/message-center",
      active: true,
      hasDropdown: true,
    },
  ],
  activeNavKey: "record",

  // Nav组件选择状态
  navSelected: "today",

  // 页面缩放比例
  scale: { x: 1, y: 1 },

  // 其他全局状态
  isLoading: false,
};
