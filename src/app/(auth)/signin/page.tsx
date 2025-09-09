"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  OutlinedInput,
  Stack,
  Typography,
  Alert,
  Link as MuiLink,
  Divider,
  Paper,
} from "@mui/material";
import Link from "next/link";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      setError("登录失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthSignIn = (provider: string) => {
    setLoading(true);
    signIn(provider, { callbackUrl: "/" });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        bgcolor: "background.default",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 400,
        }}
      >
        <Typography variant="h4" gutterBottom align="center">
          登录
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <FormControl fullWidth>
              <FormLabel>邮箱</FormLabel>
              <OutlinedInput
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="请输入邮箱"
                size="small"
                required
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel>密码</FormLabel>
              <OutlinedInput
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                size="small"
                required
              />
            </FormControl>

            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={loading}
            >
              {loading ? "登录中..." : "登录"}
            </Button>
          </Stack>
        </form>

        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Typography variant="body2">
            还没有账号？
            <MuiLink component={Link} href="/auth/signup" sx={{ ml: 0.5 }}>
              立即注册
            </MuiLink>
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }}>或</Divider>

        <Stack spacing={2}>
          {process.env.NEXT_PUBLIC_AUTH_GITHUB_ID && (
            <Button
              variant="outlined"
              fullWidth
              onClick={() => handleOAuthSignIn("github")}
              disabled={loading}
            >
              使用 GitHub 登录
            </Button>
          )}
          
          {process.env.NEXT_PUBLIC_AUTH_GOOGLE_ID && (
            <Button
              variant="outlined"
              fullWidth
              onClick={() => handleOAuthSignIn("google")}
              disabled={loading}
            >
              使用 Google 登录
            </Button>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}