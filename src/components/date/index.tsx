import { DayPicker } from "react-day-picker";
import { zhCN } from "date-fns/locale";
import { format } from "date-fns";
import { useState } from "react";
import Popover from "../popover";
import { OutlinedInput, Box, Button, Stack } from "@mui/material";
import Panel from "@/components/screen/panel";
import { Calendar } from "@/components/icons";

const DatePicker = () => {
  const [selected, setSelected] = useState<Date>();

  const handleToday = () => {
    setSelected(new Date());
  };

  const handleConfirm = () => {
    // 确定选择，可以添加回调处理
    console.log("Selected date:", selected);
  };

  const formatDateRange = () => {
    if (selected) {
      return `${format(selected, "yyyy/MM/dd", { locale: zhCN })} - ${format(
        selected,
        "yyyy/MM/dd",
        { locale: zhCN }
      )}`;
    }
    return "2019/07/09 - 2019/07/09"; // 默认显示
  };

  return (
    <Popover
      borderRadius="0"
      content={
        <Panel
          borderRadius="0"
          width="300"
          height="360"
          background="rgb(4, 20, 30)"
          padding="0"
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
            }}
          >
            <DayPicker
              mode="single"
              selected={selected}
              onSelect={setSelected}
              locale={zhCN}
              captionLayout="label"
              showOutsideDays={false}
              fixedWeeks={false}
              hideWeekdays={false}
              weekStartsOn={1}
              navLayout="around"
              labels={{
                labelMonthDropdown: () => "选择月份",
                labelYearDropdown: () => "选择年份",
                labelNext: () => "下个月",
                labelPrevious: () => "上个月",
                labelDayButton: (date, { today, selected }) => {
                  let label = format(date, "PPP", { locale: zhCN });
                  if (today) label = `今天，${label}`;
                  if (selected) label = `${label}，已选择`;
                  return label;
                },
              }}
              styles={{
                root: {
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  width: "100%",
                },
              }}
              footer={
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                    alignItems: "center",
                  }}
                >
                  <Box
                    sx={{
                      flex: 1,
                      fontSize: ".75rem",
                      color: "rgba(255,255,255,0.8)",
                    }}
                  >
                    {formatDateRange()}
                  </Box>
                  <Button
                    size="small"
                    onClick={handleToday}
                    variant="outlined"
                    sx={{
                      width: "6rem",
                      height: "2rem",
                      fontSize: ".875rem",
                      color: "rgba(255,255,255,0.8)",
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: ".125rem",
                    }}
                  >
                    今天
                  </Button>
                  <Button
                    size="small"
                    onClick={handleConfirm}
                    variant="contained"
                    sx={{
                      width: "96px",
                      height: "32px",
                      fontSize: "14px",
                      color: "#ffffff",
                      borderRadius: ".125rem",
                    }}
                  >
                    确定
                  </Button>
                </Stack>
              }
            />
          </Box>
        </Panel>
      }
    >
      <OutlinedInput
        sx={{
          height: "1.75rem",
          width: "11.875rem",
          "> .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(0,103,250,0.4) !important",
            background:
              "linear-gradient( 322deg, rgba(0,33,130,0.18) 0%, rgba(0,20,71,0.09) 100%), linear-gradient( 180deg, rgba(0,115,250,0.2) 0%, rgba(1,45,97,0.08) 54%, rgba(2,13,25,0.02) 100%, rgba(2,6,6,0.01) 100%), rgba(12,5,21,0.8)",
          },
        }}
        endAdornment={
          <Calendar
            sx={{
              color: "#00ABFF",
            }}
          />
        }
      />
    </Popover>
  );
};

export default DatePicker;
