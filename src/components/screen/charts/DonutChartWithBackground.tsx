import { Box } from "@mui/material";
import { DonutChart } from "@/components/charts";
import { BASE_PATH } from "@/const";

interface DonutChartWithBackgroundProps {
  data: Array<{ name: string; value: number; color: string }>;
  totalValue: number;
  centerSubText?: string;
  colors?: string[];
  backgroundImage?: string;
}

const DonutChartWithBackground = ({
  data,
  totalValue,
  centerSubText = "总数",
  colors = ["#00D4FF", "#FF6B6B"],
  backgroundImage = `${BASE_PATH}/chartBg1.png`,
}: DonutChartWithBackgroundProps) => {
  return (
    <Box
      width="7.1875rem"
      height="7.0625rem"
      marginRight="2.8125rem"
      sx={{
        // border: "1px solid red",
        flexShrink: 0,
        backgroundImage: `url(${BASE_PATH}${backgroundImage})`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }}
    >
      <DonutChart
        data={data}
        radius={["67%", "75%"]}
        showLabel={false}
        centerText={totalValue.toString()}
        centerSubText={centerSubText}
        colors={colors}
        theme="dark"
      />
    </Box>
  );
};

export default DonutChartWithBackground;
