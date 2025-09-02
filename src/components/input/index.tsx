'use client'
import { useRef } from 'react'
import { Box, FormHelperText, FormLabel, OutlinedInput } from '@mui/material'
import { InputPropsType } from './index.d'
import "./index.scss"

const CustomizedOutlinedInput: React.FC<InputPropsType> = (props) => {
    const {
        errorText = '',
        formLabel,
        required = false,
        sx = {},
        onEnterEvent,
        disabled,
        value = '',
        onChange,
        width,
        color,
        ...reset
    } = props

    const inputRef = useRef<any>(null);
    let inputOnChange: boolean = false

    const handleOnKeyDown = (event: any) => {
        if (event.key === 'Enter') {
            onEnterEvent && onEnterEvent(event)
            // 在这里执行你想要的逻辑
        }
    }

    return (
        <Box
            sx={{
                position: 'relative',
                width: width ? width : '100%'
            }}
        >
            {formLabel ? <FormLabel
                sx={
                    {
                        '&:after': {
                            content: '"*"',
                            color: 'red',
                            display: required ? 'inline-block' : 'none'
                        },
                        color: color ? color : "var(--font-secondary-color)",
                    }
                }
            >
                {formLabel}
            </FormLabel> : null}

            <OutlinedInput

                fullWidth
                placeholder="请输入"
                required={required}
                sx={{

                    "> .MuiOutlinedInput-notchedOutline": {
                        borderColor: disabled ? "rgba(0, 0, 0, 0.12) !important" : "",
                        color: 'red !important',
                    },
                    ...sx,

                }}

                ref={inputRef}
                disabled={disabled}
                onKeyDown={handleOnKeyDown}
                value={value}
                onChange={(e) => {
                    if (!inputOnChange)
                        onChange && onChange(e)
                }}
                {...reset}
            />
            {errorText && (
                <FormHelperText
                    error
                    sx={{
                        fontSize: '12px',
                    }}
                >
                    {errorText}
                </FormHelperText>
            )}
        </Box>
    )
}

export default CustomizedOutlinedInput
