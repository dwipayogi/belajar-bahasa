import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function TanyaIndex() {
  return (
    <Tujuan
      title="Mengenal dan membuat kalimat tanya"
      imageSource={require("@/assets/images/person/kalimat-tanya.svg")}
      buttonTitle="Mulai Belajar"
      navigationPath="/indonesia/tanya/materi/1"
      buttonColor={Colors.Purple}
    />
  );
}
