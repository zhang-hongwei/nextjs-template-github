import React, { useState } from "react";
import Box from "@mui/material/Box";
import { SimpleTreeView } from "@mui/x-tree-view/SimpleTreeView";
import { TreeItem } from "@mui/x-tree-view/TreeItem";
import { useTreeViewApiRef } from "@mui/x-tree-view/hooks";
import { OutlinedInput } from "@mui/material";
import Popover from "../popover";
import ArrowDown from "../icons/arrowDown";

interface TreeSelectOption {
  id: string;
  name: string;
  children?: TreeSelectOption[];
}

interface MuiTreeSelectProps {
  value?: string | string[]; // 根据multiSelect动态类型
  onSelected?: (selectedIds: string | string[]) => void; // 同样动态类型
  options?: any[]; // 支持任意格式的原始数据
  placeholder?: string;
  multiSelect?: boolean;
  defaultExpandAll?: boolean;
  // 字段映射配置，提供默认值
  customKey?: string; // 默认 'id'
  customLabel?: string; // 默认 'name' 
  customChildren?: string; // 默认 'children'
  // 样式属性
  width?: string | number; // 输入框宽度
  height?: string | number; // 输入框高度
  background?: string; // 输入框背景色
  popoverBackground?: string; // 弹出层背景色
  maxHeight?: string | number; // 弹出层最大高度
  borderColor?: string; // 输入框边框色
  borderHoverColor?: string; // 输入框边框悬浮色
  popoverBorderColor?: string; // 弹出层边框色
  popoverWidth?: string | number; // 弹出层宽度
}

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

// 内置数据适配器
const adaptTreeData = (
  data: any[],
  keyField: string = 'id',
  labelField: string = 'name', 
  childrenField: string = 'children'
): TreeSelectOption[] => {
  if (!data || !Array.isArray(data)) {
    return [];
  }

  return data.map(item => adaptTreeNode(item, keyField, labelField, childrenField));
};

const adaptTreeNode = (
  node: any,
  keyField: string,
  labelField: string, 
  childrenField: string
): TreeSelectOption => {
  const result: TreeSelectOption = {
    id: String(node[keyField] || ''),
    name: String(node[labelField] || ''),
  };

  // 处理子节点
  const childrenData = node[childrenField];
  if (childrenData && Array.isArray(childrenData) && childrenData.length > 0) {
    result.children = childrenData.map(child => 
      adaptTreeNode(child, keyField, labelField, childrenField)
    );
  }

  return result;
};

// 递归渲染树形结构的组件
const renderTreeItems = (items: TreeSelectOption[]) => {
  return items.map((item) => (
    <TreeItem key={item.id} itemId={item.id} label={item.name}>
      {item.children &&
        item.children.length > 0 &&
        renderTreeItems(item.children)}
    </TreeItem>
  ));
};

const MuiTreeSelect: React.FC<MuiTreeSelectProps> = ({
  value,
  onSelected,
  options = mockTreeData,
  placeholder = "信号源",
  multiSelect = false,
  defaultExpandAll = false,
  customKey = 'id',
  customLabel = 'name',
  customChildren = 'children',
  width = "15.375rem",
  height = "2rem",
  background,
  popoverBackground,
  maxHeight = "300px",
  borderColor,
  borderHoverColor,
  popoverBorderColor,
  popoverWidth,
}) => {
  const apiRef = useTreeViewApiRef();
  const [open, setOpen] = useState(false);

  // 使用适配器转换数据
  const adaptedOptions = React.useMemo(() => {
    return adaptTreeData(options, customKey, customLabel, customChildren);
  }, [options, customKey, customLabel, customChildren]);

  // 处理选择变化
  const handleSelectionChange = (
    event: React.SyntheticEvent | null,
    selectedIds: string | string[] | null
  ) => {
    const ids = Array.isArray(selectedIds)
      ? selectedIds
      : selectedIds
        ? [selectedIds]
        : [];

    console.log("Selected IDs:===>>>", ids);
    setOpen(false);

    // 根据multiSelect返回不同类型的数据
    if (onSelected) {
      if (multiSelect) {
        // 多选模式：返回数组
        onSelected(ids);
      } else {
        // 单选模式：返回字符串或null
        onSelected(ids.length > 0 ? ids[0] : "");
      }
    }
  };

  // 获取默认选中项（统一转换为数组格式供TreeView使用）
  const getSelectedItems = (): string[] => {
    if (!value) return [];

    if (Array.isArray(value)) {
      return value;
    } else {
      return value ? [value] : [];
    }
  };

  // 获取当前选中的ID数组
  const getCurrentSelectedIds = (): string[] => {
    if (!value) return [];

    if (Array.isArray(value)) {
      return value;
    } else {
      return value ? [value] : [];
    }
  };

  // 根据选中的ID查找节点名称
  const getSelectedNodeNames = (): string[] => {
    const selectedIds = getCurrentSelectedIds();
    if (selectedIds.length === 0) return [];

    const findNames = (
      items: TreeSelectOption[],
      targetIds: string[]
    ): string[] => {
      const names: string[] = [];

      const searchNodes = (nodes: TreeSelectOption[]) => {
        nodes.forEach((node) => {
          if (targetIds.includes(node.id)) {
            names.push(node.name);
          }
          if (node.children && node.children.length > 0) {
            searchNodes(node.children);
          }
        });
      };

      searchNodes(items);
      return names;
    };

    return findNames(adaptedOptions, selectedIds);
  };

  // 获取显示文本
  const getDisplayText = (): string => {
    const selectedNames = getSelectedNodeNames();

    if (selectedNames.length === 0) {
      return placeholder;
    }

    if (selectedNames.length === 1) {
      return selectedNames[0];
    }

    // 多选时显示格式：已选择 X 项
    return `已选择 ${selectedNames.length} 项`;
  };

  // 获取所有可展开的节点ID
  const getAllExpandableItems = (items: TreeSelectOption[]): string[] => {
    const expandableIds: string[] = [];

    const collectExpandableIds = (nodes: TreeSelectOption[]) => {
      nodes.forEach((node) => {
        if (node.children && node.children.length > 0) {
          expandableIds.push(node.id);
          collectExpandableIds(node.children);
        }
      });
    };

    collectExpandableIds(items);
    return expandableIds;
  };

  // 获取默认展开项
  const getDefaultExpandedItems = () => {
    if (defaultExpandAll) {
      // 如果设置全部展开，返回所有可展开的节点ID
      return getAllExpandableItems(adaptedOptions);
    } else {
      // 否则只展开第一层
      const expandedItems: string[] = [];
      adaptedOptions.forEach((item) => {
        if (item.children && item.children.length > 0) {
          expandedItems.push(item.id);
        }
      });
      return expandedItems;
    }
  };

  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      borderRadius={"2px"}
      content={
        <Box
          sx={{
            width: popoverWidth || width,
            maxHeight: maxHeight,
            overflowY: "auto",
            background: popoverBackground ||
              "linear-gradient( 270deg, rgba(3,18,31,0) 0%, rgba(3,19,31,0.6) 100%), rgba(0,7,13,0.8)",
            border: "1px solid",
            backdropFilter: "blur(3px)",
            boxShadow: 3,
            padding: "8px",
            borderColor: `${popoverBorderColor || "rgba(0,140,250,0.3)"} !important`,
          }}
        >
          <SimpleTreeView
            apiRef={apiRef}
            defaultExpandedItems={getDefaultExpandedItems()}
            multiSelect={multiSelect}
            selectedItems={getSelectedItems()}
            onSelectedItemsChange={handleSelectionChange}
          >
            {renderTreeItems(adaptedOptions)}
          </SimpleTreeView>
        </Box>
      }
    >
      <OutlinedInput
        value={getDisplayText()}
        onClick={() => setOpen(!open)}
        readOnly
        sx={{
          height: height,
          width: width,
          cursor: "pointer",
          background: background ||
            "linear-gradient( 322deg, rgba(0,65,130,0.18) 0%, rgba(0,30,71,0.09) 100%), linear-gradient( 180deg, rgba(0,116,250,0.2) 0%, rgba(1,55,97,0.08) 53%, rgba(2,16,25,0.02) 99%, rgba(2,6,6,0.01) 100%), rgba(5,11,21,0.7)",
          "> .MuiOutlinedInput-notchedOutline": {
            borderColor: `${borderColor || "rgba(0,140,250,0.5)"} !important`,
          },
          "&:hover > .MuiOutlinedInput-notchedOutline": {
            borderColor: `${borderHoverColor || "rgba(43, 117, 182, 1)"} !important`,
          },
          "> .MuiOutlinedInput-input": {
            fontSize: "14px",
            color:
              getCurrentSelectedIds().length > 0
                ? "rgba(88,170,255,1)"
                : "rgba(88,170,255,0.6)",
            fontWeight: getCurrentSelectedIds().length > 0 ? 500 : 400,
            cursor: "pointer",
          },
        }}
        endAdornment={
          <ArrowDown
            sx={{
              fontSize: "1.125rem",
              fontWeight: "bold",
              color: "rgba(43, 117, 182, 1)",
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.3s ease",
            }}
          />
        }
        role="button"
        aria-haspopup="true"
        aria-expanded={open ? "true" : "false"}
      />
    </Popover>
  );
};

export default MuiTreeSelect;
