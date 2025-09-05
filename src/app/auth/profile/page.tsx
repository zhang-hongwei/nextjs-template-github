"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  Paper,
  Typography,
  Stack,
  Avatar,
  Chip,
} from "@mui/material";
import { useEffect } from "react";

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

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
    return null;
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
        p: 2,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 500,
        }}
      >
        <Stack spacing={3} alignItems="center">
          <Avatar
            src={session.user?.image || ""}
            sx={{ width: 100, height: 100 }}
          >
            {session.user?.name?.[0] || session.user?.email?.[0]}
          </Avatar>

          <Typography variant="h4">用户信息</Typography>

          <Stack spacing={2} sx={{ width: "100%" }}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                用户 ID
              </Typography>
              <Typography variant="body1">
                {session.user?.id || "未设置"}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                姓名
              </Typography>
              <Typography variant="body1">
                {session.user?.name || "未设置"}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                邮箱
              </Typography>
              <Typography variant="body1">
                {session.user?.email || "未设置"}
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                认证状态
              </Typography>
              <Chip
                label="已认证"
                color="success"
                size="small"
                sx={{ mt: 0.5 }}
              />
            </Box>
          </Stack>

          <Stack direction="row" spacing={2} sx={{ width: "100%" }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => router.push("/")}
            >
              返回首页
            </Button>
            <Button
              variant="contained"
              color="error"
              fullWidth
              onClick={() => signOut({ callbackUrl: "/auth/signin" })}
            >
              退出登录
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}