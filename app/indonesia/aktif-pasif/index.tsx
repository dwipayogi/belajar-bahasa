import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AktifPasifIndex() {
  return (
    <Tujuan
      title="Mengenal dan membuat kalimat aktif dan pasif"
      imageSource={require("@/assets/images/person/kalimat-aktif.svg")}
      buttonTitle="Mulai Belajar"
      navigationPath="/indonesia/aktif-pasif/materi/1"
      buttonColor={Colors.Purple}
    />
  );
}
