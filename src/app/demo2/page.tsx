"use client";

import React, { useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Stack,
  Box,
  Paper,
  Divider,
  Chip,
  Avatar,
  IconButton,
  OutlinedInput,
  FormLabel,
  Switch,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup,
  Slider,
  Rating,
  Alert,
  AlertTitle,
  LinearProgress,
  CircularProgress,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tooltip,
  Badge,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  Home as HomeIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Share as ShareIcon,
  Favorite as FavoriteIcon,
  Star as StarIcon,
} from "@mui/icons-material";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

export default function Demo2Page() {
  const [tabValue, setTabValue] = useState(0);
  const [sliderValue, setSliderValue] = useState(30);
  const [ratingValue, setRatingValue] = useState<number | null>(3);
  const [radioValue, setRadioValue] = useState("option1");
  const [switchChecked, setSwitchChecked] = useState(true);
  const [progress, setProgress] = useState(65);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center" mb={6}>
        <Typography variant="h3" component="h1" gutterBottom>
          MUI 组件展示中心
        </Typography>
        <Typography variant="h6" color="text.secondary">
          基于 MUI v7 最新语法的完整组件演示
        </Typography>
      </Box>

      {/* 导航标签 */}
      <Card sx={{ mb: 4 }}>
        <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
          <Tabs value={tabValue} onChange={handleTabChange}>
            <Tab label="基础组件" />
            <Tab label="输入控件" />
            <Tab label="反馈组件" />
            <Tab label="导航组件" />
          </Tabs>
        </Box>

        {/* 基础组件面板 */}
        <TabPanel value={tabValue} index={0}>
          <Stack spacing={4}>
            {/* 按钮组 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  按钮 (Button)
                </Typography>
                <Stack direction="row" spacing={2} flexWrap="wrap" useFlexGap>
                  <Button variant="contained">主要按钮</Button>
                  <Button variant="outlined">边框按钮</Button>
                  <Button variant="text">文本按钮</Button>
                  <Button variant="contained" color="secondary">
                    次要色
                  </Button>
                  <Button variant="contained" color="error">
                    错误色
                  </Button>
                  <Button variant="contained" disabled>
                    禁用状态
                  </Button>
                  <Button variant="contained" size="small">
                    小尺寸
                  </Button>
                  <Button variant="contained" size="large">
                    大尺寸
                  </Button>
                </Stack>
              </CardContent>
            </Card>

            {/* 文字组件 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  文字 (Typography)
                </Typography>
                <Stack spacing={2}>
                  <Typography variant="h1">标题 1 (H1)</Typography>
                  <Typography variant="h2">标题 2 (H2)</Typography>
                  <Typography variant="h3">标题 3 (H3)</Typography>
                  <Typography variant="h4">标题 4 (H4)</Typography>
                  <Typography variant="h5">标题 5 (H5)</Typography>
                  <Typography variant="h6">标题 6 (H6)</Typography>
                  <Typography variant="subtitle1">副标题 1</Typography>
                  <Typography variant="subtitle2">副标题 2</Typography>
                  <Typography variant="body1">正文1 - Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Typography>
                  <Typography variant="body2">正文2 - 较小的正文内容</Typography>
                  <Typography variant="caption">说明文字</Typography>
                  <Typography variant="overline">OVERLINE TEXT</Typography>
                </Stack>
              </CardContent>
            </Card>

            {/* 卡片和纸张 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  卡片和纸张 (Card & Paper)
                </Typography>
                <Stack direction="row" spacing={3} flexWrap="wrap" useFlexGap>
                  <Card sx={{ maxWidth: 300 }}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom>
                        标准卡片
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        这是一个标准的MUI卡片组件，包含标题和内容区域。
                      </Typography>
                    </CardContent>
                    <CardActions>
                      <Button size="small">了解更多</Button>
                      <Button size="small">分享</Button>
                    </CardActions>
                  </Card>

                  <Paper elevation={3} sx={{ p: 2, maxWidth: 300 }}>
                    <Typography variant="h6" gutterBottom>
                      纸张组件
                    </Typography>
                    <Typography variant="body2">
                      Paper组件提供了Material Design的纸张质感效果。
                    </Typography>
                  </Paper>

                  <Paper variant="outlined" sx={{ p: 2, maxWidth: 300 }}>
                    <Typography variant="h6" gutterBottom>
                      边框纸张
                    </Typography>
                    <Typography variant="body2">
                      使用outlined变体的纸张组件。
                    </Typography>
                  </Paper>
                </Stack>
              </CardContent>
            </Card>

            {/* 芯片和头像 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  芯片和头像 (Chip & Avatar)
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      芯片组件
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Chip label="默认芯片" />
                      <Chip label="主色调" color="primary" />
                      <Chip label="次要色" color="secondary" />
                      <Chip label="可删除" onDelete={() => {}} />
                      <Chip
                        label="带头像"
                        avatar={<Avatar>M</Avatar>}
                      />
                      <Chip
                        label="带图标"
                        icon={<FavoriteIcon />}
                        variant="outlined"
                      />
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      头像组件
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar>H</Avatar>
                      <Avatar sx={{ bgcolor: "primary.main" }}>N</Avatar>
                      <Avatar sx={{ bgcolor: "secondary.main" }}>OP</Avatar>
                      <Avatar variant="square">SQ</Avatar>
                      <Avatar variant="rounded">RD</Avatar>
                      <Avatar sx={{ width: 56, height: 56 }}>L</Avatar>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </TabPanel>

        {/* 输入控件面板 */}
        <TabPanel value={tabValue} index={1}>
          <Stack spacing={4}>
            {/* 文本输入 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  文本输入 (OutlinedInput)
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <FormLabel sx={{ mb: 1, display: "block" }}>
                      标准输入框
                    </FormLabel>
                    <OutlinedInput
                      placeholder="请输入内容"
                      fullWidth
                      size="small"
                    />
                  </Box>
                  
                  <Box>
                    <FormLabel sx={{ mb: 1, display: "block" }}>
                      大尺寸输入框
                    </FormLabel>
                    <OutlinedInput
                      placeholder="大尺寸输入框"
                      fullWidth
                      size="medium"
                    />
                  </Box>

                  <Box>
                    <FormLabel sx={{ mb: 1, display: "block" }}>
                      多行文本
                    </FormLabel>
                    <OutlinedInput
                      placeholder="多行文本输入"
                      multiline
                      rows={3}
                      fullWidth
                    />
                  </Box>

                  <Box>
                    <FormLabel sx={{ mb: 1, display: "block" }}>
                      禁用状态
                    </FormLabel>
                    <OutlinedInput
                      placeholder="禁用的输入框"
                      disabled
                      fullWidth
                      size="small"
                    />
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            {/* 选择控件 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  选择控件
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      开关 (Switch)
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      <FormControlLabel
                        control={
                          <Switch
                            checked={switchChecked}
                            onChange={(e) => setSwitchChecked(e.target.checked)}
                          />
                        }
                        label="开关控件"
                      />
                      <FormControlLabel
                        control={<Switch defaultChecked />}
                        label="默认开启"
                      />
                      <FormControlLabel
                        control={<Switch disabled />}
                        label="禁用状态"
                      />
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      复选框 (Checkbox)
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      <FormControlLabel
                        control={<Checkbox defaultChecked />}
                        label="选中"
                      />
                      <FormControlLabel
                        control={<Checkbox />}
                        label="未选中"
                      />
                      <FormControlLabel
                        control={<Checkbox indeterminate />}
                        label="不确定"
                      />
                      <FormControlLabel
                        control={<Checkbox disabled />}
                        label="禁用"
                      />
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      单选框 (Radio)
                    </Typography>
                    <RadioGroup
                      value={radioValue}
                      onChange={(e) => setRadioValue(e.target.value)}
                    >
                      <FormControlLabel value="option1" control={<Radio />} label="选项 1" />
                      <FormControlLabel value="option2" control={<Radio />} label="选项 2" />
                      <FormControlLabel value="option3" control={<Radio />} label="选项 3" />
                      <FormControlLabel value="disabled" control={<Radio />} label="禁用选项" disabled />
                    </RadioGroup>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            {/* 滑块和评分 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  滑块和评分
                </Typography>
                <Stack spacing={4}>
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      滑块 (Slider)
                    </Typography>
                    <Box sx={{ px: 2 }}>
                      <Typography gutterBottom>值: {sliderValue}</Typography>
                      <Slider
                        value={sliderValue}
                        onChange={(e, value) => setSliderValue(value as number)}
                        valueLabelDisplay="auto"
                        min={0}
                        max={100}
                      />
                    </Box>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      评分 (Rating)
                    </Typography>
                    <Stack spacing={2}>
                      <Box>
                        <Typography component="legend">可控评分</Typography>
                        <Rating
                          value={ratingValue}
                          onChange={(e, value) => setRatingValue(value)}
                        />
                      </Box>
                      <Box>
                        <Typography component="legend">只读评分</Typography>
                        <Rating value={4} readOnly />
                      </Box>
                      <Box>
                        <Typography component="legend">半星评分</Typography>
                        <Rating value={2.5} precision={0.5} />
                      </Box>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </TabPanel>

        {/* 反馈组件面板 */}
        <TabPanel value={tabValue} index={2}>
          <Stack spacing={4}>
            {/* 提示组件 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  警告提示 (Alert)
                </Typography>
                <Stack spacing={2}>
                  <Alert severity="success">
                    <AlertTitle>成功</AlertTitle>
                    这是一个成功提示信息。
                  </Alert>
                  <Alert severity="info">
                    <AlertTitle>信息</AlertTitle>
                    这是一个信息提示。
                  </Alert>
                  <Alert severity="warning">
                    <AlertTitle>警告</AlertTitle>
                    这是一个警告信息。
                  </Alert>
                  <Alert severity="error">
                    <AlertTitle>错误</AlertTitle>
                    这是一个错误信息。
                  </Alert>
                  <Alert variant="outlined" severity="info">
                    边框样式的信息提示
                  </Alert>
                  <Alert variant="filled" severity="success">
                    填充样式的成功提示
                  </Alert>
                </Stack>
              </CardContent>
            </Card>

            {/* 进度指示器 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  进度指示器 (Progress)
                </Typography>
                <Stack spacing={4}>
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      线性进度条
                    </Typography>
                    <Stack spacing={2}>
                      <Box>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          确定进度: {progress}%
                        </Typography>
                        <LinearProgress variant="determinate" value={progress} />
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          不确定进度
                        </Typography>
                        <LinearProgress />
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          缓冲进度
                        </Typography>
                        <LinearProgress variant="buffer" value={60} valueBuffer={80} />
                      </Box>
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      圆形进度器
                    </Typography>
                    <Stack direction="row" spacing={3} alignItems="center">
                      <CircularProgress />
                      <CircularProgress color="secondary" />
                      <CircularProgress variant="determinate" value={75} />
                      <Box position="relative" display="inline-flex">
                        <CircularProgress variant="determinate" value={progress} />
                        <Box
                          position="absolute"
                          top={0}
                          left={0}
                          bottom={0}
                          right={0}
                          display="flex"
                          alignItems="center"
                          justifyContent="center"
                        >
                          <Typography variant="caption" component="div" color="text.secondary">
                            {`${Math.round(progress)}%`}
                          </Typography>
                        </Box>
                      </Box>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            {/* 工具提示和徽章 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  工具提示和徽章
                </Typography>
                <Stack spacing={4}>
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      工具提示 (Tooltip)
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      <Tooltip title="这是一个提示">
                        <Button>悬停查看提示</Button>
                      </Tooltip>
                      <Tooltip title="点击按钮" placement="top">
                        <Button variant="outlined">顶部提示</Button>
                      </Tooltip>
                      <Tooltip title="右侧提示" placement="right">
                        <Button variant="contained">右侧</Button>
                      </Tooltip>
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      徽章 (Badge)
                    </Typography>
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Badge badgeContent={4} color="primary">
                        <NotificationsIcon />
                      </Badge>
                      <Badge badgeContent={100} color="secondary">
                        <NotificationsIcon />
                      </Badge>
                      <Badge variant="dot" color="error">
                        <NotificationsIcon />
                      </Badge>
                      <Badge badgeContent="New" color="primary">
                        <Typography>消息</Typography>
                      </Badge>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </TabPanel>

        {/* 导航组件面板 */}
        <TabPanel value={tabValue} index={3}>
          <Stack spacing={4}>
            {/* 手风琴 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  手风琴 (Accordion)
                </Typography>
                <Box>
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>展开面板 1</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>
                        这是第一个展开面板的内容。您可以在这里放置任何内容，
                        包括文本、图片、表单等。
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                  
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>展开面板 2</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>
                        第二个面板可以包含更复杂的内容结构。
                      </Typography>
                      <Box sx={{ mt: 2 }}>
                        <Button variant="outlined" size="small">
                          操作按钮
                        </Button>
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                  
                  <Accordion disabled>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>禁用的面板</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>
                        这个面板被禁用了，无法展开。
                      </Typography>
                    </AccordionDetails>
                  </Accordion>
                </Box>
              </CardContent>
            </Card>

            {/* 图标按钮 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  图标按钮 (IconButton)
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Typography variant="h6" gutterBottom>
                      基础图标按钮
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <IconButton>
                        <HomeIcon />
                      </IconButton>
                      <IconButton color="primary">
                        <SettingsIcon />
                      </IconButton>
                      <IconButton color="secondary">
                        <FavoriteIcon />
                      </IconButton>
                      <IconButton disabled>
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      不同尺寸
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <IconButton size="small">
                        <StarIcon fontSize="small" />
                      </IconButton>
                      <IconButton size="medium">
                        <StarIcon fontSize="medium" />
                      </IconButton>
                      <IconButton size="large">
                        <StarIcon fontSize="large" />
                      </IconButton>
                    </Stack>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      带背景的图标按钮
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <IconButton
                        sx={{
                          bgcolor: "primary.main",
                          color: "white",
                          "&:hover": { bgcolor: "primary.dark" },
                        }}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        sx={{
                          bgcolor: "secondary.main",
                          color: "white",
                          "&:hover": { bgcolor: "secondary.dark" },
                        }}
                      >
                        <ShareIcon />
                      </IconButton>
                      <IconButton
                        sx={{
                          bgcolor: "error.main",
                          color: "white",
                          "&:hover": { bgcolor: "error.dark" },
                        }}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            {/* 分割线 */}
            <Card variant="outlined">
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  分割线 (Divider)
                </Typography>
                <Stack spacing={3}>
                  <Box>
                    <Typography variant="body1">内容上方</Typography>
                    <Divider sx={{ my: 2 }} />
                    <Typography variant="body1">内容下方</Typography>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      带文字的分割线
                    </Typography>
                    <Divider>中间文字</Divider>
                  </Box>

                  <Box>
                    <Typography variant="h6" gutterBottom>
                      垂直分割线
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Typography>左侧内容</Typography>
                      <Divider orientation="vertical" flexItem />
                      <Typography>右侧内容</Typography>
                    </Stack>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </TabPanel>
      </Card>

      {/* 使用指南 */}
      <Card>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            使用指南
          </Typography>
          <Typography variant="body1" sx={{ mb: 3 }}>
            以上展示了 MUI v7 的主要组件。项目中请严格按照以下规范使用：
          </Typography>
          
          <Stack spacing={2}>
            <Alert severity="info">
              <strong>Grid 布局：</strong> 使用 <code>size=&#123;&#123; xs: 12, md: 6 &#125;&#125;</code> 语法，避免使用旧版的 item 属性
            </Alert>
            
            <Alert severity="warning">
              <strong>文本输入：</strong> 优先使用 <code>OutlinedInput</code>，禁止使用 <code>TextField</code>
            </Alert>
            
            <Alert severity="success">
              <strong>样式规范：</strong> 使用 <code>sx</code> 属性和主题变量，避免硬编码颜色值
            </Alert>
            
            <Alert severity="error">
              <strong>TypeScript：</strong> 严格禁止使用 <code>any</code> 类型，使用 <code>unknown</code> 替代
            </Alert>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}