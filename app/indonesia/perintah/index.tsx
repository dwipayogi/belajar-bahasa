import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function PerintahIndex() {
  return (
    <Tujuan
      title="Mengenal dan membuat kalimat perintah"
      imageSource={require("@/assets/images/person/kalimat-perintah.svg")}
      buttonTitle="Mulai Belajar"
      navigationPath="/indonesia/perintah/materi/1"
      buttonColor={Colors.Purple}
    />
  );
}
