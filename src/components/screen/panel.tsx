import { Paper } from "@mui/material";

const Panel = ({
  children,
  width,
  height,
  borderRadius,
  background,
  padding,
}: any) => {
  return (
    <Paper
      variant="panel"
      sx={{
        padding: padding || "16px",
        width,
        height,
        borderRadius,
        background,
        // border: "1px solid red",
        "&:before": {
          borderRadius,
        },
      }}
    >
      {children}
    </Paper>
  );
};

export default Panel;
