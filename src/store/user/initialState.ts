import { UserState } from "./types";

export const userInitialState: UserState = {
  // 用户信息
  info: {
    id: undefined,
    username: '',
    name: '',
    email: '',
    avatar: '',
    phone: '',
    role: '',
    projectId: undefined,
    permissions: [],
    lastLoginTime: '',
    status: 'inactive',
  },
  
  // 登录状态
  isLoggedIn: false,
  token: undefined,
  
  // 其他状态
  isLoading: false,
};