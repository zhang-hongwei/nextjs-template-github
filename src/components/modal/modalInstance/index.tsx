'use client'
// 引入 React 相关库
import { useState, useRef } from "react";
import ReactDOM from "react-dom/client";
import CustomizedModal from "../modalComponent";
import ConfirmContent from "./confirmContent";
import Footer from "./footer";
import clsx from "clsx";
import { isAsyncFunction } from "@/utils";
import type { ModalInstanceProps, ConfirmContentProps, ModalInstanceFooterProps } from '../type';

function ModalInstance({
    content,
    onOk,
    mode = 'light',
    type = 'confirm',
    icon,
    okText,
    cancelText,
    footerProps = {},
    confirmContentProps = {},
    sx = {},
    className,
}: ModalInstanceProps) {
    const [open, setOpen] = useState(true);
    const clickRef = useRef<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    const handleClose = () => setOpen(false);

    const handleOnOk = () => {
        if (clickRef.current) return;
        clickRef.current = true;
        setLoading(true);
        const reset = () => {
            setLoading(false);
            setTimeout(() => {
                clickRef.current = false;
            }, 500);
        };
        if (onOk && isAsyncFunction(onOk)) {
            (onOk() as Promise<void>)
                .then(() => {
                    setOpen(false);
                    reset();
                })
                .catch(() => {
                    reset();
                });
        } else {
            onOk && onOk();
            setOpen(false);
            reset();
        }
    };

    return (
        <CustomizedModal
            className={clsx(className, { 'dark-modal': mode === 'dark' })}
            sx={{ width: '360px', padding: '40px 0 0 40px', ...sx }}
            open={open}
            footer={
                <Footer
                    mode={mode}
                    loading={loading}
                    onOk={handleOnOk}
                    onClose={handleClose}
                    okText={okText}
                    cancelText={cancelText}
                    {...footerProps}
                />
            }
        >
            <ConfirmContent
                mode={mode}
                content={content}
                icon={icon}
                {...confirmContentProps}
            />
        </CustomizedModal>
    );
}

// 动态渲染方法保持不变
let rootEl: any = null;
let root: any = null;

const genDom = (params: ModalInstanceProps, type: string) => {
    const JSXdom = <ModalInstance {...params} type={type} key={Math.random()} />;
    rootEl = document.querySelector('#modal-box');
    if (!rootEl) {
        rootEl = document.createElement('div');
        rootEl.id = 'modal-box';
        root = ReactDOM.createRoot(rootEl);
    }
    root.render(JSXdom);
    document.body.appendChild(rootEl);
};

export const successModal = (params: ModalInstanceProps) => genDom(params, "success");
export const confirmModal = (params: ModalInstanceProps) => genDom(params, "confirm");