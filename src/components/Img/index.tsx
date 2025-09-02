import Image from "next/image";
import { BASE_PATH } from "@/const";

const Img = ({ src, ...reset }: any) => {
  // console.log("log=BASE_PATH=>>>", src, `${BASE_PATH}/${src}`);
  return <Image src={`${BASE_PATH}${src}`} alt="" {...reset} />;
};

export default Img;
