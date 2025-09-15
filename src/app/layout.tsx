import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import GlobalLayout from "@/components/Layout/globalProvider";
import AuthProvider from "@/components/Layout/authProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Template",
  description:
    "一个现代化的 Next.js 15 AI 模板，集成 TypeScript、MUI v7、Zustand 状态管理和完整的组件库。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <InitColorSchemeScript defaultMode="light" />
        <GlobalLayout>
          <AuthProvider>{children}</AuthProvider>
        </GlobalLayout>
      </body>
    </html>
  );
}
