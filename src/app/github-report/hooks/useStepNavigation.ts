import { useState, useCallback } from "react";

export function useStepNavigation() {
  const [activeStep, setActiveStep] = useState(0);

  const handleNext = useCallback(() => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  }, []);

  const handleBack = useCallback(() => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  }, []);

  const handleReset = useCallback(() => {
    setActiveStep(0);
  }, []);

  return {
    activeStep,
    setActiveStep,
    handleNext,
    handleBack,
    handleReset,
  };
}