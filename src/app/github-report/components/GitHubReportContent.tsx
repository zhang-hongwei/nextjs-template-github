import React, { useState, useEffect } from "react";
import { Container, Box, Paper, Typography, Button } from "@mui/material";
import { useGitHubStore, initializeStore } from "@/store";
import { SnackbarSeverity } from "../constants";
import { useStepNavigation } from "../hooks/useStepNavigation";
import { useStepActions } from "../hooks/useStepActions";
import { useAutoStepProgress } from "../hooks/useAutoStepProgress";
import { getStepValidation } from "./StepValidation";
import PageHeader from "./PageHeader";
import ReportStepper from "./ReportStepper";
import NotificationSnackbar from "./NotificationSnackbar";
import { signIn } from "next-auth/react";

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

  // 初始化认证状态
  useEffect(() => {
    initializeStore();
  }, []);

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

  // 如果未认证，显示登录提示
  if (!isAuthenticated) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <PageHeader />

        <Paper sx={{ p: 4, textAlign: 'center', mt: 3 }}>
          <Typography variant="h5" gutterBottom>
            GitHub 周报生成器
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            请先通过 GitHub 登录以获取仓库访问权限
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => signIn('github')}
          >
            使用 GitHub 登录
          </Button>
        </Paper>

        <NotificationSnackbar
          open={snackbarOpen}
          message={snackbarMessage}
          severity={snackbarSeverity}
          onClose={() => setSnackbarOpen(false)}
        />
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <PageHeader />

      <ReportStepper
        activeStep={activeStep}
        onNext={handleNext}
        onBack={handleBack}
        onReset={handleReset}
        canProceed={canProceed}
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
