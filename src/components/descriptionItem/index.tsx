import { Stack, Typography } from "@mui/material";

const DescriptionItem = ({
  label,
  children,
  primaryColor,
  secondaryColor,
}: any) => {
  return (
    <Stack direction={"row"}>
      <Typography
        component="span"
        fontWeight={500}
        variant="body2"
        sx={{
          color: "rgba(255, 255, 255, 0.4)",
          "&:after": {
            content: '" ："',
            lineHeight: "1.5",
          },
          flexGrow: "0",
          flexShrink: "0",
        }}
      >
        {label}
      </Typography>
      <Typography
        component="span"
        variant="body2"
        ml={1}
        sx={{
          color: "rgba(255, 255, 255, 0.7)",
          whiteSpace: "nowrap",
        }}
        className="truncate"
      >
        {children}
      </Typography>
    </Stack>
  );
};

export default DescriptionItem;
