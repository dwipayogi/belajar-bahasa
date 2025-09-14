import Tujuan from "@/components/tujuanComponent";
import { Colors } from "@/constants/Colors";

export default function TanyaIndex() {
  return (
    <Tujuan
      title="Tujuan: Mengenal dan membuat kalimat tanya"
      buttonTitle="Mulai Belajar"
      navigationPath="/(indonesia)/tanya/materi"
      buttonColor={Colors.Purple}
    />
  );
}
