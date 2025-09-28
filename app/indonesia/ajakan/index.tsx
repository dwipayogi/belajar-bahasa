import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AjakanIndex() {
  return (
    <Tujuan
      title="Mengenal dan membuat kalimat ajakan"
      imageSource={require("@/assets/images/person/kalimat-ajakan.svg")}
      buttonTitle="Mulai Belajar"
      navigationPath="/indonesia/ajakan/materi/1"
      buttonColor={Colors.Purple}
    />
  );
}
