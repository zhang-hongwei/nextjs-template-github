import { OutlinedInputProps } from '@mui/material';

export interface InputPropsType extends OutlinedInputProps {
    formLabel?: string
    errorText?: any
    onEnterEvent?: (event: any) => void
    width?: string
    color?: string
}