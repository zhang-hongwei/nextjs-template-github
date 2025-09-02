"use client";
import React from "react";
import { Box, Button } from "@mui/material";

type Option = { num: number; label: string };

type GridSwitcherProps = {
  grid: number;
  onChange: (n: number) => void;
  options?: Option[];
};

const defaultOptions: Option[] = [
  { num: 1, label: "一画面" },
  { num: 4, label: "四画面" },
  { num: 9, label: "九画面" },
  { num: 16, label: "十六画面" },
];

const GridSwitcher: React.FC<GridSwitcherProps | any> = ({
  grid,
  onChange,
  options = defaultOptions,
}) => {
  return (
    <Box sx={{ mb: 2, display: "flex", gap: 1 }}>
      {options.map(({ num, label }: any) => (
        <Button
          key={num}
          variant={grid === num ? "contained" : "outlined"}
          color="primary"
          size="small"
          onClick={() => onChange(num)}
          sx={{ minWidth: 88, borderRadius: 1, textTransform: "none" }}
        >
          {label}
        </Button>
      ))}
    </Box>
  );
};

export default GridSwitcher;
