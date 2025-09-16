import React from "react";
import { Paper, Typography } from "@mui/material";

export default function PageHeader() {
  return (
    <Paper sx={{ p: 4, mb: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center">
        GitHub 周报生成器
      </Typography>
      <Typography
        variant="subtitle1"
        align="center"
        color="textSecondary"
        sx={{ mb: 0 }}
      >
        轻松生成团队或个人的 GitHub 提交记录周报
      </Typography>
    </Paper>
  );
}