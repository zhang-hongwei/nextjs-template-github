import { Box } from "@mui/material";
import Header from "./header";
import Footer from "./footer";
import Abnormal from "./abnormal";
import Loading from "./loading";

interface VideoProps {
  width?: string | number;
  height?: string | number;
  loading?: boolean;
}

const Video = ({ 
  width = "100%", 
  height = "100%", 
  loading = false 
}: VideoProps) => {
  return (
    <Box
      sx={{
        width: width,
        height: height,
      }}
    >
      <Loading loading={loading}>
        <Header />
        <Abnormal />
        <Footer />
      </Loading>
    </Box>
  );
};

export default Video;
