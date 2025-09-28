import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function NumberIndex() {
  return (
    <Tujuan
      title="Siswa dapat memahami angka dalam bahasa Inggris"
      imageSource={require("@/assets/images/icon/numbers.svg")}
      buttonTitle="Mulai Belajar"
      navigationPath="/english/number/0"
      buttonColor={Colors.Purple}
    />
  );
}
