"use client";

import Link from "next/link";
import { Box, Container, Typography, Card, CardContent, Button, Stack } from "@mui/material";
import TimelineIcon from "@mui/icons-material/Timeline";

export default function Home() {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Stack spacing={4} alignItems="center">
        <Typography variant="h2" component="h1" textAlign="center">
          Next.js Template
        </Typography>
        
        <Typography variant="h5" color="text.secondary" textAlign="center">
          功能展示页面
        </Typography>

        <Box sx={{ width: '100%', maxWidth: 400 }}>
          <Card elevation={2}>
            <CardContent sx={{ p: 3 }}>
              <Stack spacing={2} alignItems="center">
                <TimelineIcon color="primary" sx={{ fontSize: 48 }} />
                <Typography variant="h6" textAlign="center">
                  时间线管理
                </Typography>
                <Typography variant="body2" color="text.secondary" textAlign="center">
                  基于 vis-timeline 的交互式时间线，支持增删改查操作
                </Typography>
                <Button
                  component={Link}
                  href="/timeline"
                  variant="contained"
                  size="large"
                  startIcon={<TimelineIcon />}
                  sx={{ mt: 2 }}
                >
                  查看时间线
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Stack>
    </Container>
  );
}
