import {
  Pagination,
  Stack,
  Button,
  Typography,
  OutlinedInput,
} from "@mui/material";
import React, { useState, useEffect } from "react";
import Select from "@/components/select";
import Toast from "@/components/toast";

const defaultPageSizeData = [
  {
    label: "10条/页",
    value: 10,
  },
  {
    label: "20条/页",
    value: 20,
  },
  {
    label: "50条/页",
    value: 50,
  },
  {
    label: "100条/页",
    value: 100,
  },
];

const CustomizedPagination: React.FC<any> = (props) => {
  const {
    total = 100,
    page,
    pageSize = 10,
    sx = {},
    onClickJumpTo = (num: number) => {},
    onPageChange,
    onPageSizeChange,
  } = props;
  const [rowsPerPage, setRowsPerPage] = useState<any>(10);
  const [jumpNumber, setJumpNumber] = useState<number | null | string>(1);

  // 下一页，上一页
  const handleChange = (event: unknown, newPage: number) => {
    setJumpNumber(newPage);
    onPageChange && onPageChange(newPage);
  };

  const handleRowPerPageChange = (value: any) => {
    setRowsPerPage(value);
    onPageSizeChange && onPageSizeChange(value);
  };

  const handleJumpNumberChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    let newPage = Number(event.target.value);
    if (newPage > totalPage) {
      newPage = totalPage;
    }
    setJumpNumber(newPage);
  };

  const handleJumpTo = () => {
    if (!jumpNumber) {
      setJumpNumber(1);
      onClickJumpTo(Number(1));
      return;
    }
    if (jumpNumber && Number(jumpNumber) > totalPage) {
      Toast.warning("请输入正确的页码");
      return;
    }
    if (jumpNumber || jumpNumber === 0) {
      onClickJumpTo(Number(jumpNumber));
    }
  };

  const totalPage = Math.ceil(total / rowsPerPage);

  useEffect(() => {
    if (page) {
      setJumpNumber(page);
    }
  }, [page]);

  useEffect(() => {
    setRowsPerPage(pageSize);
  }, [pageSize]);

  return (
    <Stack
      direction="row"
      sx={{
        justifyContent: "space-between",
        height: "3.5rem",
        alignItems: "center",
        ...sx,
      }}
      className="flex-shrink-0"
    >
      <Stack direction="row" alignItems="center" spacing={1}>
        <Typography variant="h6"> 共{total}条</Typography>
        <Select
          defaultValue={10}
          disablePortal={true}
          disableclearable={true}
          options={defaultPageSizeData}
          value={rowsPerPage}
          onChange={handleRowPerPageChange}
          sx={{
            width: "7rem",
          }}
        />
      </Stack>
      <Stack
        direction="row"
        sx={{
          alignItems: "center",
        }}
      >
        <Pagination
          onChange={handleChange}
          page={page}
          count={totalPage}
          // variant="outlined"
          sx={{
            flexShrink: 0,
          }}
        />
        <OutlinedInput
          onChange={handleJumpNumberChange}
          sx={{
            width: "4.5rem",
            marginLeft: "1.5rem",
          }}
          value={jumpNumber ? jumpNumber : ""}
        />
        <Typography
          variant="h6"
          sx={{
            marginLeft: "8px",
          }}
        >
          /{totalPage}
        </Typography>
        <Button
          variant="outlined"
          onClick={handleJumpTo}
          sx={{
            marginLeft: "24px",
          }}
        >
          跳转
        </Button>
      </Stack>
    </Stack>
  );
};

export default CustomizedPagination;
