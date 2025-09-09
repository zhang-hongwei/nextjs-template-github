"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Switch,
  IconButton,
  Badge,
} from "@mui/material";
import {
  Person,
  FitnessCenter,
  Settings,
  Bookmark,
  History,
  Star,
  LocalOffer,
  Security,
  Logout,
  ChevronRight,
  Notifications,
  Palette,
  Download,
  DeleteForever,
} from "@mui/icons-material";
import { useState } from "react";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);

  if (status === "loading") {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography>加载中...</Typography>
      </Box>
    );
  }

  if (!session) {
    router.push("/signin");
    return null;
  }

  const menuItems = [
    {
      category: "个人信息",
      items: [
        {
          icon: Person,
          label: "个人资料",
          desc: "头像、昵称、签名",
          path: "/profile/edit",
        },
      ],
    },
    {
      category: "健康设置",
      items: [
        {
          icon: FitnessCenter,
          label: "饮食目标",
          desc: "减脂、维持、增肌",
          path: "/profile/goals",
        },
      ],
    },
    {
      category: "个性化",
      items: [
        {
          icon: Palette,
          label: "主题设置",
          desc: "界面主题与偏好",
          path: "/profile/theme",
        },
        {
          icon: Notifications,
          label: "通知设置",
          desc: "健康提醒",
          isSwitch: true,
        },
      ],
    },
    {
      category: "历史与收藏",
      items: [
        {
          icon: Bookmark,
          label: "我的收藏",
          desc: "餐品、餐厅",
          badge: "12",
          path: "/profile/favorites",
        },
        {
          icon: History,
          label: "历史记录",
          desc: "浏览历史",
          path: "/profile/history",
        },
        {
          icon: Star,
          label: "成就勋章",
          desc: "挑战与勋章",
          badge: "3",
          path: "/profile/achievements",
        },
      ],
    },
    {
      category: "高级功能",
      items: [
        {
          icon: LocalOffer,
          label: "会员管理",
          desc: "订阅与权益",
          path: "/profile/membership",
        },
      ],
    },
    {
      category: "隐私与安全",
      items: [
        {
          icon: Download,
          label: "数据导出",
          desc: "导出个人数据",
          path: "/profile/export",
        },
        {
          icon: Security,
          label: "隐私设置",
          desc: "账户安全",
          path: "/profile/security",
        },
        {
          icon: DeleteForever,
          label: "删除账号",
          desc: "永久删除",
          path: "/profile/delete",
          danger: true,
        },
      ],
    },
  ];

  return (
    <Box
      sx={{ minHeight: "100vh", backgroundColor: "background.default", pb: 8 }}
    >
      {/* 用户信息卡片 */}
      <Paper
        sx={{
          p: 3,
          mb: 2,
          mx: 2,
          mt: 2,
          borderRadius: 3,
        }}
        elevation={2}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            src={session.user?.image || ""}
            sx={{ width: 64, height: 64 }}
          >
            {session.user?.name?.[0] || session.user?.email?.[0]}
          </Avatar>
          <Stack flex={1}>
            <Typography variant="h6" fontWeight={600}>
              {session.user?.name || "用户"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {session.user?.email}
            </Typography>
            <Typography variant="caption" color="primary.main">
              普通会员
            </Typography>
          </Stack>
          <IconButton
            onClick={() => router.push("/profile/edit")}
            sx={{ color: "text.secondary" }}
          >
            <ChevronRight />
          </IconButton>
        </Stack>
      </Paper>

      {/* 菜单列表 */}
      <Stack spacing={2} sx={{ px: 2 }}>
        {menuItems.map((section) => (
          <Paper key={section.category} sx={{ borderRadius: 3 }} elevation={1}>
            <Typography
              variant="subtitle2"
              sx={{
                px: 2,
                pt: 2,
                pb: 1,
                color: "text.secondary",
                fontWeight: 600,
                fontSize: "0.75rem",
                textTransform: "uppercase",
              }}
            >
              {section.category}
            </Typography>
            <List disablePadding>
              {section.items.map((item, index) => (
                <Box key={item.label}>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => {
                        if (item.isSwitch) {
                          setNotifications(!notifications);
                        } else if (item.path) {
                          router.push(item.path);
                        }
                      }}
                      sx={{
                        px: 2,
                        py: 1.5,
                        "&:hover": {
                          backgroundColor: item.danger
                            ? "error.light"
                            : "action.hover",
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 40 }}>
                        <item.icon
                          sx={{
                            color: item.danger
                              ? "error.main"
                              : "text.secondary",
                            fontSize: 20,
                          }}
                        />
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Typography
                            variant="body1"
                            sx={{
                              color: item.danger
                                ? "error.main"
                                : "text.primary",
                              fontWeight: 500,
                            }}
                          >
                            {item.label}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="caption" color="text.secondary">
                            {item.desc}
                          </Typography>
                        }
                      />
                      {item.badge && (
                        <Badge
                          badgeContent={item.badge}
                          color="primary"
                          sx={{ mr: 1 }}
                        />
                      )}
                      {item.isSwitch ? (
                        <Switch
                          checked={notifications}
                          size="small"
                          sx={{ mr: -0.5 }}
                        />
                      ) : (
                        <ChevronRight
                          sx={{ color: "text.disabled", fontSize: 18 }}
                        />
                      )}
                    </ListItemButton>
                  </ListItem>
                  {index < section.items.length - 1 && (
                    <Divider sx={{ ml: 6 }} />
                  )}
                </Box>
              ))}
            </List>
          </Paper>
        ))}
      </Stack>

      {/* 退出登录 */}
      <Paper sx={{ mx: 2, mt: 2, borderRadius: 3 }} elevation={1}>
        <List disablePadding>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => signOut({ callbackUrl: "/signin" })}
              sx={{ px: 2, py: 1.5 }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>
                <Logout sx={{ color: "error.main", fontSize: 20 }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography
                    variant="body1"
                    color="error.main"
                    fontWeight={500}
                  >
                    退出登录
                  </Typography>
                }
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Paper>
    </Box>
  );
}
