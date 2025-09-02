import React, { ReactNode } from "react";
import {
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  IconButton,
} from "@mui/material";
import {
  TableView as FileExcelIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  ExpandMore as ExpandMoreIcon,
} from "@mui/icons-material";
import { useSnackbar } from "notistack";
import * as XLSX from "xlsx";

export interface ExcelColumnConfig {
  title: string;
  name: string;
  value?: any;
}

interface ExcelImportProps {
  columns: ExcelColumnConfig[];
  onImport?: (data: any[]) => void;
  children?: ReactNode;
  buttonText?: string;
  accept?: string;
  templateType?: "device" | "tool"; // 模板类型
}

const ExcelImport: React.FC<ExcelImportProps> = ({
  columns,
  onImport,
  children,
  buttonText = "Excel",
  accept = ".xlsx,.xls",
  templateType = "device",
}) => {
  const { enqueueSnackbar } = useSnackbar();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  // 下载模板
  const handleDownloadTemplate = () => {
    // 使用传入的columns配置生成模板头部
    const headers = columns.map((col) => col.title);

    const data = [headers];
    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();

    // 设置列宽
    const colWidths = headers.map(() => ({ wch: 20 }));
    worksheet["!cols"] = colWidths;

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      templateType === "device" ? "设备模板" : "工具模板"
    );

    const fileName = `${templateType === "device" ? "设备" : "工具"}导入模板.xlsx`;
    XLSX.writeFile(workbook, fileName);

    enqueueSnackbar("模板下载成功", { variant: "success" });
    handleClose();
  };

  const handleBeforeUpload = (file: File) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const result = e.target?.result as ArrayBuffer;
        if (!result || result.byteLength === 0) {
          enqueueSnackbar("文件为空，请选择有效的Excel文件", {
            variant: "error",
          });
          return;
        }

        const data = new Uint8Array(result);
        const workbook = XLSX.read(data, { type: "array" });

        if (!workbook.SheetNames.length) {
          enqueueSnackbar("Excel文件中没有工作表", { variant: "error" });
          return;
        }

        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        console.log("logworksheet==>>>>", worksheet);

        const jsonData = XLSX.utils.sheet_to_json(worksheet, {
          header: 1,
        }) as any[][];

        if (jsonData.length === 0) {
          enqueueSnackbar("Excel文件为空或格式不正确", { variant: "error" });
          return;
        }

        if (jsonData.length === 1) {
          enqueueSnackbar("Excel文件只有表头，没有数据行", {
            variant: "error",
          });
          return;
        }

        const headers = jsonData[0];
        const dataRows = jsonData.slice(1);

        console.log("Excel解析调试信息:");
        console.log("- Excel表头:", headers);
        console.log("- 数据行:", dataRows);
        console.log("- 列配置:", columns);

        const mappedData = dataRows.map((row) => {
          const item: any = {};
          columns.forEach((col) => {
            // 提取表格名称部分进行匹配
            const headerIndex = headers.findIndex((header) => {
              if (!header) return false;
              const headerStr = header.toString().trim();

              // 从Excel表头中提取表格名称（去掉括号和内容）
              const excelFieldName = headerStr
                .replace(/\s*\([^)]*\)/g, "")
                .trim();

              // 从列配置中提取表格名称（去掉括号和内容）
              const configFieldName = col.title
                .replace(/\s*\([^)]*\)/g, "")
                .trim();

              console.log(
                `匹配检查: Excel="${excelFieldName}" vs Config="${configFieldName}"`
              );

              // 比较提取出的表格名称
              return excelFieldName === configFieldName;
            });

            if (headerIndex !== -1) {
              item[col.name] = row[headerIndex] || "";
              console.log(`匹配成功: ${col.name} = ${row[headerIndex]}`);
            } else {
              item[col.name] = "";
              console.log(`匹配失败: ${col.title} 未找到对应列`);
            }
          });
          return item;
        });

        console.log("Excel映射后的数据:", mappedData);

        // 必填项校验
        const requiredColumns = columns.filter((col) =>
          col.title.includes("必填")
        );
        const validationErrorsByRow: Map<number, string[]> = new Map();

        mappedData.forEach((item, rowIndex) => {
          const rowErrors: string[] = [];
          requiredColumns.forEach((col) => {
            if (!item[col.name] || item[col.name].toString().trim() === "") {
              const cleanTitle = col.title
                .replace(" (必填)", "")
                .replace("(必填)", "");
              rowErrors.push(cleanTitle);
            }
          });
          if (rowErrors.length > 0) {
            validationErrorsByRow.set(rowIndex + 2, rowErrors);
          }
        });

        if (validationErrorsByRow.size > 0) {
          const errorMessages: string[] = [];
          let errorCount = 0;

          for (const [rowNum, fields] of validationErrorsByRow) {
            if (errorCount >= 5) {
              errorMessages.push(
                `还有${validationErrorsByRow.size - 5}个错误...`
              );
              break;
            }
            errorMessages.push(`第${rowNum}行：${fields.join("、")}不能为空`);
            errorCount++;
          }

          // message.error(errorMessages.join('；'));
          return;
        }

        console.log("Excel导入映射后的数据:", mappedData);

        if (onImport) {
          onImport(mappedData);
        }

        enqueueSnackbar("Excel文件解析成功", { variant: "success" });
        handleClose();
      } catch (error) {
        console.error("Excel解析失败:", error);
        enqueueSnackbar("Excel文件解析失败，请检查文件格式", {
          variant: "error",
        });
      }
    };

    reader.readAsArrayBuffer(file);
    return false;
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleBeforeUpload(file);
    }
    handleClose();
  };

  return (
    <>
      <Button
        variant="outlined"
        startIcon={<FileExcelIcon />}
        endIcon={<ExpandMoreIcon />}
        onClick={handleClick}
        sx={{ textTransform: "none" }}
      >
        {buttonText}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <MenuItem component="label">
          <ListItemIcon>
            <UploadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>上传Excel文件</ListItemText>
          <input
            type="file"
            accept={accept}
            onChange={handleFileUpload}
            hidden
            aria-label="上传Excel文件"
          />
        </MenuItem>
        <MenuItem onClick={handleDownloadTemplate}>
          <ListItemIcon>
            <DownloadIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>下载模板</ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
};

export default ExcelImport;
