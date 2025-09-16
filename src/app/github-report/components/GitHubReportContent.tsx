import React, { useState, useEffect } from "react";
import { Container } from "@mui/material";
import { useGitHubStore } from "@/store";
import { SnackbarSeverity } from "../constants";
import { useStepNavigation } from "../hooks/useStepNavigation";
import { useStepActions } from "../hooks/useStepActions";
import { useAutoStepProgress } from "../hooks/useAutoStepProgress";
import { getStepValidation } from "./StepValidation";
import PageHeader from "./PageHeader";
import ReportStepper from "./ReportStepper";
import NotificationSnackbar from "./NotificationSnackbar";

export default function GitHubReportContent() {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] =
    useState<SnackbarSeverity>("success");

  // 直接从 store 获取状态
  const isAuthenticated = useGitHubStore((state) => state.isAuthenticated);
  const selectedRepos = useGitHubStore((state) => state.selectedRepos);
  const currentReport = useGitHubStore((state) => state.currentReport);
  const processedData = useGitHubStore((state) => state.processedData);
  const authError = useGitHubStore((state) => state.error);
  const repoError = useGitHubStore((state) => state.error);
  const reportError = useGitHubStore((state) => state.error);

  const { activeStep, setActiveStep, handleNext, handleBack, handleReset } =
    useStepNavigation();

  const {
    handleTokenSuccess,
    handleRepoSelected,
    handleCommitsFetched,
    handleReportGenerated,
  } = useStepActions({
    setSnackbarMessage,
    setSnackbarSeverity,
    setSnackbarOpen,
  });

  useAutoStepProgress({
    activeStep,
    setActiveStep,
    isAuthenticated,
    selectedRepos,
    processedData,
  });

  // 处理错误消息
  useEffect(() => {
    const error = authError || repoError || reportError;
    if (error) {
      setSnackbarMessage(error);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  }, [authError, repoError, reportError]);

  const canProceed = getStepValidation({
    isAuthenticated,
    selectedRepos,
    processedData,
    currentReport,
  });

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <PageHeader />

      <ReportStepper
        activeStep={activeStep}
        onNext={handleNext}
        onBack={handleBack}
        onReset={handleReset}
        canProceed={canProceed}
        onTokenSuccess={handleTokenSuccess}
        onRepoSelected={handleRepoSelected}
        onCommitsFetched={handleCommitsFetched}
        onReportGenerated={handleReportGenerated}
      />

      <NotificationSnackbar
        open={snackbarOpen}
        message={snackbarMessage}
        severity={snackbarSeverity}
        onClose={() => setSnackbarOpen(false)}
      />
    </Container>
  );
}
