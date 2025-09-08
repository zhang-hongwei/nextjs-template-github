import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import InitColorSchemeScript from "@mui/material/InitColorSchemeScript";
import GlobalLayout from "@/components/layout/globalProvider";
import AuthProvider from "@/components/layout/authProvider";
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
  title: "Next.js Template",
  description:
    "A modern Next.js template with TypeScript, Tailwind CSS, and more.",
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
