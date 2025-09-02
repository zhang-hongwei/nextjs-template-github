import { Box, Stack, Typography } from "@mui/material";
import { Setting } from "@/components/icons";
import InfoItem from "./InfoItem";
import { PlatformInfoProps, InfoItemProps } from "./types";
import Popover from "../popover";
import Panel from "../screen/panel";

const defaultData: InfoItemProps[] = [
  { label: "项目名称", value: "xxx项目名称" },
  { label: "上级单位", value: "市级公司名称" },
  {
    label: "项目状态",
    value: "施工中",
    color: "#00ff00",
  },
  { label: "项目经理", value: "张三" },
  { label: "监理人员", value: "李四、王五" },
  { label: "项目负责人", value: "李枫" },
  { label: "所处城市", value: "海口" },
  {
    label: "地址",
    value: "海口市工业大道中石化加油站",
  },
];

const PlatformInfo: React.FC<PlatformInfoProps> = ({
  title = "平台基本信息",
  data = defaultData,
  onSettingsClick,
}) => {
  return (
    <Box sx={{ padding: "1rem 1.25rem" }}>
      {/* 标题栏 */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        sx={{ mb: 2 }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: "bold",
            color: "rgba(62, 146, 255, 1)",
            "&:hover": {
              color: "rgba(82, 166, 255, 1)",
            },
          }}
        >
          {title}
        </Typography>

        <Setting
          onClick={onSettingsClick}
          sx={{
            color: "rgba(62, 146, 255, 1)",
            fontSize: "1.25rem",
            cursor: "pointer",
            "&:hover": {
              color: "rgba(82, 166, 255, 1)",
            },
          }}
        />
      </Stack>

      {/* 信息网格 */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 7.16rem)",
          rowGap: "1.25rem",
        }}
      >
        {data.map((item, index) => (
          <InfoItem
            key={index}
            label={item.label}
            value={item.value}
            color={item.color}
          />
        ))}
      </Box>
    </Box>
  );
};

export default PlatformInfo;
