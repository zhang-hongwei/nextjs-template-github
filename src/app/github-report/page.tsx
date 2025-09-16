"use client";

import React from "react";
import StoreProvider from "@/components/providers/StoreProvider";
import GitHubReportContent from "./components/GitHubReportContent";

export default function GitHubReportPage() {
  return (
    <StoreProvider>
      <GitHubReportContent />
    </StoreProvider>
  );
}
