import React, { memo, useMemo } from "react";
import { Box } from "@mui/material";
import DigitalNumber from "./digitalNumber";

type SplitDigitalDisplayProps = {
  /** 要显示的数字值 */
  value: string | number;
  /** 两个数字之间的间距 */
  gap?: string | number;
  /** 单个数字组件的宽度 */
  digitWidth?: string | number;
  /** 单个数字组件的高度 */
  digitHeight?: string | number;
  /** 边框类型 */
  borderType?: "solid" | "dashed";
};

const SplitDigitalDisplay: React.FC<SplitDigitalDisplayProps> = memo(
  (props) => {
    const {
      value,
      digitWidth = "26px",
      digitHeight = "35px",
      borderType = "dashed",
    } = props;

    // 将数字转换为字符串并拆分成每个字符
    const digits = useMemo(() => {
      const str = String(value).replace(/[^0-9]/g, ""); // 只保留数字
      return str.split(""); // 拆分成每个字符
    }, [value]);

    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          direction: "row",
        }}
      >
        {digits.map((digit, index) => (
          <DigitalNumber
            key={index}
            value={digit}
            width={digitWidth}
            height={digitHeight}
            borderType={borderType}
            borderColor="#0A72C7"
            textColor="#58E3FF"
            useBackgroundImage={true}
          />
        ))}
      </Box>
    );
  }
);

SplitDigitalDisplay.displayName = "SplitDigitalDisplay";

export default SplitDigitalDisplay;
