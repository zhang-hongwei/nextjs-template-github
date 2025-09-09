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
  Button,
  Chip,
  LinearProgress,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";
import { 
  ArrowBack, 
  LocalOffer,
  Star,
  Check,
  Verified,
  CardGiftcard,
  Analytics,
  CloudSync,
  SupportAgent,
  EmojiEvents,
} from "@mui/icons-material";

export default function MembershipPage() {
  const router = useRouter();
  
  const currentMembership = {
    type: "basic", // basic, premium, vip
    expireDate: null,
    points: 1250,
    nextLevelPoints: 2000,
  };

  const membershipPlans = [
    {
      type: "basic",
      name: "普通会员",
      price: "免费",
      color: "grey",
      icon: Star,
      description: "基础功能使用",
      features: [
        "基本饮食记录",
        "简单数据分析",
        "7天历史记录",
      ],
      current: true,
    },
    {
      type: "premium",
      name: "高级会员",
      price: "¥19.9/月",
      color: "primary",
      icon: Verified,
      description: "解锁更多高级功能",
      features: [
        "无限饮食记录",
        "详细营养分析",
        "无限历史记录",
        "自定义目标设定",
        "多端数据同步",
        "优先客服支持",
      ],
      popular: true,
    },
    {
      type: "vip",
      name: "VIP 会员",
      price: "¥39.9/月",
      color: "warning",
      icon: EmojiEvents,
      description: "尊享所有功能",
      features: [
        "包含高级会员所有功能",
        "AI 智能饮食建议",
        "专属健康报告",
        "一对一营养师咨询",
        "专属客服",
        "会员专属活动",
      ],
    },
  ];

  const benefits = [
    {
      icon: Analytics,
      title: "深度数据分析",
      description: "查看详细的营养摄入分析图表",
    },
    {
      icon: CloudSync,
      title: "多端同步",
      description: "手机、平板、电脑数据实时同步",
    },
    {
      icon: SupportAgent,
      title: "专属客服",
      description: "享受优先客服支持，问题快速解决",
    },
    {
      icon: CardGiftcard,
      title: "会员专享活动",
      description: "参与会员专属活动，获得更多优惠",
    },
  ];

  const progressPercent = (currentMembership.points / currentMembership.nextLevelPoints) * 100;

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
            会员管理
          </Typography>
        </Toolbar>
      </AppBar>

      <Stack spacing={3} sx={{ p: 3 }}>
        {/* 当前会员状态 */}
        <Paper sx={{ p: 3, borderRadius: 3, background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }} elevation={2}>
          <Stack spacing={2}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <Star sx={{ color: "white", fontSize: 24 }} />
              <Typography variant="h6" fontWeight={600} color="white">
                普通会员
              </Typography>
            </Stack>
            
            <Typography variant="body2" color="white" sx={{ opacity: 0.9 }}>
              积分升级到高级会员
            </Typography>
            
            <Box sx={{ mt: 2 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                <Typography variant="caption" color="white">
                  当前积分: {currentMembership.points}
                </Typography>
                <Typography variant="caption" color="white">
                  目标: {currentMembership.nextLevelPoints}
                </Typography>
              </Stack>
              <LinearProgress 
                variant="determinate" 
                value={progressPercent}
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  backgroundColor: "rgba(255,255,255,0.3)",
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: "white",
                  }
                }}
              />
              <Typography variant="caption" color="white" sx={{ mt: 1, display: "block" }}>
                再获得 {currentMembership.nextLevelPoints - currentMembership.points} 积分即可升级
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* 会员套餐 */}
        <Stack spacing={2}>
          <Typography variant="h6" fontWeight={600}>
            选择会员套餐
          </Typography>
          
          {membershipPlans.map((plan) => (
            <Card 
              key={plan.type}
              sx={{ 
                borderRadius: 3,
                border: plan.current ? 2 : 1,
                borderColor: plan.current ? "primary.main" : "divider",
                position: "relative",
                overflow: "visible",
              }} 
              elevation={plan.popular ? 3 : 1}
            >
              {plan.popular && (
                <Chip
                  label="最受欢迎"
                  color="primary"
                  size="small"
                  sx={{
                    position: "absolute",
                    top: -8,
                    left: 16,
                    zIndex: 1,
                    fontWeight: 600,
                  }}
                />
              )}
              
              <CardContent sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <plan.icon color={plan.color} />
                      <Typography variant="h6" fontWeight={600}>
                        {plan.name}
                      </Typography>
                    </Stack>
                    <Stack alignItems="flex-end">
                      <Typography variant="h6" fontWeight={600} color="primary.main">
                        {plan.price}
                      </Typography>
                      {plan.type !== "basic" && (
                        <Typography variant="caption" color="text.secondary">
                          首月优惠50%
                        </Typography>
                      )}
                    </Stack>
                  </Stack>
                  
                  <Typography variant="body2" color="text.secondary">
                    {plan.description}
                  </Typography>
                  
                  <List disablePadding>
                    {plan.features.map((feature, index) => (
                      <ListItem key={index} disablePadding sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 32 }}>
                          <Check color="success" fontSize="small" />
                        </ListItemIcon>
                        <ListItemText 
                          primary={
                            <Typography variant="body2">
                              {feature}
                            </Typography>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                  
                  <Button
                    variant={plan.current ? "outlined" : "contained"}
                    fullWidth
                    disabled={plan.current}
                    sx={{ mt: 2 }}
                  >
                    {plan.current ? "当前套餐" : "立即订阅"}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>

        {/* 会员权益 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 3 }}>
            会员专享权益
          </Typography>
          
          <Stack spacing={2}>
            {benefits.map((benefit, index) => (
              <Box key={index}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      backgroundColor: "primary.light",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <benefit.icon color="primary" fontSize="small" />
                  </Box>
                  <Stack flex={1}>
                    <Typography variant="body1" fontWeight={500}>
                      {benefit.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {benefit.description}
                    </Typography>
                  </Stack>
                </Stack>
                {index < benefits.length - 1 && <Divider sx={{ mt: 2 }} />}
              </Box>
            ))}
          </Stack>
        </Paper>

        {/* 积分获取方式 */}
        <Paper sx={{ p: 3, borderRadius: 3 }} elevation={1}>
          <Typography variant="h6" fontWeight={600} sx={{ mb: 2 }}>
            如何获取积分？
          </Typography>
          
          <Stack spacing={1}>
            <Typography variant="body2" color="text.secondary">
              • 每日记录饮食 +10 积分
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • 连续记录7天 +50 积分
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • 分享给好友 +20 积分
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • 完成健康挑战 +100 积分
            </Typography>
          </Stack>
        </Paper>
      </Stack>
    </Box>
  );
}