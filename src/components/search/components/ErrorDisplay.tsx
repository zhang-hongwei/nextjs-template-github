import React from "react";
import { Grid, Alert, Stack } from "@mui/material";
import type { FormError } from "../types";
import { SEARCH_CONSTANTS } from "../constants";

interface ErrorDisplayProps {
  errors: FormError[];
}

export function ErrorDisplay({ errors }: ErrorDisplayProps) {
  if (errors.length === 0) return null;

  return (
    <Grid size={12}>
      <Alert severity="error">
        <Stack spacing={0.5}>
          {errors.slice(0, SEARCH_CONSTANTS.MAX_ERROR_DISPLAY).map((error) => (
            <div key={error.name}>{`${error.name}: ${error.message}`}</div>
          ))}
        </Stack>
      </Alert>
    </Grid>
  );
}
