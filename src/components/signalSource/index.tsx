import * as React from "react";
import {
  Box,
  Stack,
  Typography,
  Checkbox,
  Popper,
  ClickAwayListener,
} from "@mui/material";

import { styled } from "@mui/material/styles";
import FormControlLabel from "@mui/material/FormControlLabel";

import Tree from "@/components/tree";
import { ArrowDown } from "@/components/icons";
import StatusDot from "@/components/StatusDot";
import Popover from "@/components/popover";

const mockTreeData = [
  {
    id: "1",
    name: "项目根目录",
    children: [
      {
        id: "1-1",
        name: "src",
        children: [
          { id: "1-1-1", name: "components" },
          { id: "1-1-2", name: "pages" },
          { id: "1-1-3", name: "utils" },
        ],
      },
      {
        id: "1-2",
        name: "public",
        children: [
          { id: "1-2-1", name: "images" },
          { id: "1-2-2", name: "icons" },
        ],
      },
      { id: "1-3", name: "package.json" },
      { id: "1-4", name: "README.md" },
    ],
  },
];

const StyledPopper = styled(Popper)(({ theme }) => ({
  zIndex: theme.zIndex.modal,
}));

const SignalSource = () => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleClickToggle = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl((prev) => (prev ? null : event.currentTarget));
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  const handleMove = (data: any) => {
    console.log("Tree moved:", data);
  };

  const handleCreate = (data: any) => {
    console.log("Tree create:", data);
  };

  const handleDelete = (data: any) => {
    console.log("Tree delete:", data);
  };

  const handleRename = (data: any) => {
    console.log("Tree rename:", data);
  };

  const handleSelected = (nodes: any) => {
    console.log("Tree selected:", nodes);
  };

  return (
    <Box>
      <Popover
        content={
          <Box
            sx={{
              width: "337px",
              height: "471px",
              background:
                "linear-gradient( 270deg, rgba(3,18,31,0) 0%, rgba(3,19,31,0.6) 100%), rgba(0,7,13,0.8)",
              borderRadius: "6px",
              border: "1px solid",
              borderImage:
                "linear-gradient(179deg, rgba(0, 106, 255, 0.13), rgba(54, 93, 222, 0.5)) 1 1",
              backdropFilter: "blur(3px)",
              boxShadow: 3,
            }}
          >
            <Box
              height={"2rem"}
              sx={{
                border: "1px solid rgba(0,164,255,0.1)",
              }}
            >
              <Typography
                sx={{
                  height: "19px",
                  fontFamily: "PingFangSC, PingFang SC",
                  fontWeight: 400,
                  fontSize: "14px",
                  color: "#FFFFFF",
                  lineHeight: "19px",
                  textShadow: "0px 0px 6px rgba(30,172,255,0.5)",
                  textAlign: "left",
                  fontStyle: "normal",
                }}
              >
                视频信号
              </Typography>
            </Box>
            <Stack
              direction={"row"}
              justifyContent={"space-between"}
              height={"2.125rem"}
              sx={{
                border: "1px solid rgba(0,164,255,0.1)",
              }}
            >
              <FormControlLabel
                control={<Checkbox defaultChecked />}
                label="只看在线"
              />

              <Stack
                direction={"row"}
                justifyContent={"space-between"}
                alignItems={"center"}
              >
                <StatusDot
                  label="在线"
                  colorToken="success.main"
                  sizeToken="sm"
                />
                <StatusDot
                  label="离线"
                  colorToken="error.main"
                  sizeToken="sm"
                />
                <StatusDot label="异常" colorToken="grey.400" sizeToken="sm" />
              </Stack>
            </Stack>
            <Tree
              data={mockTreeData}
              onMove={handleMove}
              onCreate={handleCreate}
              onDelete={handleDelete}
              onRename={handleRename}
              onSelected={handleSelected}
            />
          </Box>
        }
      >
        <Stack
          direction={"row"}
          justifyContent={"space-between"}
          alignItems={"center"}
          px={".75rem"}
          width={"17.5rem"}
          sx={{
            width: "15.375rem",
            height: "2rem",
            background:
              "linear-gradient( 322deg, rgba(0,65,130,0.18) 0%, rgba(0,30,71,0.09) 100%), linear-gradient( 180deg, rgba(0,116,250,0.2) 0%, rgba(1,55,97,0.08) 53%, rgba(2,16,25,0.02) 99%, rgba(2,6,6,0.01) 100%), rgba(5,11,21,0.7)",
            borderRadius: ".25rem",
            // border: ".0625rem solid rgba(0,140,250,0.5)",
            cursor: "pointer",
            border: "1px solid #155084",
            transition: "border 0.3s ease",
            "&:hover": {
              border: "1px solid rgba(43, 117, 182, 1)",
              "> .MuiTypography-root": {
                color: "rgba(43, 117, 182, 1)",
              },
            },
          }}
          onClick={handleClickToggle}
          role="button"
          aria-haspopup="true"
          aria-expanded={open ? "true" : "false"}
        >
          <Typography
            sx={{
              fontSize: "14px",
              color: "rgba(88,170,255,0.6)",
            }}
          >
            信号源
          </Typography>
          <ArrowDown
            sx={{
              fontSize: "1.25rem",
              color: "rgba(43, 117, 182, 1)",
            }}
          />
        </Stack>
      </Popover>
    </Box>
  );
};

export default SignalSource;
