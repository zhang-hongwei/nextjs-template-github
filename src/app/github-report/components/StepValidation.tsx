interface StepValidationProps {
  isAuthenticated: boolean;
  selectedRepos: string[];
  processedData: any;
  currentReport: any;
}

export function getStepValidation({
  isAuthenticated,
  selectedRepos,
  processedData,
  currentReport,
}: StepValidationProps) {
  return (step: number): boolean => {
    switch (step) {
      case 0:
        return selectedRepos.length > 0;
      case 1:
        return processedData !== null;
      case 2:
        return currentReport !== null;
      default:
        return false;
    }
  };
}