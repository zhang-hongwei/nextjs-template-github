import { Box, styled } from "@mui/material";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  ColumnDef,
} from "@tanstack/react-table";
import { useMemo } from "react";
import { BASE_PATH } from "@/const";

// 表格样式组件
const TableContainer = styled(Box)(() => ({
  width: "100%",
  overflowX: "auto",
  overflowY: "hidden",
}));

const TableHeader = styled(Box, {
  shouldForwardProp: (prop) => prop !== "gridTemplate",
})<{ gridTemplate?: string }>(({ gridTemplate }) => ({
  background: "rgba(0, 88, 178, 0.1)",
  display: "grid",
  gridTemplateColumns: gridTemplate || "1fr",
  height: "30px",
  overflow: "hidden",
  minWidth: "fit-content",
}));

const TableHeaderCell = styled(Box)(() => ({
  color: "rgba(255, 255, 255, 1)",
  fontSize: "12px",
  height: "100%",
  fontWeight: 500,
  lineHeight: "30px",
  "&:first-child": {
    backgroundImage: `url(${BASE_PATH}/tableHeaderBgLeft.png)`,
    backgroundSize: "10px 30px",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "left center",
    paddingLeft: "16px",
  },
  "&:last-child": {
    borderRight: "none",
    backgroundImage: `url(${BASE_PATH}/tableHeaderBgRight.png)`,
    backgroundSize: "10px 30px",
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right center",
    // transform: "scaleX(-1)",
  },
}));

const TableRow = styled(Box, {
  shouldForwardProp: (prop) => prop !== "gridTemplate",
})<{ gridTemplate?: string }>(({ gridTemplate }) => ({
  position: "relative",
  display: "grid",
  gridTemplateColumns: gridTemplate || "1fr",
  height: "38px",
  borderBottom: "1px solid rgba(0, 212, 255, 0.2)",
  minWidth: "fit-content",
  "&:hover": {
    background: "rgba(0, 212, 255, 0.05)",
  },
  "&:last-child": {
    borderBottom: "none",
  },
  "&::before": {
    content: '""',
    position: "absolute",
    left: 0,
    bottom: "-1px",
    width: "16px",
    height: "1px",
    backgroundColor: "#0A8AC7",
  },
  "&::after": {
    content: '""',
    position: "absolute",
    right: 0,
    bottom: "-1px",
    width: "16px",
    height: "1px",
    backgroundColor: "#0A8AC7",
  },
}));

const TableCell = styled(Box)(() => ({
  color: "rgba(255,255,255,0.7)",
  fontSize: "12px",
  height: "100%",
  lineHeight: "38px",
  "&:last-child": {
    borderRight: "none",
  },
  "&:first-child": {
    paddingLeft: "16px",
  },
}));

export interface TableColumn<T> {
  id: string;
  header: string;
  accessorKey: keyof T;
  width?: string;
  cell?: (value: any, row: T) => React.ReactNode;
}

interface TableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
}

const Table = <T extends Record<string, any>>({
  data,
  columns,
}: TableProps<T>) => {
  // 转换列定义为 TanStack Table 格式
  const tableColumns = useMemo<ColumnDef<T, any>[]>(() => {
    return columns.map((col) => ({
      id: col.id,
      accessorKey: col.accessorKey,
      header: col.header,
      cell: col.cell
        ? (info: any) => col.cell!(info.getValue(), info.row.original)
        : (info: any) => info.getValue(),
    }));
  }, [columns]);

  // 创建 grid 模板字符串
  const gridTemplate = useMemo(() => {
    return columns
      .map((col, index) => {
        // 最后一列使用 1fr 撑满剩余空间
        if (index === columns.length - 1) {
          return col?.width || "1fr";
        }
        return col?.width || "200px";
      })
      .join(" ");
  }, [columns]);

  // 创建表格实例
  const table = useReactTable({
    data,
    columns: tableColumns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <Box
      sx={{
        overflow: "auto",
        width: "100%",
      }}
    >
      <TableContainer
        sx={{
          width: "auto",
        }}
      >
        {/* 表头 */}
        <TableHeader gridTemplate={gridTemplate}>
          {table
            .getHeaderGroups()
            .map((headerGroup) =>
              headerGroup.headers.map((header) => (
                <TableHeaderCell key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </TableHeaderCell>
              ))
            )}
        </TableHeader>

        {/* 表格内容 */}
        <Box>
          {table.getRowModel().rows.map((row) => (
            <TableRow key={row.id} gridTemplate={gridTemplate}>
              {row.getVisibleCells().map((cell) => (
                <TableCell key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </Box>
      </TableContainer>
    </Box>
  );
};

export default Table;
