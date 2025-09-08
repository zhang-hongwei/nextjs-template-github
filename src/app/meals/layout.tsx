"use client";

import { Box, Paper, BottomNavigation, BottomNavigationAction } from "@mui/material";
import { Home, CameraAlt, CalendarMonth, BarChart, Person } from "@mui/icons-material";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const navigationItems = [
  { label: "时间轴", value: "/meals", icon: Home },
  { label: "记录", value: "/meals/record", icon: CameraAlt },
  { label: "日历", value: "/meals/calendar", icon: CalendarMonth },
  { label: "统计", value: "/meals/stats", icon: BarChart },
  { label: "我的", value: "/meals/profile", icon: Person },
];

export default function MealsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [value, setValue] = useState(pathname);

  useEffect(() => {
    setValue(pathname);
  }, [pathname]);

  const handleNavigationChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
    router.push(newValue);
  };

  return (
    <Box sx={{ pb: 7, minHeight: "100vh", backgroundColor: "background.default" }}>
      {children}
      <Paper
        sx={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1200,
        }}
        elevation={3}
      >
        <BottomNavigation
          value={value}
          onChange={handleNavigationChange}
          showLabels
        >
          {navigationItems.map((item) => (
            <BottomNavigationAction
              key={item.value}
              label={item.label}
              value={item.value}
              icon={<item.icon />}
            />
          ))}
        </BottomNavigation>
      </Paper>
    </Box>
  );
}