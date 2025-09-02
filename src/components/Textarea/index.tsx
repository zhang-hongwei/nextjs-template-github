import React from 'react';
import { Box, TextareaAutosizeProps } from '@mui/material';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import Count from '@/components/count';

interface TextareaProps extends Omit<TextareaAutosizeProps, 'style'> {
  /** 是否显示字符计数 */
  showCount?: boolean;
  /** 最大字符数（显示计数时必填） */
  maxLength?: number;
  /** 当前值（用于计数显示） */
  value?: string;
  /** 是否有错误状态 */
  error?: boolean;
  /** 自定义样式 */
  style?: React.CSSProperties;
  /** ref */
  ref?: React.Ref<HTMLTextAreaElement>;
  /** 计数器配置 */
  countProps?: {
    position?: {
      right?: string | number;
      bottom?: string | number;
      left?: string | number;
      top?: string | number;
    };
    fontSize?: string | number;
    normalColor?: string;
    errorColor?: string;
    warningThreshold?: number;
    warningColor?: string;
  };
}

const Textarea = ({
  showCount = false,
  maxLength = 400,
  value = '',
  error = false,
  style,
  ref,
  countProps,
  ...props
}: TextareaProps) => {
  const defaultStyle: React.CSSProperties = {
    width: "100%",
    height: "6rem",
    backgroundColor: "rgba(0,0,0,0)",
    border: error
      ? ".0625rem solid #f44336"
      : ".0625rem solid rgba(151, 151, 151, 0.3)",
    borderRadius: ".125rem",
    padding: ".75rem",
    paddingBottom: showCount ? "2rem" : ".75rem", // 给字符计数留出空间
    fontSize: ".875rem",
    color: "rgba(255, 255, 255, 0.9)",
    outline: "none",
    resize: "none",
    ...style,
  };

  if (!showCount) {
    return (
      <TextareaAutosize
        ref={ref}
        value={value}
        style={defaultStyle}
        {...props}
      />
    );
  }

  return (
    <Box position="relative">
      <TextareaAutosize
        ref={ref}
        value={value}
        style={defaultStyle}
        {...props}
      />
      <Count 
        current={value?.length || 0} 
        max={maxLength}
        {...countProps}
      />
    </Box>
  );
};

export default Textarea;