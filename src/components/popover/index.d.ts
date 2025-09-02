export interface PopoverPropsType {

    onOpenChange?: (params: any) => void
    open?: boolean
    content: React.ReactNode
    children: React.ReactNode
    trigger?: string
    borderRadius?: number | string // 支持数字或字符串类型
    placement?: string
    boxShadow?: string
}