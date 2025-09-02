import React from 'react';
import { Stack, Typography, IconButton } from '@mui/material';
import { X } from 'lucide-react';
import type { ModalHeaderProps } from '../type';

const ModalHeader: React.FC<ModalHeaderProps> = ({ onClose, title, sx = {} }) => {
  return (
    <Stack
      direction="row"
      sx={{
        borderBottom: '1px solid rgba(0, 0, 0, 0.12)',
        justifyContent: 'space-between',
        alignItems: 'center',
        ...sx,
      }}
      className="modal-header-container"
    >
      <Typography
        variant="h6"
        sx={{ color: 'var(--font-primary-color)' }}
        className="modal-header-title"
        id="modal-title"
      >
        {title}
      </Typography>
      <IconButton
        aria-label="关闭弹窗"
        sx={{
          transition: '0.3s',
          borderRadius: '4px',
          padding: 0,
          '&:hover': {
            background: '#F0F0F0',
          },
        }}
        onClick={onClose}
      >
        <X className="modal-header-close-icon" />
      </IconButton>
    </Stack>
  );
};

export default ModalHeader;
