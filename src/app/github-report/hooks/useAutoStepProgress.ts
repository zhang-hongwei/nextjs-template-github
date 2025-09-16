import { useEffect } from "react";

interface UseAutoStepProgressProps {
  activeStep: number;
  setActiveStep: (step: number) => void;
  isAuthenticated: boolean;
  selectedRepos: string[];
  processedData: any;
}

export function useAutoStepProgress({
  activeStep,
  setActiveStep,
  isAuthenticated,
  selectedRepos,
  processedData,
}: UseAutoStepProgressProps) {
  // 根据状态自动推进步骤
  useEffect(() => {
    if (isAuthenticated && activeStep === 0) {
      setActiveStep(1);
    }
  }, [isAuthenticated, activeStep]);

  useEffect(() => {
    if (selectedRepos.length > 0 && activeStep === 1) {
      setActiveStep(2);
    }
  }, [selectedRepos, activeStep]);

  useEffect(() => {
    if (processedData && activeStep === 2) {
      setActiveStep(3);
    }
  }, [processedData, activeStep]);
}
