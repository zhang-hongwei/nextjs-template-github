import React from "react";
import RepoSelector from "@/components/github/RepoSelector";
import CommitFetcher from "@/components/github/CommitFetcher";
import ReportPreview from "@/components/report/ReportPreview";

interface StepContentProps {
  step: number;
  onRepoSelected: () => void;
  onCommitsFetched: () => void;
  onReportGenerated: () => void;
}

export default function StepContent({
  step,
  onRepoSelected,
  onCommitsFetched,
  onReportGenerated,
}: StepContentProps) {
  switch (step) {
    case 0:
      return <RepoSelector onRepoSelected={onRepoSelected} />;
    case 1:
      return <CommitFetcher onCommitsFetched={onCommitsFetched} />;
    case 2:
      return <ReportPreview onReportGenerated={onReportGenerated} />;
    default:
      return null;
  }
}