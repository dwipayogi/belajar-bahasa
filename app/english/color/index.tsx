import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function ColorIndex() {
  return (
    <Tujuan
      title="Siswa dapat memahami warna dalam bahasa Inggris"
      imageSource={require("@/assets/images/icon/colors.svg")}
      buttonTitle="Mulai Belajar"
      navigationPath="/english/color/1"
      buttonColor={Colors.Purple}
    />
  );
}
