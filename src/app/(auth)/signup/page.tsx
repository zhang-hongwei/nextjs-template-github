"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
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
  Paper,
} from "@mui/material";
import Link from "next/link";

export default function SignUpPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange =
    (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: e.target.value,
      }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validate password match
    if (formData.password !== formData.confirmPassword) {
      setError("两次输入的密码不一致");
      return;
    }

    if (formData.password.length < 6) {
      setError("密码至少需要6位");
      return;
    }

    setLoading(true);

    try {
      // Register user
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          name: formData.name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "注册失败");
      }

      // Auto login after registration
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        setError("注册成功但登录失败，请手动登录");
        setTimeout(() => router.push("/signin"), 2000);
      } else {
        router.push("/");
        router.refresh();
      }
    } catch (err: any) {
      setError(err.message || "注册失败，请稍后重试");
    } finally {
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
          注册
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <FormControl fullWidth>
              <FormLabel>姓名（可选）</FormLabel>
              <OutlinedInput
                type="text"
                value={formData.name}
                onChange={handleChange("name")}
                placeholder="请输入姓名"
                size="small"
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel>邮箱</FormLabel>
              <OutlinedInput
                type="email"
                value={formData.email}
                onChange={handleChange("email")}
                placeholder="请输入邮箱"
                size="small"
                required
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel>密码</FormLabel>
              <OutlinedInput
                type="password"
                value={formData.password}
                onChange={handleChange("password")}
                placeholder="请输入密码（至少6位）"
                size="small"
                required
              />
            </FormControl>

            <FormControl fullWidth>
              <FormLabel>确认密码</FormLabel>
              <OutlinedInput
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange("confirmPassword")}
                placeholder="请再次输入密码"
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
              {loading ? "注册中..." : "注册"}
            </Button>
          </Stack>
        </form>

        <Box sx={{ mt: 2, textAlign: "center" }}>
          <Typography variant="body2">
            已有账号？
            <MuiLink component={Link} href="/signin" sx={{ ml: 0.5 }}>
              立即登录
            </MuiLink>
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}
