import { Box, Stack } from "@mui/material";
import { EthernetPort } from 'lucide-react';
import type { ConfirmContentProps } from '../type';

const ConfirmContent: React.FC<ConfirmContentProps> = ({ content, mode = 'light', icon }) => {
    return (
        <Stack
            direction="row"
            alignItems="center"
            spacing={1.2}
        >
            {icon ?? <EthernetPort />}
            <Box
                sx={{
                    color: mode === 'dark' ? 'rgba(255,255,255,0.7)' : '#000',
                    fontSize: 14,
                }}
            >
                {content}
            </Box>
        </Stack>
    );
};

export default ConfirmContent;