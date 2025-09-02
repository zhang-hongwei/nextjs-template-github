"use client";
import { PropsWithChildren } from "react";
import QueryClientContext from "./queryClientProvider";
import ThemeRegistry from "@/components/ThemeProvider";
import { Suspense } from "react";
import { GlobalStoreProvider } from "./globalStore";
import NProgressDone from "@/components/NProgress";
import "nprogress/nprogress.css";
import dynamic from "next/dynamic";
import { WebSocketProvider } from "@/components/layout/websocket/providers/WebSocketProvider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import {
  ErrorBoundary,
  FallbackProps,
} from "@/components/react-error-boundary";
import styles from "./error-fallback.module.css";

const ErrorFallback = () => (
  <div className={styles.errorFallback}>
    <h2 className={styles.errorTitle}>页面出现错误</h2>
    <p className={styles.errorMessage}>
      抱歉，页面遇到了意外错误，请刷新页面重试
    </p>
    <button className={styles.errorButton}>重新加载</button>
  </div>
);

const GlobalLayout = ({ children }: PropsWithChildren) => {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true, key: "mui" }}>
      <Suspense>
        <GlobalStoreProvider>
          <ThemeRegistry>
            <QueryClientContext>
              {/* <WebSocketProvider
                enabled={false}
                url={process.env.NEXT_PUBLIC_WEBSOCKET_URL}
              > */}
              <ErrorBoundary
                fallback={<ErrorFallback></ErrorFallback>}
                onError={(error, errorInfo) => {
                  console.error(
                    "Global error boundary caught:",
                    error,
                    errorInfo
                  );
                }}
              >
                {/* <ResizeWindow>{children}</ResizeWindow> */}
                {children}
              </ErrorBoundary>
              {/* </WebSocketProvider> */}
            </QueryClientContext>
            <NProgressDone />
          </ThemeRegistry>
        </GlobalStoreProvider>
      </Suspense>
    </AppRouterCacheProvider>
  );
};

export default GlobalLayout;
