export interface PopoverTriggerProps {
    children: React.ReactNode;
    asChild?: boolean;
    trigger?: string
}

export interface PopoverOptions {
    initialOpen?: boolean;
    placement?: Placement;
    modal?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    trigger?: string
}