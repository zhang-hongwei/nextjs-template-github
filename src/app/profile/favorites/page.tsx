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
  CardMedia,
  CardContent,
  Chip,
  Tab,
  Tabs,
  Grid,
  Avatar,
  Rating,
  Divider,
} from "@mui/material";
import { 
  ArrowBack, 
  Bookmark,
  Restaurant,
  FavoriteBorder,
  LocationOn,
  AccessTime,
  Star,
} from "@mui/icons-material";
import { useState } from "react";

export default function FavoritesPage() {
  const router = useRouter();
  const [tabValue, setTabValue] = useState(0);

  // 模拟收藏的餐品数据
  const favoriteMeals = [
    {
      id: 1,
      name: "香煎三文鱼",
      restaurant: "海鲜之家",
      image: "/api/placeholder/300/200",
      calories: 320,
      rating: 4.8,
      tags: ["高蛋白", "低脂肪"],
      addedDate: "2024-01-15",
    },
    {
      id: 2,
      name: "牛油果沙拉",
      restaurant: "绿色厨房",
      image: "/api/placeholder/300/200",
      calories: 280,
      rating: 4.6,
      tags: ["素食", "健康"],
      addedDate: "2024-01-10",
    },
  ];

  // 模拟收藏的餐厅数据
  const favoriteRestaurants = [
    {
      id: 1,
      name: "海鲜之家",
      cuisine: "海鲜料理",
      image: "/api/placeholder/300/200",
      rating: 4.7,
      distance: "1.2km",
      avgPrice: "¥120-180",
      address: "CBD中心广场3F",
      tags: ["新鲜海鲜", "环境优雅"],
    },
    {
      id: 2,
      name: "绿色厨房",
      cuisine: "健康轻食",
      image: "/api/placeholder/300/200",
      rating: 4.5,
      distance: "800m",
      avgPrice: "¥60-100",
      address: "科技园创业大厦B1",
      tags: ["有机食材", "素食友好"],
    },
  ];

  const tabLabels = ["餐品", "餐厅"];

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
            我的收藏
          </Typography>
        </Toolbar>
      </AppBar>

      {/* 标签页 */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", px: 2 }}>
        <Tabs
          value={tabValue}
          onChange={(_, newValue) => setTabValue(newValue)}
          variant="fullWidth"
        >
          {tabLabels.map((label, index) => (
            <Tab key={label} label={label} />
          ))}
        </Tabs>
      </Box>

      {/* 内容区域 */}
      <Box sx={{ p: 2 }}>
        {tabValue === 0 && (
          <Stack spacing={2}>
            <Typography variant="body2" color="text.secondary" sx={{ px: 1 }}>
              共收藏 {favoriteMeals.length} 道餐品
            </Typography>
            
            {favoriteMeals.map((meal) => (
              <Card key={meal.id} sx={{ borderRadius: 3 }} elevation={1}>
                <Stack direction="row" spacing={2} sx={{ p: 2 }}>
                  <CardMedia
                    component="img"
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: 2,
                      objectFit: "cover",
                    }}
                    image={meal.image}
                    alt={meal.name}
                  />
                  <Stack flex={1} spacing={1}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Typography variant="h6" fontWeight={600}>
                        {meal.name}
                      </Typography>
                      <IconButton size="small" color="primary">
                        <Bookmark />
                      </IconButton>
                    </Stack>
                    
                    <Typography variant="body2" color="text.secondary">
                      <Restaurant sx={{ fontSize: 16, mr: 0.5, verticalAlign: "middle" }} />
                      {meal.restaurant}
                    </Typography>
                    
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Rating value={meal.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="caption" color="text.secondary">
                        {meal.rating}
                      </Typography>
                      <Divider orientation="vertical" flexItem />
                      <Typography variant="caption" color="primary.main" fontWeight={600}>
                        {meal.calories} 千卡
                      </Typography>
                    </Stack>
                    
                    <Stack direction="row" spacing={1}>
                      {meal.tags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="outlined" />
                      ))}
                    </Stack>
                  </Stack>
                </Stack>
              </Card>
            ))}
          </Stack>
        )}

        {tabValue === 1 && (
          <Stack spacing={2}>
            <Typography variant="body2" color="text.secondary" sx={{ px: 1 }}>
              共收藏 {favoriteRestaurants.length} 家餐厅
            </Typography>
            
            {favoriteRestaurants.map((restaurant) => (
              <Card key={restaurant.id} sx={{ borderRadius: 3 }} elevation={1}>
                <CardMedia
                  component="img"
                  height="140"
                  image={restaurant.image}
                  alt={restaurant.name}
                  sx={{ objectFit: "cover" }}
                />
                <CardContent>
                  <Stack spacing={2}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Stack spacing={1}>
                        <Typography variant="h6" fontWeight={600}>
                          {restaurant.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {restaurant.cuisine}
                        </Typography>
                      </Stack>
                      <IconButton size="small" color="primary">
                        <FavoriteBorder />
                      </IconButton>
                    </Stack>
                    
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <Star sx={{ color: "warning.main", fontSize: 18 }} />
                        <Typography variant="body2" fontWeight={500}>
                          {restaurant.rating}
                        </Typography>
                      </Stack>
                      
                      <Divider orientation="vertical" flexItem />
                      
                      <Stack direction="row" alignItems="center" spacing={0.5}>
                        <LocationOn sx={{ fontSize: 16, color: "text.secondary" }} />
                        <Typography variant="body2" color="text.secondary">
                          {restaurant.distance}
                        </Typography>
                      </Stack>
                      
                      <Divider orientation="vertical" flexItem />
                      
                      <Typography variant="body2" color="primary.main" fontWeight={500}>
                        {restaurant.avgPrice}
                      </Typography>
                    </Stack>
                    
                    <Typography variant="caption" color="text.secondary">
                      <LocationOn sx={{ fontSize: 14, mr: 0.5, verticalAlign: "middle" }} />
                      {restaurant.address}
                    </Typography>
                    
                    <Stack direction="row" spacing={1}>
                      {restaurant.tags.map((tag) => (
                        <Chip key={tag} label={tag} size="small" variant="filled" color="primary" />
                      ))}
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}

        {/* 空状态 */}
        {((tabValue === 0 && favoriteMeals.length === 0) || 
          (tabValue === 1 && favoriteRestaurants.length === 0)) && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "50vh",
              color: "text.secondary",
            }}
          >
            <Bookmark sx={{ fontSize: 64, mb: 2, opacity: 0.3 }} />
            <Typography variant="h6" sx={{ mb: 1 }}>
              暂无收藏
            </Typography>
            <Typography variant="body2">
              {tabValue === 0 ? "收藏喜欢的餐品，方便下次查看" : "收藏喜欢的餐厅，发现更多美食"}
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
}