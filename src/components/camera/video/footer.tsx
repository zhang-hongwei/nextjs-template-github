import Container from "./container";
import VolumeDownIcon from "@mui/icons-material/VolumeDown";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";

const Footer = () => {
  return (
    <Container justifyContent="flex-end" top={false}>
      <VolumeDownIcon />
      <LocalPhoneIcon />
    </Container>
  );
};

export default Footer;
