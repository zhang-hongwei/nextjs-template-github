export const style = {
  overflow: "unset",
  borderCollapse: "separate",
  ["table.ping-right > thead > tr > &::after, table.ping-right > tbody > tr > &::after"]: {
      boxShadow: "inset -15px 0 8px -8px rgba(5, 5, 5, 0.06)",
  },
  "&::after": {
    // boxShadow: "inset -15px 0 8px -8px rgba(5, 5, 5, 0.06)",
    position: "absolute",
    top: 0,
    left: 0,
    width: "30px",
    height: "100%",
    display: "block",
    transform: " translateX(-100%)",
    content: "''",
    pointerEvents: "none",
    transition: "box-shadow 0.3",
  },
};

export const style1 = {
  overflow: "unset",
  borderCollapse: "separate",
  ["table.ping-left > thead > tr > &::after, table.ping-left > tbody > tr > &::after"]: {
      boxShadow: "inset 15px -1px 8px -8px rgba(5, 5, 5, 0.06)",
  },
  "&::after": {
    // boxShadow: "inset 15px -1px 8px -8px rgba(5, 5, 5, 0.06)",
    position: "absolute",
    top: 0,
    right: 0,
    width: "30px",
    height: "100%",
    display: "block",
    transform: " translateX(100%)",
    content: "''",
    pointerEvents: "none",
    bottom: "1px solid red",
    // transform: translateX(-100%);
    transition: "box-shadow 0.3",
    // content: "";
  },
};

export const parseHeaderRows = (rootColumns: any) => {

  const rows: any = [];

  function fillRowCells(
    columns: any,
    colIndex: number,
    rowIndex: number = 0
  ): number[] {
    // Init rows
    rows[rowIndex] = rows[rowIndex] || [];

    let currentColIndex = colIndex;
    const colSpans: number[] = columns.filter(Boolean).map((column: any) => {
      const cell: any = {
        key: column.key,
        className: column.className || "",
        // children: column.title ,
        title: column.title,
        colStart: currentColIndex,
        column,
        ...column,
      };

      let colSpan: number = 1;

      const subColumns = column.children;
      if (subColumns && subColumns.length > 0) {
        colSpan = fillRowCells(
          subColumns,
          currentColIndex,
          rowIndex + 1
        ).reduce((total, count) => total + count, 0);
        cell.hasSubColumns = true;
      }

      if ("colSpan" in column) {
        ({ colSpan } = column);
      }

      if ("rowSpan" in column) {
        cell.rowSpan = column.rowSpan;
      }

      cell.colSpan = colSpan;

      cell.colEnd = cell.colStart + colSpan - 1;
      rows[rowIndex].push(cell);

      currentColIndex += colSpan;

      return colSpan;
    });

    return colSpans;
  }

  // Generate `rows` cell data
  fillRowCells(rootColumns, 0);

  // Handle `rowSpan`
  const rowCount = rows.length;
  for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
    rows[rowIndex].forEach((cell: any) => {
      if (!("rowSpan" in cell) && !cell.hasSubColumns) {
        // eslint-disable-next-line no-param-reassign
        cell.rowSpan = rowCount - rowIndex;
      }
    });
  }

  return rows;
};
