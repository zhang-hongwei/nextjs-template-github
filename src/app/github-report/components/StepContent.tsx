import React from "react";
import TokenInput from "@/components/github/TokenInput";
import RepoSelector from "@/components/github/RepoSelector";
import CommitFetcher from "@/components/github/CommitFetcher";
import ReportPreview from "@/components/report/ReportPreview";

interface StepContentProps {
  step: number;
  onTokenSuccess: () => void;
  onRepoSelected: () => void;
  onCommitsFetched: () => void;
  onReportGenerated: () => void;
}

export default function StepContent({
  step,
  onTokenSuccess,
  onRepoSelected,
  onCommitsFetched,
  onReportGenerated,
}: StepContentProps) {
  switch (step) {
    case 0:
      return <TokenInput onSuccess={onTokenSuccess} />;
    case 1:
      return <RepoSelector onRepoSelected={onRepoSelected} />;
    case 2:
      return <CommitFetcher onCommitsFetched={onCommitsFetched} />;
    case 3:
      return <ReportPreview onReportGenerated={onReportGenerated} />;
    default:
      return null;
  }
}