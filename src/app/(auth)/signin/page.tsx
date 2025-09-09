"use client";

import { useState, useEffect } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  OutlinedInput,
  Stack,
  Typography,
  Link as MuiLink,
  Divider,
  Paper,
} from "@mui/material";
import Link from "next/link";
import Toast from "@/components/toast";

export default function SignInPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 处理URL中的错误参数
  useEffect(() => {
    const error = searchParams.get('error');
    if (error) {
      const errorMessages: Record<string, string> = {
        'CredentialsSignin': '用户名或密码错误',
        'OAuthSignin': 'OAuth 登录失败',
        'OAuthCallback': 'OAuth 回调处理失败',
        'OAuthCreateAccount': '无法创建 OAuth 账户',
        'EmailCreateAccount': '无法创建邮箱账户',
        'Callback': '回调处理失败',
        'OAuthAccountNotLinked': 'OAuth 账户未关联到现有账户',
        'EmailSignin': '邮箱登录失败',
        'CredentialsSignup': '注册失败',
        'SessionRequired': '需要登录访问',
        'AccessDenied': '访问被拒绝',
        'Verification': '验证失败',
        'Configuration': '系统配置错误，请联系管理员',
      };
      
      const message = errorMessages[error] || '登录失败，请稍后重试';
      Toast.error(message);
      
      // 清除URL中的错误参数
      const url = new URL(window.location.href);
      url.searchParams.delete('error');
      url.searchParams.delete('code');
      window.history.replaceState({}, '', url.toString());
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        const errorMessages: Record<string, string> = {
          'CredentialsSignin': '用户名或密码错误',
          'OAuthSignin': 'OAuth 登录失败',
          'OAuthCallback': 'OAuth 回调处理失败',
          'Configuration': '系统配置错误，请联系管理员',
        };
        const message = errorMessages[result.error] || '登录失败，请稍后重试';
        Toast.error(message);
      } else if (result?.ok) {
        Toast.success("登录成功！");
        router.push("/");
        router.refresh();
      }
    } catch (err) {
      Toast.error("登录失败，请稍后重试");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthSignIn = async (provider: string) => {
    setLoading(true);
    try {
      // OAuth 登录也设置 redirect: false 来避免自动重定向
      const result = await signIn(provider, { 
        redirect: false,
        callbackUrl: "/" 
      });
      
      if (result?.error) {
        Toast.error(`${provider} 登录失败`);
        setLoading(false);
      } else if (result?.ok) {
        Toast.success("登录成功！");
        router.push(result.url || "/");
      }
    } catch (err) {
      Toast.error("登录失败，请稍后重试");
      setLoading(false);
    }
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
            <MuiLink component={Link} href="/signup" sx={{ ml: 0.5 }}>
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
