import Tujuan from "@/components/screens/TujuanScreen";
import { Colors } from "@/constants/Colors";

export default function AktifPasifIndex() {
  return (
    <Tujuan
      title="Tujuan: Mengenal dan membuat kalimat aktif dan pasif"
      buttonTitle="Mulai Belajar"
      navigationPath="/(indonesia)/aktif-pasif/materi"
      buttonColor={Colors.Purple}
    />
  );
}
