"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Box,
  Paper,
  Typography,
  Stack,
  Avatar,
  Button,
  OutlinedInput,
  FormControl,
  FormLabel,
  IconButton,
  AppBar,
  Toolbar,
} from "@mui/material";
import { ArrowBack, CameraAlt } from "@mui/icons-material";
import { useState } from "react";

export default function EditProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [profile, setProfile] = useState({
    name: session?.user?.name || "",
    email: session?.user?.email || "",
    signature: "",
    avatar: session?.user?.image || "",
  });

  if (status === "loading") {
    return (
      <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Typography>加载中...</Typography>
      </Box>
    );
  }

  if (!session) {
    router.push("/auth/signin");
    return null;
  }

  const handleSave = () => {
    // TODO: 实现保存个人信息逻辑
    console.log("保存个人信息:", profile);
    router.back();
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "background.default" }}>
      {/* 顶部导航栏 */}
      <AppBar position="static" color="default" elevation={0}>
        <Toolbar>
          <IconButton
            edge="start"
            onClick={() => router.back()}
            sx={{ mr: 2 }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            编辑个人资料
          </Typography>
          <Button variant="contained" onClick={handleSave}>
            保存
          </Button>
        </Toolbar>
      </AppBar>

      <Stack spacing={3} sx={{ p: 3 }}>
        {/* 头像编辑 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Stack alignItems="center" spacing={2}>
            <Typography variant="subtitle1" fontWeight={600}>
              头像
            </Typography>
            <Box sx={{ position: "relative" }}>
              <Avatar
                src={profile.avatar}
                sx={{ width: 80, height: 80 }}
              >
                {profile.name?.[0] || profile.email?.[0]}
              </Avatar>
              <IconButton
                sx={{
                  position: "absolute",
                  bottom: -4,
                  right: -4,
                  backgroundColor: "primary.main",
                  color: "white",
                  width: 28,
                  height: 28,
                  "&:hover": {
                    backgroundColor: "primary.dark",
                  },
                }}
                size="small"
              >
                <CameraAlt fontSize="small" />
              </IconButton>
            </Box>
            <Button variant="outlined" size="small">
              更换头像
            </Button>
          </Stack>
        </Paper>

        {/* 基本信息 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Stack spacing={3}>
            <Typography variant="subtitle1" fontWeight={600}>
              基本信息
            </Typography>
            
            <FormControl fullWidth>
              <FormLabel sx={{ mb: 1, fontWeight: 500 }}>昵称</FormLabel>
              <OutlinedInput
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                placeholder="请输入昵称"
                size="small"
                fullWidth
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel sx={{ mb: 1, fontWeight: 500 }}>邮箱</FormLabel>
              <OutlinedInput
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                placeholder="请输入邮箱"
                size="small"
                fullWidth
                disabled
              />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                邮箱地址不可修改
              </Typography>
            </FormControl>

            <FormControl fullWidth>
              <FormLabel sx={{ mb: 1, fontWeight: 500 }}>个性签名</FormLabel>
              <OutlinedInput
                value={profile.signature}
                onChange={(e) => setProfile({ ...profile, signature: e.target.value })}
                placeholder="写点什么来介绍自己吧"
                size="small"
                fullWidth
                multiline
                rows={3}
              />
            </FormControl>
          </Stack>
        </Paper>

        {/* 健康信息 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Stack spacing={3}>
            <Typography variant="subtitle1" fontWeight={600}>
              健康信息
            </Typography>
            
            <Stack direction="row" spacing={2}>
              <FormControl sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: 1, fontWeight: 500 }}>身高 (cm)</FormLabel>
                <OutlinedInput
                  placeholder="170"
                  size="small"
                  type="number"
                />
              </FormControl>
              
              <FormControl sx={{ flex: 1 }}>
                <FormLabel sx={{ mb: 1, fontWeight: 500 }}>体重 (kg)</FormLabel>
                <OutlinedInput
                  placeholder="65"
                  size="small"
                  type="number"
                />
              </FormControl>
            </Stack>

            <FormControl fullWidth>
              <FormLabel sx={{ mb: 1, fontWeight: 500 }}>年龄</FormLabel>
              <OutlinedInput
                placeholder="25"
                size="small"
                type="number"
              />
            </FormControl>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}