import React from "react";
import { Typography } from "@mui/material";
import Pannel from "./panel";

type AppBarMenuProps = {
  items: string[];
  selected?: string;
  onSelect?: (key: string) => void;
  width?: string | number;
  height?: string | number;
};

const AppBarMenu: React.FC<AppBarMenuProps | any> = ({
  items,
  selected,
  onSelect,
  width,
  height,
}) => {
  const typographySx = (text: string) => ({
    textShadow: "0px 0px 6px rgba(30,172,255,0.5)",
    fontSize: "12px",
    textAlign: "left",
    padding: "2px",
    background:
      selected === text
        ? "linear-gradient(270deg, rgba(90, 180, 255, 0) 0%, #244d90 53%, rgba(0, 115, 255, 0) 100%)"
        : "none",
    color: "rgba(88,170,255,0.6)",
    paddingLeft: "12px",
    transition: "all 0.3s, color 0.3s",
    cursor: "pointer",
    "&:hover": {
      background:
        "linear-gradient(270deg, rgba(90, 180, 255, 0) 0%, #244d90 53%, rgba(0, 115, 255, 0) 100%)",
      color: "rgba(88,170,255,1)",
    },
  });

  return (
    <Pannel width={width} height={height}>
      {items.map((item: any) => (
        <Typography
          key={item.path}
          onClick={() => onSelect?.(item)}
          sx={typographySx(item.key)}
        >
          {item.name}
        </Typography>
      ))}
    </Pannel>
  );
};

export default AppBarMenu;
