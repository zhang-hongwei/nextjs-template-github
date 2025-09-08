"use client";

import { useState, useRef, ChangeEvent } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  CardMedia,
  OutlinedInput,
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Rating,
  Chip,
  IconButton,
  Paper,
} from "@mui/material";
import {
  CameraAlt,
  Close,
  Add,
  LocationOn,
} from "@mui/icons-material";
import { useMealRecordsStore } from "@/store/mealRecords";
import { useRouter } from "next/navigation";
import Toast from "@/components/toast";

const mealTypes = [
  { value: "breakfast", label: "早餐" },
  { value: "lunch", label: "午餐" },
  { value: "dinner", label: "晚餐" },
  { value: "snack", label: "加餐" },
];

const commonTags = [
  "外卖",
  "自制",
  "高蛋白",
  "低卡",
  "素食",
  "油炸",
  "清淡",
  "辣",
];

export default function RecordPage() {
  const router = useRouter();
  const { createRecord, loading } = useMealRecordsStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [imagePreview, setImagePreview] = useState<string>("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [uploadedUrls, setUploadedUrls] = useState<{ imageUrl: string; thumbnailUrl: string } | null>(null);
  const [mealType, setMealType] = useState<string>("lunch");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState<number | null>(null);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [customTag, setCustomTag] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fat, setFat] = useState("");

  // 根据当前时间自动选择餐别
  const getDefaultMealType = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 10) return "breakfast";
    if (hour >= 10 && hour < 15) return "lunch";
    if (hour >= 15 && hour < 21) return "dinner";
    return "snack";
  };

  useState(() => {
    setMealType(getDefaultMealType());
  });

  const handleImageSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // 保存原始文件对象
      setImageFile(file);
      
      // 创建预览
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);

      // 立即上传图片
      try {
        setUploadLoading(true);
        console.log('📤 开始立即上传图片:', file.name);
        
        const { imageUrl, thumbnailUrl } = await uploadImageToSupabase(file);
        
        console.log('✅ 图片上传成功:', { imageUrl, thumbnailUrl });
        Toast.success("图片上传成功");
        
        // 保存上传结果
        setUploadedUrls({ imageUrl, thumbnailUrl });
        setImagePreview(imageUrl); // 更新预览为上传后的URL
        setImageFile(null); // 清空文件对象，因为已经上传
        
        
      } catch (error) {
        console.error('❌ 图片上传失败:', error);
        Toast.error(error instanceof Error ? error.message : "图片上传失败");
        // 清空预览，让用户重新选择
        setImagePreview("");
        setImageFile(null);
      } finally {
        setUploadLoading(false);
      }
    }
  };

  // 上传图片到Supabase
  const uploadImageToSupabase = async (file: File): Promise<{ imageUrl: string; thumbnailUrl: string }> => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('bucket', 'food_diary');
    formData.append('path', 'meals');
    formData.append('createThumbnail', 'true');

    const response = await fetch('/api/upload-image', {
      method: 'POST',
      body: formData,
    });

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.error || '上传失败');
    }

    return {
      imageUrl: result.data.original.url,
      thumbnailUrl: result.data.thumbnail?.url || result.data.original.url,
    };
  };

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleAddCustomTag = () => {
    if (customTag && !selectedTags.includes(customTag)) {
      setSelectedTags([...selectedTags, customTag]);
      setCustomTag("");
    }
  };

  const handleSubmit = async () => {
    if (!uploadedUrls && !imageFile) {
      Toast.error("请先选择或拍摄照片");
      return;
    }

    try {
      let imageUrl: string;
      let thumbnailUrl: string;

      if (uploadedUrls) {
        // 使用已上传的URL
        imageUrl = uploadedUrls.imageUrl;
        thumbnailUrl = uploadedUrls.thumbnailUrl;
      } else if (imageFile) {
        // 如果还没有上传，现在上传
        setUploadLoading(true);
        const result = await uploadImageToSupabase(imageFile);
        imageUrl = result.imageUrl;
        thumbnailUrl = result.thumbnailUrl;
      } else {
        throw new Error("没有可用的图片");
      }

      // 创建记录
      await createRecord({
        imageUrl,
        thumbnailUrl,
        mealType,
        description,
        location,
        rating: rating || 0,
        calories: calories || undefined,
        protein: protein || undefined,
        carbs: carbs || undefined,
        fat: fat || undefined,
        tags: selectedTags,
        isPublic: 0,
        recordDate: new Date(),
      });

      Toast.success("记录成功");
      router.push("/meals");
    } catch (error) {
      console.error('提交失败:', error);
      Toast.error(error instanceof Error ? error.message : "记录失败，请重试");
    } finally {
      setUploadLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ pt: 2, pb: 2 }}>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 3 }}
      >
        <Typography variant="h5" fontWeight="bold">
          记录饮食
        </Typography>
        <IconButton onClick={() => router.push("/meals")}>
          <Close />
        </IconButton>
      </Stack>

      {/* 图片选择区域 */}
      {!imagePreview ? (
        <Paper
          sx={{
            height: 200,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            bgcolor: "background.paper",
            border: "2px dashed",
            borderColor: "divider",
            cursor: "pointer",
            mb: 3,
          }}
          onClick={() => fileInputRef.current?.click()}
        >
          <CameraAlt sx={{ fontSize: 48, color: "action.active", mb: 1 }} />
          <Typography color="text.secondary">点击拍照或选择图片</Typography>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            style={{ display: "none" }}
            onChange={handleImageSelect}
          />
        </Paper>
      ) : (
        <Card sx={{ mb: 3, position: "relative" }}>
          <CardMedia
            component="img"
            height="200"
            image={imagePreview}
            alt="预览"
          />
          <IconButton
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              bgcolor: "background.paper",
            }}
            onClick={() => {
              setImagePreview("");
              setImageFile(null);
              setUploadedUrls(null);
            }}
          >
            <Close />
          </IconButton>
        </Card>
      )}

      {/* 餐别选择 */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          餐别
        </Typography>
        <ToggleButtonGroup
          value={mealType}
          exclusive
          onChange={(_, value) => value && setMealType(value)}
          fullWidth
        >
          {mealTypes.map((type) => (
            <ToggleButton key={type.value} value={type.value}>
              {type.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      {/* 描述 */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          描述
        </Typography>
        <OutlinedInput
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="记录这一餐的感受..."
          multiline
          rows={2}
          fullWidth
        />
      </Box>

      {/* 地点 */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          地点
        </Typography>
        <OutlinedInput
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="餐厅或地点"
          fullWidth
          startAdornment={<LocationOn color="action" sx={{ mr: 1 }} />}
        />
      </Box>

      {/* 评分 */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          评分
        </Typography>
        <Rating
          value={rating}
          onChange={(_, value) => setRating(value)}
          size="large"
        />
      </Box>

      {/* 标签 */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          标签
        </Typography>
        <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 1 }}>
          {commonTags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              variant={selectedTags.includes(tag) ? "filled" : "outlined"}
              onClick={() => handleTagToggle(tag)}
              sx={{ mb: 1 }}
            />
          ))}
        </Stack>
        <Stack direction="row" spacing={1}>
          <OutlinedInput
            value={customTag}
            onChange={(e) => setCustomTag(e.target.value)}
            placeholder="自定义标签"
            size="small"
            onKeyDown={(e) => e.key === "Enter" && handleAddCustomTag()}
            sx={{ flex: 1 }}
          />
          <Button
            variant="outlined"
            onClick={handleAddCustomTag}
            startIcon={<Add />}
          >
            添加
          </Button>
        </Stack>
      </Box>

      {/* 营养信息（可选） */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" gutterBottom>
          营养信息（可选）
        </Typography>
        <Stack spacing={2}>
          <OutlinedInput
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            placeholder="热量（千卡）"
            type="number"
            fullWidth
          />
          <Stack direction="row" spacing={2}>
            <OutlinedInput
              value={protein}
              onChange={(e) => setProtein(e.target.value)}
              placeholder="蛋白质(g)"
              type="number"
              fullWidth
            />
            <OutlinedInput
              value={carbs}
              onChange={(e) => setCarbs(e.target.value)}
              placeholder="碳水(g)"
              type="number"
              fullWidth
            />
            <OutlinedInput
              value={fat}
              onChange={(e) => setFat(e.target.value)}
              placeholder="脂肪(g)"
              type="number"
              fullWidth
            />
          </Stack>
        </Stack>
      </Box>

      {/* 提交按钮 */}
      <Button
        variant="contained"
        fullWidth
        size="large"
        onClick={handleSubmit}
        disabled={(!uploadedUrls && !imageFile) || loading || uploadLoading}
      >
        {uploadLoading ? "上传中..." : loading ? "保存中..." : "保存记录"}
      </Button>
    </Container>
  );
}