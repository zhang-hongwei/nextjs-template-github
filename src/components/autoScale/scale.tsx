import React, { useState, useRef, useEffect, useCallback } from 'react';

/**
 * 防抖函数
 * @param {Function} fn
 * @param {number} delay
 * @returns {() => void}
 */
function debounce(fn: Function, delay: number): () => void {
    let timer: NodeJS.Timeout;
    return function (...args: any[]): void {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => {
            typeof fn === 'function' && fn.apply(null, args);
            clearTimeout(timer);
        }, delay > 0 ? delay : 100);
    };
}

interface IAutoScale {
    x?: boolean;
    y?: boolean;
}

interface VScaleScreenProps {
    width?: string | number;
    height?: string | number;
    fullScreen?: boolean;
    autoScale?: boolean | IAutoScale;
    delay?: number;
    boxStyle?: React.CSSProperties;
    wrapperStyle?: React.CSSProperties;
    bodyOverflowHidden?: boolean;
    children?: React.ReactNode;
}

const VScaleScreen: React.FC<VScaleScreenProps> = ({
    width = 1920,
    height = 1080,
    fullScreen = false,
    autoScale = true,
    delay = 500,
    boxStyle = {},
    wrapperStyle = {},
    bodyOverflowHidden = true,
    children,
}) => {
    const [state, setState] = useState({
        width: 0,
        height: 0,
        originalWidth: 0,
        originalHeight: 0,
    });
    const el = useRef<HTMLDivElement>(null);
    const observer = useRef<MutationObserver | null>(null);
    let bodyOverflowHiddenStyle = '';

    const initSize = useCallback(() => {
        return new Promise<void>((resolve) => {
            if (width && height) {
                setState((prevState: any) => ({
                    ...prevState,
                    width,
                    height,
                }));
            } else if (el.current) {
                setState((prevState) => ({
                    ...prevState,
                    width: el.current!.clientWidth,
                    height: el.current!.clientHeight,
                }));
            }

            if (!state.originalHeight || !state.originalWidth) {
                setState((prevState) => ({
                    ...prevState,
                    originalWidth: window.screen.width,
                    originalHeight: window.screen.height,
                }));
            }
            resolve();
        });
    }, [width, height, state.originalHeight, state.originalWidth]);

    const updateSize = useCallback(() => {
        if (el.current && state.width && state.height) {
            el.current.style.width = `${state.width}px`;
            el.current.style.height = `${state.height}px`;
        } else if (el.current) {
            el.current.style.width = `${state.originalWidth}px`;
            el.current.style.height = `${state.originalHeight}px`;
        }
    }, [state.width, state.height, state.originalWidth, state.originalHeight]);

    const autoScaleFn = useCallback(
        (scale: number) => {
            if (!autoScale || !el.current) return;
            const domWidth = el.current.clientWidth;
            const domHeight = el.current.clientHeight;
            const currentWidth = document.body.clientWidth;
            const currentHeight = document.body.clientHeight;

            el.current.style.transform = `scale(${scale},${scale})`;
            let mx = Math.max((currentWidth - domWidth * scale) / 2, 0);
            let my = Math.max((currentHeight - domHeight * scale) / 2, 0);

            if (typeof autoScale === 'object') {
                if (!autoScale.x) mx = 0;
                if (!autoScale.y) my = 0;
            }

            el.current.style.margin = `${my}px ${mx}px`;
        },
        []
    );

    const updateScale = useCallback(() => {
        const currentWidth = document.body.clientWidth;
        const currentHeight = document.body.clientHeight;
        const realWidth = state.width || state.originalWidth;
        const realHeight = state.height || state.originalHeight;

        const widthScale = currentWidth / +realWidth;
        const heightScale = currentHeight / +realHeight;

        if (fullScreen && el.current) {
            el.current.style.transform = `scale(${widthScale},${heightScale})`;
            return;
        }

        const scale = Math.min(widthScale, heightScale);
        autoScaleFn(scale);
    }, [state.width, state.height, state.originalWidth, state.originalHeight, fullScreen, autoScaleFn]);

    const onResize = debounce(async () => {
        await initSize();
        updateSize();
        updateScale();
    }, delay);

    useEffect(() => {
        console.log('log=======================1=============>>>>')
        if (bodyOverflowHidden) {
            bodyOverflowHiddenStyle = document.body.style.overflow;
            document.body.style.overflow = 'hidden';
        }

        const initMutationObserver = () => {
            observer.current = new MutationObserver(() => {
                onResize();
            });
            observer.current.observe(el.current!, {
                attributes: true,
                attributeFilter: ['style'],
                attributeOldValue: true,
            });
        };

        initSize().then(() => {
            updateSize();
            updateScale();
            window.addEventListener('resize', onResize);
            initMutationObserver();
        });

        return () => {
            window.removeEventListener('resize', onResize);
            observer.current?.disconnect();
            if (bodyOverflowHidden) {
                document.body.style.overflow = bodyOverflowHiddenStyle;
            }
        };
    }, []);

    return (
        <div
            className="v-screen-box"
            style={{
                ...{
                    overflow: 'hidden',
                    backgroundSize: '100% 100%',
                    backgroundColor: '#000',
                    width: '100vw',
                    height: '100vh',
                },
                ...boxStyle,
            }}
        >
            <div
                className="screen-wrapper"
                ref={el}
                style={{
                    ...{
                        transitionProperty: 'all',
                        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
                        transitionDuration: '500ms',
                        position: 'relative',
                        overflow: 'hidden',
                        zIndex: 100,
                        transformOrigin: 'left top',
                    },
                    ...wrapperStyle,
                }}
            >
                {children}
            </div>
        </div>
    );
};

export default VScaleScreen;
