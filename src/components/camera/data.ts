interface VideoSlot {
  id: string; // 格子唯一 ID，比如 slot-1
  position: number; // 第几个格子 (1~16)
  name: string; // 摄像头名字
  url: string; // 视频流地址
  online: boolean; // 是否在线（心跳判断）
  isEmpty: boolean; // 是否空格子
}

export const videoSlots: VideoSlot[] = [
  {
    id: "slot-1",
    position: 1,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-2",
    position: 2,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-3",
    position: 3,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-4",
    position: 4,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-5",
    position: 5,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-6",
    position: 6,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-7",
    position: 7,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-8",
    position: 8,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-9",
    position: 9,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-10",
    position: 10,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-11",
    position: 11,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-12",
    position: 12,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-13",
    position: 13,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-14",
    position: 14,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-15",
    position: 15,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
  {
    id: "slot-16",
    position: 16,
    name: "",
    url: "",
    online: false,
    isEmpty: true,
  },
];
