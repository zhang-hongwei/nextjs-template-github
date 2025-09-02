import React, { memo, useCallback, useMemo } from "react";
import { CustomizedPaginationProps } from "../types";
import OriginalPagination from "./pagination";

function OptimizedPagination(props: CustomizedPaginationProps | any) {
  const {
    total = 0,
    page = 1,
    pageSize = 10,
    onClickJumpTo,
    onPageChange,
    onPageSizeChange,
    sx,
  } = props;

  // 优化跳转处理
  const handleJumpTo = useCallback(
    (pageNumber: number) => {
      onClickJumpTo?.(pageNumber);
    },
    [onClickJumpTo]
  );

  // 优化页面改变处理
  const handlePageChange = useCallback(
    (event: unknown, newPage: any) => {
      onPageChange?.(event, newPage);
    },
    [onPageChange]
  );

  // 优化页面大小改变处理
  const handlePageSizeChange = useCallback(
    (newPageSize: number) => {
      onPageSizeChange?.(newPageSize);
    },
    [onPageSizeChange]
  );

  // 计算分页相关数据
  const paginationData = useMemo(
    () => ({
      totalPages: Math.ceil(total / pageSize),
      startItem: (page - 1) * pageSize + 1,
      endItem: Math.min(page * pageSize, total),
      hasNextPage: page < Math.ceil(total / pageSize),
      hasPrevPage: page > 1,
    }),
    [total, page, pageSize]
  );

  // 如果没有数据，不渲染分页
  if (total === 0) {
    return null;
  }

  return (
    <OriginalPagination
      total={total}
      page={page}
      pageSize={pageSize}
      onClickJumpTo={handleJumpTo}
      onPageChange={handlePageChange}
      onPageSizeChange={handlePageSizeChange}
      sx={sx}
      // 传递计算好的数据
      {...paginationData}
    />
  );
}

// 使用React.memo优化
export default memo(OptimizedPagination, (prevProps, nextProps) => {
  return (
    prevProps.total === nextProps.total &&
    prevProps.page === nextProps.page &&
    prevProps.pageSize === nextProps.pageSize &&
    prevProps.onClickJumpTo === nextProps.onClickJumpTo &&
    prevProps.onPageChange === nextProps.onPageChange &&
    prevProps.onPageSizeChange === nextProps.onPageSizeChange &&
    prevProps.sx === nextProps.sx
  );
}) as React.FC<CustomizedPaginationProps>;
