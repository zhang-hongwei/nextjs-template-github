import { useCallback } from "react";
import { SnackbarSeverity } from "../constants";

interface UseStepActionsProps {
  setSnackbarMessage: (message: string) => void;
  setSnackbarSeverity: (severity: SnackbarSeverity) => void;
  setSnackbarOpen: (open: boolean) => void;
}

export function useStepActions({
  setSnackbarMessage,
  setSnackbarSeverity,
  setSnackbarOpen
}: UseStepActionsProps) {
  const showSuccessMessage = useCallback((message: string) => {
    setSnackbarMessage(message);
    setSnackbarSeverity("success");
    setSnackbarOpen(true);
  }, [setSnackbarMessage, setSnackbarSeverity, setSnackbarOpen]);

  const handleTokenSuccess = useCallback(
    () => showSuccessMessage("GitHub 认证成功！"),
    [showSuccessMessage]
  );

  const handleRepoSelected = useCallback(
    () => showSuccessMessage("仓库选择完成！"),
    [showSuccessMessage]
  );

  const handleCommitsFetched = useCallback(
    () => showSuccessMessage("提交记录获取完成！"),
    [showSuccessMessage]
  );

  const handleReportGenerated = useCallback(
    () => showSuccessMessage("周报生成完成！"),
    [showSuccessMessage]
  );

  return {
    handleTokenSuccess,
    handleRepoSelected,
    handleCommitsFetched,
    handleReportGenerated,
  };
}