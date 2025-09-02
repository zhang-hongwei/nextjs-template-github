import { Stack, Box, Typography } from "@mui/material";
import {
  Setting1,
  Computer,
  HomeMessage,
  Notify,
  User,
  ArrowDownFilled,
} from "@/components/icons";
import Popover from "@/components/popover";
import Pannel from "./panel";
import AppBarMenu from "./AppBarMenu";
import { useState } from "react";
import UserInfo from "../userInfo";
import { useRouter } from "next/navigation";
import { BASE_PATH } from "@/const";

const items = [
  { key: "alarm", name: "审核1", path: "/constructionPlanReview" },
  { key: "inspection", name: "审核2", path: "/constructionPlanReview" },
  { key: "highrisk", name: "审核3", path: "/constructionPlanReview" },
];

const AppBar = () => {
  const [selected, setSelected] = useState<string | undefined>();
  const router = useRouter();

  const handleClick = (item: any) => {
    setSelected(item.key);
    router.push(item.path);
  };

  return (
    <Stack
      direction={"row"}
      justifyContent={"space-between"}
      alignItems={"center"}
      width={"auto"}
      height={"2rem"}
      spacing={"1rem"}
      sx={{
        backgroundImage: `url(${BASE_PATH}/appbarBg.png)`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
        borderRadius: "1rem",
        // border: ".0625rem solid red",
      }}
      px={"1.25rem"}
    >
      <Popover
        borderRadius={".125rem"}
        content={
          <AppBarMenu
            items={items}
            selected={selected}
            onSelect={handleClick}
            width={"7.125rem"}
            height={"9.5625rem"}
          />
        }
      >
        <Setting1 />
      </Popover>
      {/* 
      <Popover
        borderRadius={".125rem"}
        content={
          <AppBarMenu
            items={items}
            selected={selected}
            onSelect={handleClick}
            width={"7.125rem"}
            height={"9.5625rem"}
          />
        }
      >
        <Computer></Computer>
      </Popover>
      <Popover
        borderRadius={".125rem"}
        content={
          <AppBarMenu
            items={items}
            selected={selected}
            onSelect={handleClick}
            width={"7.125rem"}
            height={"9.5625rem"}
          />
        }
      >
        <Notify />
      </Popover> */}

      <Popover
        borderRadius={".125rem"}
        content={
          <Pannel width={"21.25rem"} height="auto" borderRadius={".625rem"}>
            <UserInfo></UserInfo>
          </Pannel>
        }
      >
        <Stack direction={"row"} spacing={".375rem"} alignItems={"center"}>
          <User sx={{ fontSize: ".875rem" }} />
          <Typography>admin</Typography>
          <ArrowDownFilled sx={{ fontSize: ".875rem" }}></ArrowDownFilled>
        </Stack>
      </Popover>
    </Stack>
  );
};

export default AppBar;
