import React, { ReactNode } from 'react';
import { 
  Button, 
  Menu, 
  MenuItem, 
  ListItemIcon, 
  ListItemText
} from '@mui/material';
import { 
  TableView as FileExcelIcon, 
  Download as DownloadIcon, 
  Upload as UploadIcon, 
  ExpandMore as ExpandMoreIcon 
} from '@mui/icons-material';
import { useSnackbar } from 'notistack';
import * as XLSX from 'xlsx';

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
  templateName?: string; // 模板名称
}

const ExcelImport: React.FC<ExcelImportProps> = ({
  columns,
  onImport,
  children,
  buttonText = 'Excel',
  accept = '.xlsx,.xls',
  templateName = '导入模板',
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
    const headers = columns.map(col => col.title);

    const data = [headers];
    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();

    // 设置列宽
    const colWidths = headers.map(() => ({ wch: 20 }));
    worksheet['!cols'] = colWidths;

    XLSX.utils.book_append_sheet(workbook, worksheet, templateName);

    const fileName = `${templateName}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    enqueueSnackbar('模板下载成功', { variant: 'success' });
    handleClose();
  };

  const handleBeforeUpload = (file: File) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const result = e.target?.result as ArrayBuffer;
        if (!result || result.byteLength === 0) {
          enqueueSnackbar('文件为空，请选择有效的Excel文件', { variant: 'error' });
          return;
        }

        const data = new Uint8Array(result);
        const workbook = XLSX.read(data, { type: 'array' });

        if (!workbook.SheetNames.length) {
          enqueueSnackbar('Excel文件中没有工作表', { variant: 'error' });
          return;
        }

        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];

        console.log("logworksheet==>>>>", worksheet)

        // 处理多个工作表，按工作表分组
        const processedData: any[] = [];
        
        for (const sheetName of workbook.SheetNames) {
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][];

          if (jsonData.length === 0) {
            console.log(`工作表 ${sheetName} 为空，跳过`);
            continue;
          }

          if (jsonData.length === 1) {
            console.log(`工作表 ${sheetName} 只有表头，没有数据行，跳过`);
            continue;
          }

          const headers = jsonData[0];
          const dataRows = jsonData.slice(1);

          console.log(`工作表 ${sheetName} 解析调试信息:`);
          console.log('- Excel表头:', headers);
          console.log('- 数据行:', dataRows);
          console.log('- 列配置:', columns);

          // 创建工作表对应的流程项
          const processItem = {
            processName: sheetName,
            children: [] as any[]
          };

          // 处理数据行，过滤空行，每行创建一个对象
          dataRows.forEach((row, rowIndex) => {
            // 检查这一行是否有任何有效数据
            const hasValidData = columns.some((col) => {
              const headerIndex = headers.findIndex(header => {
                if (!header) return false;
                const headerStr = header.toString().trim();
                const excelFieldName = headerStr.replace(/\s*\([^)]*\)/g, '').trim();
                const configFieldName = col.title.replace(/\s*\([^)]*\)/g, '').trim();
                return excelFieldName === configFieldName;
              });
              
              const value = headerIndex !== -1 ? (row[headerIndex] || '') : '';
              return value.toString().trim() !== '';
            });

            // 只处理有数据的行
            if (!hasValidData) {
              console.log(`跳过空行: ${sheetName} 第${rowIndex + 2}行`);
              return;
            }

            // 创建行对象，包含所有字段
            const rowObject: any = {};
            columns.forEach((col) => {
              const headerIndex = headers.findIndex(header => {
                if (!header) return false;
                const headerStr = header.toString().trim();
                const excelFieldName = headerStr.replace(/\s*\([^)]*\)/g, '').trim();
                const configFieldName = col.title.replace(/\s*\([^)]*\)/g, '').trim();
                return excelFieldName === configFieldName;
              });

              const value = headerIndex !== -1 ? (row[headerIndex] || '') : '';
              rowObject[col.name] = value.toString();
            });

            // 添加行标识信息
            rowObject._sheetName = sheetName;
            rowObject._rowIndex = rowIndex + 2;
            
            processItem.children.push(rowObject);
          });

          processedData.push(processItem);
        }

        console.log('处理后的数据结构:', processedData);

        // 必填项校验 - 检查children中每个对象的必填字段
        const requiredColumns = columns.filter(col => col.title.includes('必填'));
        const validationErrors: string[] = [];

        processedData.forEach((processItem) => {
          processItem.children.forEach((child: any) => {
            requiredColumns.forEach(col => {
              if (!child[col.name] || child[col.name].toString().trim() === '') {
                const cleanTitle = col.title.replace(' (必填)', '').replace('(必填)', '');
                validationErrors.push(`工作表"${processItem.processName}"第${child._rowIndex}行的"${cleanTitle}"不能为空`);
              }
            });
          });
        });

        if (validationErrors.length > 0) {
          const displayErrors = validationErrors.slice(0, 5);
          if (validationErrors.length > 5) {
            displayErrors.push(`还有${validationErrors.length - 5}个错误...`);
          }
          enqueueSnackbar(displayErrors.join('；'), { variant: 'error' });
          return;
        }

        console.log('Excel导入最终数据:', processedData);

        if (onImport) {
          onImport(processedData);
        }

        enqueueSnackbar('Excel文件解析成功', { variant: 'success' });
        handleClose();
      } catch (error) {
        console.error('Excel解析失败:', error);
        enqueueSnackbar('Excel文件解析失败，请检查文件格式', { variant: 'error' });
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
        sx={{ textTransform: 'none' }}
      >
        {buttonText}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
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

