import React from "react";
import { Grid, Button } from "@mui/material";
import { Expand } from "@/components/icons";
import { SEARCH_CONSTANTS } from "../constants";

interface ActionButtonsProps {
  onReset: () => void;
  onToggleCollapse: () => void;
  collapsed: boolean;
  showCollapseButton: boolean;
  fieldsCount: number;
  fieldsPerRow: number;
}

export function ActionButtons({
  onReset,
  onToggleCollapse,
  collapsed,
  showCollapseButton,
  fieldsCount,
  fieldsPerRow,
}: ActionButtonsProps) {
  // 计算 ActionButtons 的宽度
  const calculateButtonWidth = () => {
    // 显示的字段数量（折叠时最多4个）
    const visibleFieldsCount = collapsed
      ? Math.min(fieldsCount, 4)
      : fieldsCount;

    // 根据字段数量确定每个字段的宽度
    let fieldWidth: number;
    if (visibleFieldsCount < 5) {
      fieldWidth = 2; // 字段数量 < 5，每个字段宽度2
    } else {
      fieldWidth = 3; // 字段数量 >= 5，每个字段宽度3
    }

    // 计算按钮宽度
    const usedColumns = visibleFieldsCount * fieldWidth;
    const buttonWidth = Math.abs(12 - usedColumns);

    // 确保按钮至少有最小宽度
    return Math.max(buttonWidth, 2);
  };

  const buttonGridSize = calculateButtonWidth();

  return (
    <Grid
      size={buttonGridSize}
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Button variant="contained" type="submit">
        查询
      </Button>
      <Button variant="outlined" onClick={onReset}>
        重置
      </Button>
      {showCollapseButton && (
        <Expand
          sx={{
            width: SEARCH_CONSTANTS.EXPAND_ICON_SIZE,
            height: SEARCH_CONSTANTS.EXPAND_ICON_SIZE,
            cursor: "pointer",
            transform: collapsed ? "rotate(0deg)" : "rotate(180deg)",
            transition: `transform ${SEARCH_CONSTANTS.TRANSITION_DURATION}`,
          }}
          onClick={onToggleCollapse}
        />
      )}
    </Grid>
  );
}
