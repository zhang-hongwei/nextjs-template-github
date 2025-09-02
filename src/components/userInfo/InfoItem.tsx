import { Stack, Typography } from "@mui/material";
import { InfoItemProps } from "./types";

const InfoItem: React.FC<InfoItemProps | any> = ({ label, value, color }) => {
  return (
    <Stack spacing={1}>
      <Typography
        variant="body2"
        sx={{
          color: "rgba(255, 255, 255, 0.7)",
          fontSize: "12px",
          fontWeight: 400,
        }}
      >
        {label}
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: color || "#ffffff",
          fontSize: "14px",
          fontWeight: 500,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {value}
      </Typography>
    </Stack>
  );
};

export default InfoItem;
