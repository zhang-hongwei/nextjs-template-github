import React from "react";
import {
  Box,
  Paper,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Button,
} from "@mui/material";
import { REPORT_STEPS } from "../constants";
import StepContentComponent from "./StepContent";

interface ReportStepperProps {
  activeStep: number;
  onNext: () => void;
  onBack: () => void;
  onReset: () => void;
  canProceed: (step: number) => boolean;
  onTokenSuccess: () => void;
  onRepoSelected: () => void;
  onCommitsFetched: () => void;
  onReportGenerated: () => void;
}

export default function ReportStepper({
  activeStep,
  onNext,
  onBack,
  onReset,
  canProceed,
  onTokenSuccess,
  onRepoSelected,
  onCommitsFetched,
  onReportGenerated,
}: ReportStepperProps) {
  return (
    <Paper sx={{ p: 3 }}>
      <Stepper activeStep={activeStep} orientation="vertical">
        {REPORT_STEPS.map((step, index) => (
          <Step key={step.label}>
            <StepLabel
              optional={
                index === 3 ? (
                  <Typography variant="caption">最后一步</Typography>
                ) : null
              }
            >
              {step.label}
            </StepLabel>
            <StepContent>
              <Typography sx={{ mb: 2 }}>{step.description}</Typography>
              <Box sx={{ mb: 2 }}>
                <StepContentComponent
                  step={index}
                  onTokenSuccess={onTokenSuccess}
                  onRepoSelected={onRepoSelected}
                  onCommitsFetched={onCommitsFetched}
                  onReportGenerated={onReportGenerated}
                />
              </Box>
              <Box sx={{ mb: 2 }}>
                <div>
                  <Button
                    variant="contained"
                    onClick={onNext}
                    sx={{ mt: 1, mr: 1 }}
                    disabled={!canProceed(index)}
                  >
                    {index === REPORT_STEPS.length - 1 ? "完成" : "下一步"}
                  </Button>
                  <Button
                    disabled={index === 0}
                    onClick={onBack}
                    sx={{ mt: 1, mr: 1 }}
                  >
                    上一步
                  </Button>
                </div>
              </Box>
            </StepContent>
          </Step>
        ))}
      </Stepper>

      {activeStep === REPORT_STEPS.length && (
        <Paper square elevation={0} sx={{ p: 3 }}>
          <Typography>所有步骤已完成 - 您的周报已生成完毕！</Typography>
          <Button onClick={onReset} sx={{ mt: 1, mr: 1 }}>
            重新开始
          </Button>
        </Paper>
      )}
    </Paper>
  );
}