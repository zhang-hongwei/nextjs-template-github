"use client";

import { PropsWithChildren, Suspense } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import { ErrorBoundary } from "@/components/react-error-boundary";

import QueryClientContext from "./queryClientProvider";
import ThemeRegistry from "@/components/ThemeProvider";
import { GlobalStoreProvider } from "./globalStore";
import NProgressDone from "@/components/NProgress";
import ErrorFallback from "./error-fallback";

import "nprogress/nprogress.css";

interface GlobalLayoutProps extends PropsWithChildren {}

const GlobalLayout: React.FC<GlobalLayoutProps> = ({ children }) => {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true, key: "mui" }}>
      <Suspense fallback={<div>Loading...</div>}>
        <GlobalStoreProvider>
          <ThemeRegistry>
            <QueryClientContext>
              <ErrorBoundary
                fallback={<ErrorFallback />}
                onError={(error, errorInfo) => {
                  console.error("Global error boundary caught:", error, errorInfo);
                  // TODO: 可以在这里添加错误上报逻辑
                }}
              >
                {children}
              </ErrorBoundary>
            </QueryClientContext>
            <NProgressDone />
          </ThemeRegistry>
        </GlobalStoreProvider>
      </Suspense>
    </AppRouterCacheProvider>
  );
};

export default GlobalLayout;