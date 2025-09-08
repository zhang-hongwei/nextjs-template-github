"use client";

import { useRouter } from "next/navigation";
import {
  Box,
  Paper,
  Typography,
  Stack,
  IconButton,
  AppBar,
  Toolbar,
  Card,
  CardContent,
  Switch,
  FormControlLabel,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
} from "@mui/material";
import { 
  ArrowBack, 
  Palette,
  LightMode,
  DarkMode,
  Brightness6,
  FormatSize,
  Language,
  Vibration,
} from "@mui/icons-material";
import { useState } from "react";

export default function ThemePage() {
  const router = useRouter();
  
  const [settings, setSettings] = useState({
    colorMode: "system", // light, dark, system
    fontSize: "medium", // small, medium, large
    language: "zh-CN",
    vibration: true,
    animations: true,
    compactMode: false,
  });

  const colorModes = [
    {
      value: "light",
      title: "浅色模式",
      subtitle: "始终使用浅色主题",
      icon: LightMode,
      preview: "#ffffff",
    },
    {
      value: "dark",
      title: "深色模式",
      subtitle: "始终使用深色主题",
      icon: DarkMode,
      preview: "#121212",
    },
    {
      value: "system",
      title: "跟随系统",
      subtitle: "根据系统设置自动切换",
      icon: Brightness6,
      preview: "linear-gradient(45deg, #ffffff 50%, #121212 50%)",
    },
  ];

  const fontSizes = [
    { value: "small", label: "小", desc: "更紧凑的文字显示" },
    { value: "medium", label: "中", desc: "标准的文字大小" },
    { value: "large", label: "大", desc: "更易阅读的大字体" },
  ];

  const languages = [
    { value: "zh-CN", label: "简体中文", native: "简体中文" },
    { value: "en-US", label: "English", native: "English" },
    { value: "ja-JP", label: "日本语", native: "日本語" },
  ];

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
            主题设置
          </Typography>
        </Toolbar>
      </AppBar>

      <Stack spacing={3} sx={{ p: 3 }}>
        {/* 颜色主题 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 3 }}>
            <Palette sx={{ mr: 1, verticalAlign: "middle" }} />
            颜色主题
          </Typography>
          
          <Stack spacing={2}>
            {colorModes.map((mode) => (
              <Card
                key={mode.value}
                sx={{
                  cursor: "pointer",
                  border: settings.colorMode === mode.value ? 2 : 1,
                  borderColor: settings.colorMode === mode.value ? "primary.main" : "divider",
                  "&:hover": {
                    borderColor: "primary.main",
                  },
                  transition: "all 0.2s",
                }}
                onClick={() => setSettings({ ...settings, colorMode: mode.value })}
              >
                <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        background: mode.preview,
                        border: "1px solid",
                        borderColor: "divider",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <mode.icon sx={{ color: mode.value === "dark" ? "white" : "text.primary" }} />
                    </Box>
                    <Stack flex={1}>
                      <Typography variant="body1" fontWeight={500}>
                        {mode.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {mode.subtitle}
                      </Typography>
                    </Stack>
                    {settings.colorMode === mode.value && (
                      <Chip label="已选择" size="small" color="primary" />
                    )}
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Paper>

        {/* 字体大小 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 3 }}>
            <FormatSize sx={{ mr: 1, verticalAlign: "middle" }} />
            字体大小
          </Typography>
          
          <Stack direction="row" spacing={2}>
            {fontSizes.map((size) => (
              <Card
                key={size.value}
                sx={{
                  flex: 1,
                  cursor: "pointer",
                  border: settings.fontSize === size.value ? 2 : 1,
                  borderColor: settings.fontSize === size.value ? "primary.main" : "divider",
                  "&:hover": {
                    borderColor: "primary.main",
                  },
                  transition: "all 0.2s",
                }}
                onClick={() => setSettings({ ...settings, fontSize: size.value })}
              >
                <CardContent sx={{ p: 2, textAlign: "center", "&:last-child": { pb: 2 } }}>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontSize: size.value === "small" ? "1rem" : size.value === "large" ? "1.5rem" : "1.25rem",
                      mb: 1
                    }}
                  >
                    {size.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {size.desc}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Paper>

        {/* 语言设置 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
            <Language sx={{ mr: 1, verticalAlign: "middle" }} />
            语言
          </Typography>
          
          <List disablePadding>
            {languages.map((lang, index) => (
              <ListItem 
                key={lang.value}
                button
                selected={settings.language === lang.value}
                onClick={() => setSettings({ ...settings, language: lang.value })}
                sx={{ 
                  borderRadius: 2, 
                  mb: index < languages.length - 1 ? 1 : 0,
                  border: settings.language === lang.value ? 2 : 1,
                  borderColor: settings.language === lang.value ? "primary.main" : "transparent",
                }}
              >
                <ListItemText
                  primary={lang.label}
                  secondary={lang.native}
                />
                {settings.language === lang.value && (
                  <Chip label="当前" size="small" color="primary" />
                )}
              </ListItem>
            ))}
          </List>
        </Paper>

        {/* 其他设置 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
            其他设置
          </Typography>
          
          <Stack spacing={2}>
            <FormControlLabel
              control={
                <Switch
                  checked={settings.vibration}
                  onChange={(e) => setSettings({ ...settings, vibration: e.target.checked })}
                />
              }
              label={
                <Box>
                  <Typography variant="body1">震动反馈</Typography>
                  <Typography variant="caption" color="text.secondary">
                    操作时提供触觉反馈
                  </Typography>
                </Box>
              }
              sx={{ alignItems: "flex-start", "& .MuiSwitch-root": { mt: -0.5 } }}
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={settings.animations}
                  onChange={(e) => setSettings({ ...settings, animations: e.target.checked })}
                />
              }
              label={
                <Box>
                  <Typography variant="body1">动画效果</Typography>
                  <Typography variant="caption" color="text.secondary">
                    界面切换动画
                  </Typography>
                </Box>
              }
              sx={{ alignItems: "flex-start", "& .MuiSwitch-root": { mt: -0.5 } }}
            />
            
            <FormControlLabel
              control={
                <Switch
                  checked={settings.compactMode}
                  onChange={(e) => setSettings({ ...settings, compactMode: e.target.checked })}
                />
              }
              label={
                <Box>
                  <Typography variant="body1">紧凑模式</Typography>
                  <Typography variant="caption" color="text.secondary">
                    减少界面元素间距
                  </Typography>
                </Box>
              }
              sx={{ alignItems: "flex-start", "& .MuiSwitch-root": { mt: -0.5 } }}
            />
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}